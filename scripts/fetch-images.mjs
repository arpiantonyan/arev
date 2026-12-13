import { mkdir, writeFile, access } from 'node:fs/promises'
import path from 'node:path'

const outDir = path.resolve('public/images')
const ua = 'AREVEditorial/1.8 (offline cultural guide; contact: hello@arev.example)'

const jobs = [
  ['gyumri.jpg', 'Gyumri Armenia architecture'],
  ['kapan.jpg', 'Kapan Syunik Armenia'],
  ['areni.jpg', 'Areni village Armenia'],
  ['noravank.jpg', 'Noravank monastery Armenia'],
  ['garni.jpg', 'Garni Temple Armenia'],
  ['symphony.jpg', 'Garni Gorge basalt Armenia'],
  ['geghard.jpg', 'Geghard monastery Armenia'],
  ['khor-virap.jpg', 'Khor Virap monastery'],
  ['echmiadzin.jpg', 'Mother See of Holy Etchmiadzin'],
  ['zvartnots.jpg', 'Zvartnots Cathedral Armenia'],
  ['lake-sevan.jpg', 'Lake Sevan Armenia'],
  ['sevanavank.jpg', 'Sevanavank monastery'],
  ['haghartsin.jpg', 'Haghartsin monastery'],
  ['goshavank.jpg', 'Goshavank monastery'],
  ['haghpat.jpg', 'Haghpat Monastery'],
  ['sanahin.jpg', 'Sanahin Monastery'],
  ['akhtala.jpg', 'Akhtala monastery frescoes'],
  ['amberd.jpg', 'Amberd fortress Armenia'],
  ['aragats.jpg', 'Mount Aragats'],
  ['kecharis.jpg', 'Kecharis monastery'],
  ['matenadaran.jpg', 'Matenadaran Yerevan'],
  ['erebuni.jpg', 'Erebuni fortress'],
  ['sardarapat.jpg', 'Sardarapat Memorial Armenia'],
  ['tsitsernakaberd.jpg', 'Tsitsernakaberd memorial'],
  ['blue-mosque.jpg', 'Blue Mosque Yerevan'],
  ['khachkar.jpg', 'khachkar Armenia'],
  ['lavash.jpg', 'lavash tonir Armenia'],
  ['market.jpg', 'Yerevan fruit market'],
  ['carpet.jpg', 'Armenian carpet'],
  ['mountains.jpg', 'Armenia highland landscape'],
  ['orchard.jpg', 'Ararat valley orchard Armenia'],
  ['ijevan.jpg', 'Ijevan Armenia'],
  ['ashtarak.jpg', 'Ashtarak Armenia'],
  ['south-road.jpg', 'Syunik mountains Armenia road'],
]

async function exists(file) {
  try {
    await access(file)
    return true
  } catch {
    return false
  }
}

async function sleep(ms) {
  await new Promise((r) => setTimeout(r, ms))
}

async function search(query, attempt = 0) {
  const url = new URL('https://commons.wikimedia.org/w/api.php')
  url.searchParams.set('action', 'query')
  url.searchParams.set('format', 'json')
  url.searchParams.set('generator', 'search')
  url.searchParams.set('gsrsearch', query)
  url.searchParams.set('gsrnamespace', '6')
  url.searchParams.set('gsrlimit', '8')
  url.searchParams.set('prop', 'imageinfo')
  url.searchParams.set('iiprop', 'url|size|mime|extmetadata')
  url.searchParams.set('iiurlwidth', '1800')
  const res = await fetch(url, { headers: { 'User-Agent': ua, 'Api-User-Agent': ua } })
  if (res.status === 429 && attempt < 4) {
    await sleep(12000 * (attempt + 1))
    return search(query, attempt + 1)
  }
  if (!res.ok) throw new Error(`search ${res.status} ${query}`)
  const data = await res.json()
  const pages = Object.values(data.query?.pages || {})
  const candidates = []
  for (const page of pages) {
    const info = page.imageinfo?.[0]
    if (!info) continue
    const mime = String(info.mime || '')
    if (!mime.includes('jpeg') && !mime.includes('png')) continue
    const meta = info.extmetadata || {}
    candidates.push({
      title: page.title,
      mime,
      width: info.thumbwidth || info.width,
      size: info.size,
      thumb: info.thumburl,
      original: info.url,
      artist: meta.Artist?.value || '',
      license: meta.LicenseShortName?.value || '',
    })
  }
  candidates.sort((a, b) => (b.width || 0) - (a.width || 0))
  return candidates[0]
}

function strip(html) {
  return String(html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim()
}

async function download(url, dest, attempt = 0) {
  const res = await fetch(url, { headers: { 'User-Agent': ua } })
  if (res.status === 429 && attempt < 4) {
    await sleep(12000 * (attempt + 1))
    return download(url, dest, attempt + 1)
  }
  if (!res.ok) throw new Error(`download ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  await writeFile(dest, buf)
  return buf.length
}

await mkdir(outDir, { recursive: true })
await mkdir(path.resolve('content'), { recursive: true })

let previous = []
const creditsPath = path.resolve('content/image-credits.json')
if (await exists(creditsPath)) {
  previous = JSON.parse(await (await import('node:fs/promises')).readFile(creditsPath, 'utf8'))
}

const credits = [...previous]

for (const [file, query] of jobs) {
  const dest = path.join(outDir, file)
  if (await exists(dest)) {
    console.log('SKIP', file)
    continue
  }
  try {
    const hit = await search(query)
    if (!hit) {
      console.log('MISS', file)
      await sleep(2500)
      continue
    }
    const src = hit.thumb || hit.original
    const bytes = await download(src, dest)
    credits.push({
      file,
      sourceTitle: hit.title,
      sourceUrl: hit.original,
      artist: strip(hit.artist).slice(0, 240),
      license: strip(hit.license).slice(0, 120),
      bytes,
    })
    console.log('OK', file, bytes, hit.title)
  } catch (error) {
    console.log('ERR', file, error.message)
  }
  await sleep(3000)
}

await writeFile(creditsPath, JSON.stringify(credits, null, 2))
console.log('done', credits.length)
