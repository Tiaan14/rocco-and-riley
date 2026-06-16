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
        "kale-dark": "#384E37",
        "kale-black": "#1F2120",
        "icy-cream": "#FBF4EF",
        olive: "#8CA258",
        sage: "#B0B57F",
        crumbs: "#BE9E80",
        "milkshake-pink": "#EBABAB",
      },
      fontFamily: {
        display: ['"Arial Black"', '"Impact"', "sans-serif"],
        body: ["Georgia", "Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gingham-light":
          "repeating-linear-gradient(0deg,transparent,transparent 19px,rgba(140,162,88,0.08) 20px),repeating-linear-gradient(90deg,transparent,transparent 19px,rgba(140,162,88,0.08) 20px)",
      },
    },
  },
  plugins: [],
};
export default config;
