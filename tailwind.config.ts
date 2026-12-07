import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "var(--ui-color-primary)",
        "primary-hover": "var(--ui-color-primary-hover)",
        surface: "var(--ui-color-surface)",
        border: "var(--ui-color-border)",
        danger: "var(--ui-color-danger)",
      },
      borderRadius: {
        token: "var(--ui-radius-md)",
      },
    },
  },
  plugins: [],
};

export default config;
