/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Deep midnight background
                background: '#020617', // slate-950 usually, but making it explicit
                surface: {
                    light: '#1e293b', // slate-800
                    DEFAULT: '#0f172a', // slate-900
                    dark: '#020617', // slate-950
                },
                primary: {
                    DEFAULT: '#6366f1', // indigo-500
                    hover: '#4f46e5', // indigo-600
                },
                accent: {
                    cyan: '#06b6d4', // cyan-500
                    emerald: '#10b981', // emerald-500
                    rose: '#f43f5e', // rose-500
                    amber: '#f59e0b', // amber-500
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'hero-glow': 'conic-gradient(from 180deg at 50% 50%, #2a325c 0deg, #0f172a 180deg, #2a325c 360deg)',
            }
        },
    },
    plugins: [],
}
