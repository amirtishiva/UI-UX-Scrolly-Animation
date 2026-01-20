import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                apple: {
                    black: "#1d1d1f",
                    gray: "#f5f5f7",
                    blue: "#0071e3",
                },
            },
            transitionTimingFunction: {
                'apple': 'cubic-bezier(0.25, 0.1, 0.25, 1)',
                'apple-out': 'cubic-bezier(0, 0, 0.5, 1)',
            },
            letterSpacing: {
                'display': '-0.06em',
            }
        },
    },
    plugins: [],
};
export default config;
