/** @type {import('tailwindcss').Config} */
import daisyui from "daisyui";
import typography from "@tailwindcss/typography";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      aspectRatio: {
        "4/3": "4 / 3",
      },
    },
    container: {
      center: true,
    },
  },
  plugins: [typography, daisyui],
  daisyui: {
    themes: ["light", "dark", "cupcake"],
  },
};
