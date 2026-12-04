import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
	plugins: [react()],
	build: {
		minify: true,
		rolldownOptions: {
			external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"],
			output: {
				minify: {
					compress: {
						dropConsole: true,
						dropDebugger: true
					}
				}
			}
		}
	},
	server: {
		proxy: {
			"/api": {
				target: "http://localhost:8788", // Wranglerのポート
				changeOrigin: true
			}
		}
	}
});
