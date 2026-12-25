// Puts each page's markup into its built HTML, so crawlers can read it without running JavaScript.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { pages } from '../dist-server/server.js'

const empty = '<div id="root"></div>'

for (const [file, render] of Object.entries(pages)) {
  const path = new URL(`../dist/${file}`, import.meta.url)
  const html = await readFile(path, 'utf8')
  if (!html.includes(empty)) throw new Error(`${file}: empty #root not found`)
  await writeFile(path, html.replace(empty, () => `<div id="root">${render()}</div>`))
}

await rm(new URL('../dist-server', import.meta.url), { recursive: true })
