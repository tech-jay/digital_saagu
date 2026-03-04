import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}", // src/app లో ఉన్నవన్నీ
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}", // src/components లో ఉన్నవన్నీ
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
export default config;