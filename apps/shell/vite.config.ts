import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { federation } from "@module-federation/vite"
// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 3000,
    strictPort: true,
    origin: "http://localhost:3000"
  },
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), federation({
    name: "shell",
    remotes: {
      product: {
        name: "product",
        entry: "http://localhost:3001/remoteEntry.js",
        type: "module",
        shareScope: "default"
      },

      cart: {
        name: "cart",
        entry: "http://localhost:3002/remoteEntry.js",
        type: "module",
        shareScope: "default"
      }
    },
    shared: { "react": { singleton: true }, "react-dom": { singleton: true }, "zustand": { singleton: true }, "@microfront/store": { singleton: true } }
  })],
})
