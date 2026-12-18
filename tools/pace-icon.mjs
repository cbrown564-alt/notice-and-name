// Run from the app root with bun tools/pace-icon.mjs.
import { resolve } from 'node:path'
const { chromium } = await import(resolve(process.env.EXACT ?? '../expo/exact','node_modules/playwright-core/index.mjs'))
const browser = await chromium.launch({channel:'chrome'})
try {
  const page = await browser.newPage({viewport:{width:1024,height:1024}})
  await page.setContent(`<style>body{margin:0}</style>
    <svg viewBox="0 0 256 256">
      <defs>
        <linearGradient id="coral" x2="0" y2="1"><stop stop-color="#ffc997"/><stop offset="1" stop-color="#ee674c"/></linearGradient>
        <linearGradient id="mint" x2="0" y2="1"><stop stop-color="#b6dec5"/><stop offset="1" stop-color="#37685c"/></linearGradient>
        <path id="wave" d="M-12 86 Q46 -12 128 128 T268 170 V222 Q198 292 128 146 T-12 138Z"/>
      </defs>
      <rect width="256" height="256" fill="#312338"/>
      <use href="#wave" fill="url(#mint)" transform="translate(256 0) scale(-1 1)"/>
      <use href="#wave" fill="url(#coral)"/>
      <circle cx="128" cy="128" r="36" fill="#312338"/>
      <circle cx="128" cy="128" r="25" fill="#ffcf7e"/>
      <path d="M128 33 Q130 54 143 56 Q130 58 128 79 Q126 58 113 56 Q126 54 128 33" fill="#ffcf7e"/>
      <circle cx="128" cy="199" r="5" fill="#ffcf7e"/>
    </svg>`)
  await page.screenshot({path:'assets/Pace.png'})
} finally { await browser.close() }
