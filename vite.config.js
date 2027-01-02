import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { projects } from './src/data/projects.js'

function projectDetailPages() {
  let outputDirectory

  return {
    name: 'project-detail-pages',
    apply: 'build',
    configResolved(config) {
      outputDirectory = resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      const indexHtml = await readFile(resolve(outputDirectory, 'index.html'), 'utf8')

      await Promise.all(projects.map(async ({ slug }) => {
        const routeDirectory = resolve(outputDirectory, 'projects', slug)
        await mkdir(routeDirectory, { recursive: true })
        await writeFile(resolve(routeDirectory, 'index.html'), indexHtml)
      }))
    },
  }
}

export default defineConfig({
  base: '/',
  plugins: [
    react(),
    tailwindcss(),
    projectDetailPages(),
  ],
})
