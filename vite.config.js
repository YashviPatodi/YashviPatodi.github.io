import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// Relative paths, so the build works at any address.
export default defineConfig({base: './', plugins: [react()]});
