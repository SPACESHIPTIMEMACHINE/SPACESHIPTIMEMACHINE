import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const previewMode = process.env.BASE44_PREVIEW_MODE === '1'
const sandboxDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    watch: { usePolling: true, interval: 300 },
    // Sandbox preview: the proxy forwards the sandbox host and the browser
    // reports the public origin. Both are environment-specific, so they are
    // only extended while BASE44_PREVIEW_MODE is exactly "1".
    ...(previewMode && sandboxDomain
      ? { allowedHosts: [`.${sandboxDomain}`], hmr: { clientPort: 443 } }
      : {}),
  },
})
