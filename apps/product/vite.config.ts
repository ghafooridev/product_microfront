import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite';
import { federation } from "@module-federation/vite"

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 3001,
    strictPort: true,
    origin: "http://localhost:3001"
  },
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), federation({
    name: 'product',
    filename: 'remoteEntry.js',
    exposes: {
      "./ProductApp": "./src/App.tsx"
    },
    shared: { "react": { singleton: true }, "react-dom": { singleton: true }, "zustand": { singleton: true }, "@microfront/store": { singleton: true } }
  })],
})
