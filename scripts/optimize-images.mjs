// Usage: npm run images
// Converts every .jpg/.jpeg/.png under src/projects/** and src/ongoing/** (any depth) to an
// optimised .webp (max 1800px wide) and removes the original.
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const ROOTS = ['src/projects', 'src/ongoing'].map((p) => path.resolve(p))
const MAX_W = 1800
let done = 0

async function walk(dir) {
  if (!fs.existsSync(dir)) return
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) { await walk(full); continue }
    if (!/\.(jpe?g|png)$/i.test(entry.name)) continue
    const out = full.replace(/\.(jpe?g|png)$/i, '.webp')
    await sharp(full).rotate().resize({ width: MAX_W, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out)
    fs.unlinkSync(full)
    done++
    console.log(`✓ ${path.relative(process.cwd(), out)}`)
  }
}

for (const root of ROOTS) await walk(root)
console.log(done ? `Optimised ${done} image(s).` : 'Nothing to optimise.')
