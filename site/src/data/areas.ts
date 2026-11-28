export const areas = {
	swe: { label: 'Softwareentwicklung', short: 'Software', color: '#7c9cff', icon: '🧩' },
	devops: { label: 'DevOps', short: 'DevOps', color: '#3ee6c4', icon: '♾️' },
	cloud: { label: 'Cloud', short: 'Cloud', color: '#6ec8ff', icon: '☁️' },
	ai: { label: 'AI Engineering', short: 'AI', color: '#c18cff', icon: '🤖' },
	admin: { label: 'Administration', short: 'Admin', color: '#f5c451', icon: '🖥️' },
	network: { label: 'Netzwerk', short: 'Netzwerk', color: '#5ee08a', icon: '🌐' },
	embedded: { label: 'Embedded / IoT', short: 'Embedded', color: '#ff9b5e', icon: '🔌' },
	security: { label: 'Security', short: 'Security', color: '#ff6b7a', icon: '🔐' },
	cs: { label: 'Informatik', short: 'Informatik', color: '#ffd479', icon: '🧮' },
	ops: { label: 'Operations', short: 'Ops', color: '#ff8fab', icon: '🚨' },
	career: { label: 'Karriere', short: 'Karriere', color: '#f5c451', icon: '🎁' },
} as const;

export type AreaKey = keyof typeof areas;
export const areaKeys = Object.keys(areas) as [AreaKey, ...AreaKey[]];
