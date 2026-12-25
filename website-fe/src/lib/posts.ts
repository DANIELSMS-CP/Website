export type Post = {
  slug: string
  title: string
  date: string
  summary: string
  draft: boolean
  body: string
}

const published = import.meta.glob<string>('../posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

// Only loaded by `npm run dev`, so draft text never ends up in the built site.
const drafts = import.meta.env.DEV
  ? import.meta.glob<string>('../posts/drafts/*.md', {
      query: '?raw',
      import: 'default',
      eager: true,
    })
  : {}

function parse(path: string, raw: string): Post {
  const slug = path.split('/').pop()!.replace(/\.md$/, '')
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  const fields: Record<string, string> = {}
  for (const line of match?.[1].split(/\r?\n/) ?? []) {
    const colon = line.indexOf(':')
    if (colon > 0) fields[line.slice(0, colon).trim()] = line.slice(colon + 1).trim()
  }
  return {
    slug,
    title: fields.title || slug,
    date: fields.date || '',
    summary: fields.summary || '',
    draft: path.includes('/drafts/'),
    body: match ? match[2] : raw,
  }
}

/** Newest first. */
export const posts = Object.entries({ ...published, ...drafts })
  .map(([path, raw]) => parse(path, raw))
  .sort((a, b) => b.date.localeCompare(a.date))

export function formatDate(date: string) {
  const parsed = new Date(`${date}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return date
  return parsed.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
