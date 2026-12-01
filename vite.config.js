import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH is set by the GitHub Actions workflow.
// For a project site (username.github.io/repo-name) it is "/repo-name/".
// For a custom domain or username.github.io it is "/".
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || '/',
});
