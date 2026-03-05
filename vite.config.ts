import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const isDev = mode === "development";

  return {
    server: {
      host: "::", // Listens on all IPv6 and IPv4 addresses
      port: 8080,
      strictPort: true, // Prevents Vite from trying the next available port
      hmr: {
        overlay: true, // Re-enabling the overlay helps catch errors during dev
      },
    },
    // Cleaned up plugins: Removed lovable-tagger
    plugins: [
      react(),
    ],
    resolve: {
      alias: {
        // Standard path aliasing for cleaner imports
        "@": path.resolve(__dirname, "./src"),
      },
    },
    // Optimized build settings
    build: {
      outDir: "dist",
      sourcemap: isDev, // Only generate sourcemaps in development
      minify: "esbuild", 
      rollupOptions: {
        output: {
          // Manual chunks can help with caching and load times
          manualChunks: {
            vendor: ["react", "react-dom"],
          },
        },
      },
    },
  };
});