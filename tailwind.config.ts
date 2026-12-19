import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink:'#0F0F1C', mint:'#5BE7C4', purple:'#C04CFD' }, fontFamily: { sans:['var(--font-inter)'], display:['var(--font-sora)'] } } }, plugins: [] };
export default config;
