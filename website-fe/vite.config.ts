import { cpSync, globSync } from 'node:fs'
import { basename } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'

/** Gives /blogs and every published post its own HTML file, so any static host can serve them. */
function blogPages(): Plugin {
  return {
    name: 'blog-pages',
    apply: 'build',
    closeBundle() {
      const slugs = globSync('src/posts/*.md').map((file) => basename(file, '.md'))
      for (const page of ['blogs', ...slugs.map((slug) => `blogs/${slug}`)]) {
        cpSync('dist/index.html', `dist/${page}/index.html`)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    blogPages(),
  ],
})
