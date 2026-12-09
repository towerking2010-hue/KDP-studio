import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink: '#191a22', muted: '#777987', paper: '#f7f6f2', violet: '#7765e8' }, boxShadow: { soft: '0 12px 40px rgba(28,24,54,.07)' } } }, plugins: [] };
export default config;
