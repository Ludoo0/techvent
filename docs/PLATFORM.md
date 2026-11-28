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
| 16 | Observability | `/metrics` in der API, `observability/prometheus.yml`, `observability/grafana/`, Services `prometheus`/`grafana` in `compose.yml`, `notes/day-16.md` |
| 17 | Auth & Secrets | API-Key-Schutz für schreibende Endpunkte, `.env.example`, `notes/day-17.md` (OWASP-Checkliste) |
| 18 | Kubernetes | `infra/k8s/*.yaml` (Namespace `northpole`) |
| 19 | LLM-Klassifikator | `ai/llm.py` (Provider-Abstraktion), `ai/classifier/` |
| 20 | RAG | `ai/rag/` |
| 21 | Agent & MCP | `ai/agent/` (MCP-Server + Agent-Loop) |
| 22 | Routenplaner | `algorithms/sleigh_router.py`, `algorithms/test_sleigh_router.py` |
| 23 | Incident | `postmortems/2026-12-23-sleigh-outage.md` |
| 24 | Portfolio | `docs/architecture.md` (Mermaid), überarbeitetes `README.md` |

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

## Tag 16–24

- **Observability** (Tag 16): Die API liefert `GET /metrics` im Prometheus-Format (Paket `prometheus-client` oder `prometheus-fastapi-instrumentator`, mindestens Request-Zähler und Latenz-Histogramm plus eine fachliche Metrik wie `wishlist_wishes_total`). `compose.yml` bekommt `prometheus` (`prom/prometheus`, Port 9090, Konfiguration `observability/prometheus.yml`) und `grafana` (`grafana/grafana`, Port 3000, Provisioning unter `observability/grafana/`). Logs strukturiert als JSON. 🦌: MQTT-Temperaturen aus Tag 15 als Metrik (kleiner Bridge-Exporter `observability/mqtt_exporter.py`) und eine Alert-Regel.
- **Auth** (Tag 17): Schreibende Endpunkte (`POST`, `DELETE`, `PATCH`) verlangen den Header `X-API-Key`. Der Schlüssel kommt aus der Env-Variable `WISHLIST_API_KEY`, nie aus dem Code. `.env.example` liegt im Repo, `.env` ist ignoriert. Lesende Endpunkte bleiben offen. 🦌: OAuth2 Password Flow mit gehashten Passwörtern + JWT, Rate-Limiting, Security-Header, `pip-audit`/`bandit`.
- **Kubernetes** (Tag 18): Manifeste in `infra/k8s/`: `namespace.yaml` (`northpole`), `deployment.yaml` (`wishlist-api`, Probes auf `/health`, Ressourcen-Limits), `service.yaml`, `configmap.yaml`, `secret.example.yaml` (API-Key). SQLite ⇒ **1 Replica** mit PVC, das ist eine bewusst thematisierte Grenze. Lokal mit **kind** (`Linux / VM`, `WSL2`) oder **k3s auf dem Raspberry Pi** (`Raspberry Pi`), über `<Choice kind="host">`.
- **KI** (Tag 19–21): `ai/llm.py` kapselt den Provider. `LLM_PROVIDER=gemini|ollama`, Gemini über `GEMINI_API_KEY`, Ollama über `OLLAMA_HOST` (Default `http://localhost:11434`). Kleine Ollama-Modelle empfehlen, die auf normalen Rechnern laufen. Tag 19 `ai/classifier/` (brav/unartig als strukturierte JSON-Ausgabe), Tag 20 `ai/rag/` (Wichtel-Handbuch als Download, Embeddings, Cosinus-Ähnlichkeit, Antworten mit Quellen), Tag 21 `ai/agent/` (MCP-Server mit Tools für die wishlist-api, Agent-Loop mit Tool-Calling, Bestätigung vor schreibenden Aktionen).
- **Routenplaner** (Tag 22): `algorithms/sleigh_router.py` mit Dijkstra (`heapq`), Graph als JSON-Download. 🦌: A* und Heuristik für die Rundreise (Nearest Neighbour + 2-opt), Laufzeitmessung.
- **Incident** (Tag 23): Ein vorbereitetes, absichtlich kaputtes Szenario als Download (Compose-Setup) wird mit Logs, Metriken (Tag 16) und Shell-Werkzeugen untersucht. Ergebnis ist ein blameless Postmortem in `postmortems/`.
- **Portfolio** (Tag 24): `docs/architecture.md` mit Mermaid-Diagramm der Gesamtplattform, README mit Architektur, Tech-Stack, Setup und Screenshots, Release-Tag `v1.0.0`.

### Umsetzungsdetails Tag 16–24 (so in den Lektionen gebaut)

- **Tag 16:** Code in `wishlist-api/app/observability.py` (Middleware mit Counter/Histogram, `/metrics`, JSON-Logger). Die fachliche Metrik ist eine Gauge `wishlist_wishes{status=…}` (ohne `_total`, das ist nach Konvention Countern vorbehalten). Prometheus und Grafana hängen im Netz `frontend` aus Tag 13. Grafana-Provisioning unter `observability/grafana/provisioning/`, Dashboards unter `observability/grafana/dashboards/*.json`. 🦌: `observability/mqtt_exporter.py` (Metrik `workshop_temperature_celsius`, hängt in `default` und `frontend`, weil `mqtt` nur im Default-Netz liegt) und `observability/alerts.yml`. Getestet mit Prometheus 3.16 und Grafana 13.3.
- **Tag 17:** `wishlist-api/app/security.py` mit `APIKeyHeader` und `secrets.compare_digest`, fail-closed (503, wenn kein Key konfiguriert ist). `compose.yml` erzwingt den Key mit `${WISHLIST_API_KEY:?…}`. Notizen bewerten OWASP Top 10:2025 (A01–A10).
- **Tag 18:** zusätzlich `infra/k8s/pvc.yaml` für SQLite. 🦌 Kustomize-Overlays. kind setzt NetworkPolicies nicht durch (kindnet), darauf weist die Lektion hin.
- **Tag 19–21:** `ai/llm.py` nutzt das Paket **`openai`** gegen die OpenAI-kompatiblen Endpunkte von Gemini und Ollama (nur `base_url` und Key wechseln), `google-genai` ist nur Bonus. Modelle: Ollama `qwen3:4b-instruct` (Chat, ohne Thinking-Overhead) und `qwen3-embedding:0.6b`, Gemini `gemini-3.5-flash-lite` (Text) und `gemini-embedding-001` (Embeddings), stärker per `LLM_MODEL`. Temperatur wird nur gesendet, wenn explizit gesetzt (Gemini 3 empfiehlt 1.0). Thought Signatures: Tool-Calls werden komplett per `model_dump()` zurückgegeben. MCP SDK v2: `MCPServer` statt `FastMCP`, Client `mcp.Client`, stdio-Client braucht `env=dict(os.environ)`. Downloads: `files/letters.json` (12 Briefe mit Soll-Label, Nr. 10 ist eine Prompt Injection) und `files/elf-handbook.zip` (Handbuch, Englisch). **Der Gemini-Weg ist ungetestet** (kein API-Key).
- **Tag 22:** Graph als Download `files/sleigh-routes.json` (23 Städte, 41 Kanten, alle Kanten ≥ Luftlinie ⇒ Haversine ist zulässige A*-Heuristik). Lernende legen ihn unter `data/sleigh-routes.json` ab.
- **Tag 23:** Szenario `files/sleigh-outage.zip` (API + nginx-Gateway auf Port 8090). Hauptursache: `WISHLIST_DB` zeigt nicht auf den Volume-Pfad (Crash-Loop, 502). Zweite Ursache: vergessene Staging-`INVENTORY_URL` blockiert `/stats` 5 s (504 nach 3 s Gateway-Timeout). Ablenkung: eine MQTT-ERROR-Zeile bei jedem Start. Der Checker prüft die zweite Ursache über `contains_secret`.
- **Tag 24:** Mermaid-Gesamtdiagramm (mit mermaid-cli validiert), README-Vorlage erhält die Fortschrittsmarker, Tag `v1.0.0`, ADRs unter `docs/adr/`, gitleaks (unter Git Bash `MSYS_NO_PATHCONV=1`). Dauer 45 Minuten.
