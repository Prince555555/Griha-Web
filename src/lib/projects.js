/**
 * File-system "database" for the portfolio.
 *
 *   src/projects/<category>/<image>.webp                    → a project with ONE photo
 *   src/projects/<category>/<project-folder>/01-a.webp …    → a project with SEVERAL photos
 *   src/ongoing/<image>.webp  |  src/ongoing/<project-folder>/*.webp   → "Ongoing Projects"
 *
 * - Drop images in → they appear on the site. Run `npm run images` to optimise .jpg/.png.
 * - The file (or project-folder) name becomes the title: "karanjit-complex" → "Karanjit Complex".
 * - A leading number controls order: "01-living-room.webp".
 * - The first photo (by name) is the card's cover image.
 * - New category? Create a folder; add a nicer label/blurb in CATEGORY_META (optional).
 */
const projectFiles = import.meta.glob('../projects/**/*.{webp,jpg,jpeg,png,avif}', { eager: true, query: '?url', import: 'default' })
const ongoingFiles = import.meta.glob('../ongoing/**/*.{webp,jpg,jpeg,png,avif}', { eager: true, query: '?url', import: 'default' })

const CATEGORY_META = {
  commercial: {
    label: 'Commercial',
    blurb: 'Shopping complexes, offices and mixed-use buildings designed for durability and long operating life.',
  },
  modern: {
    label: 'Modern',
    blurb: 'Clean lines, generous glazing and contemporary materials — homes built for today.',
  },
  'mixed-residential': {
    label: 'Mixed Residential',
    blurb: 'Multi-storey residences that blend brick, stone and render into one considered façade.',
  },
  classical: {
    label: 'Classical',
    blurb: 'Timeless proportions, arched openings and ornamental detail, engineered for modern safety.',
  },
  'interior-design': {
    label: 'Interior Design',
    blurb: 'Layered lighting, natural materials and tailored joinery — interiors designed to be lived in.',
  },
}

const titleCase = (s) => s.replace(/[-_]+/g, ' ').trim().replace(/\b\w/g, (c) => c.toUpperCase())
const prettyTitle = (name) => titleCase(name.replace(/\.[^.]+$/, '').replace(/^\d+[-_ ]*/, ''))
const numeric = (a, b) => a.localeCompare(b, undefined, { numeric: true })

/** entries: [{folder: string|null, file, url}] → projects [{id,title,cover,images[]}] */
function toProjects(entries) {
  const groups = new Map()
  for (const e of entries) {
    const id = e.folder ?? e.file
    if (!groups.has(id)) groups.set(id, { id, title: prettyTitle(e.folder ?? e.file), files: [] })
    groups.get(id).files.push(e)
  }
  return [...groups.values()]
    .map((g) => {
      const images = g.files.sort((a, b) => numeric(a.file, b.file)).map((f) => ({ src: f.url, title: g.title }))
      return { id: g.id, title: g.title, cover: images[0].src, images }
    })
    .sort((a, b) => numeric(a.id, b.id))
}

// ---- Selected Work (categories) ----
const byCategory = {}
for (const [path, url] of Object.entries(projectFiles)) {
  const parts = path.split('../projects/')[1].split('/')
  if (parts.length < 2) continue
  const [slug] = parts
  ;(byCategory[slug] ||= []).push({ folder: parts.length > 2 ? parts[1] : null, file: parts[parts.length - 1], url })
}
const order = Object.keys(CATEGORY_META)
const slugs = [...order.filter((s) => byCategory[s]), ...Object.keys(byCategory).filter((s) => !order.includes(s)).sort()]

export const CATEGORIES = slugs.map((slug) => ({
  slug,
  label: CATEGORY_META[slug]?.label ?? titleCase(slug),
  blurb: CATEGORY_META[slug]?.blurb ?? '',
  projects: toProjects(byCategory[slug]),
}))
export const getCategory = (slug) => CATEGORIES.find((c) => c.slug === slug)

// ---- Ongoing Projects ----
const ongoingEntries = Object.entries(ongoingFiles).map(([path, url]) => {
  const parts = path.split('../ongoing/')[1].split('/')
  return { folder: parts.length > 1 ? parts[0] : null, file: parts[parts.length - 1], url }
})

// Shown until you add your own photos to src/ongoing/ (these are the ongoing sites listed on the old website).
const OLD = 'https://grihaconstruction.com.np/wp-content/uploads/2025/07/'
const remote = (id, title, meta, file) => ({ id, title, meta, cover: OLD + file, images: [{ src: OLD + file, title }] })
const ONGOING_FALLBACK = [
  remote('tikathali', 'Commercial Building', 'Tikathali, Lalitpur', '1_7-Photo-scaled.jpg'),
  remote('budhanilkantha', 'Residence', 'Budhanilkantha, Kathmandu', 'Screenshot-2025-07-13-at-11.22.40-1080x613.png'),
  remote('sunakothi', 'Residence', 'Sunakothi, Lalitpur', 'Renders_8-Photo-1080x608.jpg'),
]

export const ONGOING = ongoingEntries.length ? toProjects(ongoingEntries) : ONGOING_FALLBACK
