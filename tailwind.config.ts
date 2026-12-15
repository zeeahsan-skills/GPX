import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"], theme: { extend: { colors: { ink: "#0b1220", brand: "#2563eb" }, fontFamily: { sans: ["Inter","system-ui","sans-serif"] } } }, plugins: [] } satisfies Config;
