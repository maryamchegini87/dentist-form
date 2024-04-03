import { defineConfig } from 'vite';
import viteTsconfigPaths from 'vite-tsconfig-paths';

import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), viteTsconfigPaths()],
  base: "/asa-apps/dentistry",
  build: {
    chunkSizeWarningLimit: 1000, // Set your desired limit
    manifest: true,
  },
});
