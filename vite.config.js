import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The preview proxy forwards the sandbox host as the Host header. Extend the
// dev server's host allowlist with that wildcard when the sandbox provides it.
const sandboxDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN;
const allowedHosts = ['localhost', '127.0.0.1'];
if (sandboxDomain) allowedHosts.push(`.${sandboxDomain}`);

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts,
    watch: { usePolling: true },
  },
});
