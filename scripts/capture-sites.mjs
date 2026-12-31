/*
  Tira os prints dos sites que aparecem no portfólio.

  Uso:
    pnpm shots                      todos os sites da lista
    pnpm shots lins                 só um site
    CHROME_PATH=/caminho/chrome pnpm shots

  Gera em public/images/sites/:
    <slug>-desktop.webp       1600 px, primeira tela no computador
    <slug>-desktop-800.webp   800 px, para telas menores
    <slug>-mobile.webp        primeira tela no celular
    <slug>-mobile-full.webp   o site no celular até 3600 px de altura
                              (é o que rola dentro do celular na página /sites)
*/
import fs from 'node:fs'
import puppeteer from 'puppeteer'
import sharp from 'sharp'

const SITES = [
  { slug: 'lins', url: 'https://linsservices.com.br/' },
  { slug: 'cantinho', url: 'https://cantinhopetlp.vercel.app/' },
  { slug: 'vetinfo-lp', url: 'https://www.vetinfo.com.br/' },
  // Os conceitos só existem depois do build:portfolio de cada repositório
  {
    slug: 'padaria',
    url: 'http://localhost:5173/conceitos/padaria/',
    requires: 'public/conceitos/padaria/index.html',
  },
  {
    slug: 'contabil',
    url: 'http://localhost:5173/conceitos/contabil/',
    requires: 'public/conceitos/contabil/index.html',
  },
]

const OUT = 'public/images/sites'
const MOBILE_CAP = 3600
const only = process.argv[2]
const iphone =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Rola a página inteira para as animações de entrada rodarem antes do print
async function warmUp(page, until) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      await page.evaluate(async (limit) => {
        const end = Math.min(document.documentElement.scrollHeight, limit)
        for (let y = 0; y < end; y += 300) {
          window.scrollTo(0, y)
          await new Promise((r) => setTimeout(r, 120))
        }
        window.scrollTo(0, 0)
        await new Promise((r) => setTimeout(r, 800))
      }, until)
      return
    } catch {
      // A página trocou de contexto (redirect). Espera e tenta de novo.
      await wait(2000)
    }
  }
}

fs.mkdirSync(OUT, { recursive: true })
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH,
  args: ['--no-sandbox', '--hide-scrollbars'],
})

async function capture(site) {
  // Computador
  const desktop = await browser.newPage()
  await desktop.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 })
  await desktop.goto(site.url, { waitUntil: 'networkidle2', timeout: 60000 })
  await wait(2500)
  await warmUp(desktop, 20000)
  const fold = await desktop.screenshot({ type: 'png' })
  await sharp(fold)
    .resize({ width: 1600 })
    .webp({ quality: 78 })
    .toFile(`${OUT}/${site.slug}-desktop.webp`)
  await sharp(fold)
    .resize({ width: 800 })
    .webp({ quality: 78 })
    .toFile(`${OUT}/${site.slug}-desktop-800.webp`)
  await desktop.close()

  // Celular
  const mobile = await browser.newPage()
  await mobile.setViewport({
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  })
  await mobile.setUserAgent(iphone)
  await mobile.goto(site.url, { waitUntil: 'networkidle2', timeout: 60000 })
  await wait(2500)
  await warmUp(mobile, MOBILE_CAP + 900)
  const mobileFold = await mobile.screenshot({ type: 'png' })
  await sharp(mobileFold)
    .resize({ width: 780 })
    .webp({ quality: 78 })
    .toFile(`${OUT}/${site.slug}-mobile.webp`)
  const height = await mobile.evaluate(
    () => document.documentElement.scrollHeight,
  )
  const full = await mobile.screenshot({
    type: 'png',
    clip: { x: 0, y: 0, width: 390, height: Math.min(height, MOBILE_CAP) },
    captureBeyondViewport: true,
  })
  await sharp(full, { limitInputPixels: false })
    .resize({ width: 600 })
    .webp({ quality: 74 })
    .toFile(`${OUT}/${site.slug}-mobile-full.webp`)
  await mobile.close()
}

for (const site of SITES.filter((s) => !only || s.slug === only)) {
  if (site.requires && !fs.existsSync(site.requires)) {
    console.log(`pulei: ${site.slug} (falta ${site.requires})`)
    continue
  }
  try {
    await capture(site)
    console.log(`ok: ${site.slug}`)
  } catch (error) {
    console.log(`erro: ${site.slug} (${error.message})`)
  }
}

await browser.close()
