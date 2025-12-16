import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [{ find: "@", replacement: "/src" }],
  },
   server: {
    port: 8000, // <--- set the port here
    open: true, // optional: opens the browser automatically
  },
});
