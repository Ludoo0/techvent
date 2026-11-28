# 🧱 Nordpol-Plattform – technischer Vertrag

Alle Türchen bauen auf derselben Plattform im Werkstatt-Repo der Teilnehmenden auf. Dieses Dokument legt fest, **wie** sie gebaut ist, damit spätere Türchen nahtlos an frühere anschließen.
**Neue Lektionen müssen sich daran halten.** Wer etwas ändert, passt dieses Dokument, die betroffenen Lektionen und die Checks in `techvent-werkstatt/techvent.py` gemeinsam an.

Das Werkstatt-Repo ist **Englisch** (Code, Kommentare, Commits, READMEs), die Lektionstexte sind **Deutsch**.

## Stand: welche Türchen was bauen

| Tag | Liefert | Pfade im Werkstatt-Repo |
|---:|---|---|
| 1 | Shell-Report der Wunschzettel | `notes/day-01.md`, `scripts/wishlist-report.sh` (oder `.ps1`) |
| 2 | Git-Workflow | `notes/day-02.md`, 🦌 `.githooks/pre-commit` |
| 3 | Netzwerk-Analyse | `notes/day-03.md` |
| 4 | Wetter-Client | `notes/day-04.md`, `scripts/sleigh_weather.py`, 🦌 `scripts/test_sleigh_weather.py` |
| 5 | wishlist-api (In-Memory) | `wishlist-api/app/{main,models}.py`, `requirements*.txt` |
| 6 | Nikolaus-Rätsel | `notes/day-06.md` (Codewörter), 🎄 `scripts/crack_hash.py`, 🦌 `scripts/hash_password.py` |
| 7 | SQLite-Persistenz | `wishlist-api/app/{db,seed}.py`, `notes/day-07.md` |
| 8 | Testsuite | `wishlist-api/tests/{conftest,test_api}.py` |
| 9 | Container | `wishlist-api/Dockerfile`, `wishlist-api/.dockerignore`, `compose.yml` (Root) |
| 10 | CI/CD | `.github/workflows/ci.yml` |
| 11 | Linux-Dienst | `notes/day-11.md`, `infra/server/wishlist-api.service`, 🦌 `infra/server/sshd-hardening.conf` |
| 12 | Infrastruktur als Code | `infra/tofu/*.tf`, `notes/day-12.md`, 🦌 `infra/tofu/modules/`, `.github/workflows/tofu.yml` |
| 13 | Netzplan & Firewall | `notes/day-13.md`, Netzwerke in `compose.yml`, 🦌 `infra/firewall/workshop.nft` |
| 14 | Lichterkette | `firmware/lights/main.py` (+ `diagram.json` für Wokwi), `notes/day-14.md` |
| 15 | Thermometer & MQTT | `firmware/thermometer/*.py`, 🎄 `firmware/thermometer/monitor.py`, `infra/mosquitto/mosquitto.conf`, `notes/day-15.md` |
| 16–24 | noch offen | siehe [TOPICS.md](TOPICS.md) und vorläufige Checks in `techvent.py` |

## wishlist-api (Tag 5, 7, 8, 9, 10, 11, später 17)

```
wishlist-api/
  app/__init__.py
  app/main.py          # app = FastAPI(title="Wishlist API", version="1.0.0")
  app/models.py        # Pydantic v2: WishIn(name, country[2 Buchstaben], age 1..17, wish, category),
                       #              Wish = WishIn + id:int + status: "pending"|"approved"|"delivered"
  app/db.py            # Tag 7: stdlib sqlite3; DB-Pfad aus Env WISHLIST_DB (Default "wishlist.db")
  app/seed.py          # Tag 7: python -m app.seed ../data/wishlist.csv (idempotent)
  tests/conftest.py    # Tag 8: Fixtures mit temporärer DB pro Test, TestClient
  tests/test_api.py
  requirements.txt     # fastapi, uvicorn[standard]
  requirements-dev.txt # -r requirements.txt, pytest, httpx (🦌: pytest-cov)
  Dockerfile           # Tag 9
```

- **Start lokal** aus `wishlist-api/`: venv anlegen, `pip install -r requirements-dev.txt`, `uvicorn app.main:app --reload` → http://localhost:8000/docs
- **Tests:** immer `python -m pytest` (das nackte `pytest` findet das Paket `app` nicht). Der Checker nutzt `-o pythonpath=wishlist-api`.
- **Endpunkte (Tag 5):** `GET /health` → `{"status":"ok"}` · `GET /wishes` (`country`, `limit` = 50) · `GET /wishes/{id}` (404) · `POST /wishes` → 201 · `DELETE /wishes/{id}` → 204 · `GET /stats` (Top 5 Wünsche, Anzahl pro Land). 🦌 an Tag 8 per TDD: `PATCH /wishes/{id}/status`.
- **Daten:** Tag 5 hält die Daten im Speicher und lädt beim Start `../data/wishlist.csv` (Env `WISHLIST_CSV`). Ab Tag 7 liegen sie in SQLite mit **zwei Tabellen `children` und `wishes`** (Fremdschlüssel `wishes.child_id`), damit JOIN gelehrt werden kann. Die API-Modelle bleiben flach.
- **Port:** 8000 überall.

## Repo-Root und Infrastruktur

- **`compose.yml`** (Tag 9): Service `api` (Build `./wishlist-api`, Port 8000, benanntes Volume `wishlist-data` → `/data`, `WISHLIST_DB=/data/wishlist.db`, `./data` read-only nach `/seed`). Das gehärtete Image (🦌) läuft als UID 10001 und legt `/data` im Image an, sonst ist das Volume nicht beschreibbar.
  - Tag 13 ergänzt die Netze `frontend` (`10.24.20.0/25`) und `backend` (`10.24.20.128/25`, `internal: true`).
  - Tag 15 ergänzt den Service `mqtt` (`eclipse-mosquitto:2`, Port 1883, Konfiguration `infra/mosquitto/mosquitto.conf`).
  - Später (Tag 16): Prometheus/Grafana.
- **CI** (Tag 10): `.github/workflows/ci.yml` mit Job `test` (Python 3.12, pip-Cache, `python -m pytest`) und Job `docker` (`needs: test`). 🦌: Matrix, Push nach `ghcr.io/<owner>/wishlist-api`.
- **systemd** (Tag 11): Unit `infra/server/wishlist-api.service`, Benutzer `wishlist`, App unter `/opt/wishlist-api`, `StateDirectory`, `Restart=on-failure`, 🦌 Sandboxing (`ProtectSystem=` …).
- **OpenTofu** (Tag 12): Provider `kreuzwerker/docker ~> 3.0`, Netz + Volume + API-Container aus Image `wishlist-api:latest`. Unter Windows Docker-Host `npipe:////./pipe/docker_engine`. State-Dateien sind in der `.gitignore` des Templates.
- **Netzplan** (Tag 13): Nordpol = `10.24.0.0/16`. Zonen: Admin `10.24.10.0/24`, Server `10.24.20.0/24`, IoT `10.24.30.0/24` (pro Halle ein `/26`, hall-1 … hall-4), Gäste `10.24.99.0/24`.
- **MQTT** (Tag 15): Topic `northpole/workshop/<hall>/temperature`, Payload `{"hall":"hall-3","celsius":-2.5,"humidity":61,"ts":"…"}`. Wokwi erreicht keinen lokalen Broker und nutzt deshalb `test.mosquitto.org` mit zufälligem Topic-Präfix (öffentlicher Broker!). Echte Hardware nutzt den lokalen `mqtt`-Service.

## Wahl-Optionen (Tab-Labels müssen exakt so heißen, sonst funktioniert die Synchronisation nicht)

| `<Choice kind=…>` | Labels |
|---|---|
| `shell` | `Bash`, `PowerShell` |
| `host` | `Linux / VM`, `WSL2`, `Raspberry Pi` |
| `hw` | `ESP32`, `Raspberry Pi`, `Wokwi (Simulator)` |
| `ai` | `Gemini API`, `Ollama (lokal)` (Tag 19–21; Code per Env `LLM_PROVIDER=gemini\|ollama` umschaltbar) |
