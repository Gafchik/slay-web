import { readFile, readdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createMemoryHistory, createRouter } from 'vue-router'
import { LOCALES, getRouteKeyFromName } from '../src/i18n/locales.js'
import routes from '../src/router/routes.js'
import { isPublicSeoRoute } from '../src/router/seo.js'
import { flattenMessages } from '../src/i18n/tree.js'

export function collectSeoPages() {
  const router = createRouter({ history: createMemoryHistory(), routes })
  const pages = new Map()

  for (const route of router.getRoutes().filter(isPublicSeoRoute)) {
    const key = getRouteKeyFromName(route.name)
    const lang = Object.keys(LOCALES).find((code) => route.name.startsWith(LOCALES[code].routePrefix))
    const alternates = pages.get(key) || {}
    alternates[lang] = router.resolve({ name: route.name }).path
    pages.set(key, alternates)
  }

  return [...pages.entries()]
    .map(([key, alternates]) => ({ key, alternates }))
    .sort((a, b) => a.alternates.en.localeCompare(b.alternates.en))
}

export async function collectMessages() {
  const locales = Object.values(LOCALES).map(({ i18n }) => i18n)
  const entries = await Promise.all(locales.map(async (locale) => {
    const { default: tree } = await import(`../src/i18n/${locale}/index.js`)
    return [locale, Object.fromEntries(flattenMessages(tree))]
  }))
  return Object.fromEntries(entries)
}

const vueFiles = async (dir) => {
  const entries = await readdir(dir, { withFileTypes: true })
  const nested = await Promise.all(entries.map((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return vueFiles(path)
    return entry.name.endsWith('.vue') ? [path] : []
  }))
  return nested.flat()
}

export async function collectHeadings() {
  const root = fileURLToPath(new URL('../src/', import.meta.url))
  const headings = {}
  for (const file of await vueFiles(root)) {
    const source = await readFile(file, 'utf-8')
    for (const [, key, level] of source.matchAll(/<SeoHeading\s+text-key="([^"]+)"\s+:level="(\d)"/g)) {
      headings[key] = Number(level)
    }
  }
  return headings
}

export async function writeSeoPages(distDir) {
  const locales = Object.fromEntries(Object.entries(LOCALES).map(([lang, { i18n }]) => [lang, i18n]))
  await writeFile(join(distDir, 'seo-pages.json'), JSON.stringify({ locales, pages: collectSeoPages() }))
  await writeFile(join(distDir, 'messages.json'), JSON.stringify(await collectMessages()))
  await writeFile(join(distDir, 'headings.json'), JSON.stringify(await collectHeadings()))
}
