import 'dotenv/config';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { handleSignupRequest } from './server/signupHandler.mjs';

function logSignupApiPlugin(): Plugin {
  return {
    name: 'log-signup-api',
    configureServer(server) {
      server.middlewares.use('/api/signup', (req, res) => {
        void handleSignupRequest(req, res);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), logSignupApiPlugin()],
  server: {
    allowedHosts: true,
  },
});
