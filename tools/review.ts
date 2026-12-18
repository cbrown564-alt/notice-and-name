// Print a self-contained review copy. Only authored content is read.
import { readFileSync } from "node:fs"
import { chapters, concepts, pathways, prompts } from "../content"

const escape = (s: string) => Bun.escapeHTML(s)
const list = (items: string[]) => '<ul>' + items.map(s => '<li>' + escape(s) + '</li>').join('') + '</ul>'
const modes: Record<string,string> = { building: "arBuilding", plateauing: "arPlateau", edging: "arEdging" }

// Captions are single-line Exact functions. Show each branch separately,
// keeping substitutions visible and following helpers that supply wording.
const substitutions: Record<string, string> = {
  askOpen: "opening", askSpec: "specific change", askInvite: "invitation",
  epBack: "sensation", part: "body part", spWhere: "location", sdWhen: "time of day",
  puSecs: "interval", tlSentence: "description", tlBegin: "suggested motion",
  tlAdj: "pressure", tlAdjCap: "pressure", tlNoun: "motion", tlPaceCap: "pace",
  tlWhere: "location", tlWhereHeld: "location",
}

function captions(id: string) {
  const file = (modes[id] ? "arousal" : id) + ".contract"
  const source = readFileSync(new URL("../instruments/" + file, import.meta.url), "utf8")
  const root = modes[id] ?? (id === "pace" ? "paceLine" : source.match(/Caption\(line=(\w+)\(/)?.[1])
  if (!root) throw Error("Check the caption in " + file)
  const functions = new Map([...source.matchAll(/^fn (\w+)\(.*?\): string = (.+)$/gm)].map(m => [m[1], m[2]]))
  const pending = new Set([root])
  const branches = new Set<string>()
  for (const name of pending) {
    const body = functions.get(name)
    if (!body) throw Error("Missing caption function " + name)
    for (const [,call] of body.matchAll(/(\w+)\(/g)) {
      if (functions.has(call)) pending.add(call)
    }
    for (const match of body.matchAll(/"([^"]*)"|`([^`]*)`/g)) {
      if (body.slice(0, match.index).trimEnd().endsWith("=")) continue
      const text = match[1] ?? match[2]
      if (text) branches.add(text.replace(/\$\{([^}]+)\}/g, (_, expression) => {
        const label = expression.startsWith("(gap /") ? "number" : substitutions[expression.split("(")[0]]
        if (!label) throw Error("Label the substitution " + expression)
        return "[" + label + "]"
      }))
    }
  }
  if (!branches.size) throw Error("No wording found in " + file)
  return list([...branches])
}

const sections = concepts.map(c => `
<section id="${escape(c.id)}">
<h2>${escape(c.name)}</h2>
<p>${escape(c.tagline)} · ${escape(c.hint)}</p>
<h3>Drawing captions and wording options</h3>${captions(c.id)}
<h3>Lesson</h3>
${[c.definition,c.notice,c.understand,c.tryIt,c.reflect].map(t=>'<p>'+escape(t)+'</p>').join("")}
${c.stat.value ? '<p><strong>'+escape(c.stat.value)+'</strong> '+escape(c.stat.label)+' ('+escape(c.stat.source)+')</p>' : ''}
<p><strong>Source as shown</strong> · ${escape(c.source)}</p>
<h3>Examples and prompts</h3>${list([...c.phrases.map(p=>p.label+' · '+p.body), ...prompts.filter(p=>p.conceptId===c.id).map(p=>'Today · '+p.text)])}
<p class="decision">Keep / Revise / Hold &nbsp; · &nbsp; Evidence or change needed</p>
<a href="#index">Back to contents</a></section>`)

console.log(`<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Notice &amp; Name · Clinical review copy</title>
<style>
body{max-width:44rem;margin:auto;padding:1.2rem;font:1.1rem/1.55 Georgia,serif;color:#312338;background:#fffcf8;overflow-wrap:anywhere}
h1,h2{line-height:1.1}h2{font-size:2rem}h3,strong,a{color:#235447}li{margin:.6em 0}
h3,.decision,nav{font:600 1rem/1.5 system-ui}section,.decision{border-top:1px solid #bcaea2;padding-top:1rem;margin-top:2rem}
nav a{display:inline-block;padding:.65em .9em .65em 0}
@media print{section{break-before:page}h2,h3{break-after:avoid}li,p{break-inside:avoid}.decision{padding-bottom:4rem}section a{display:none}}
</style>
<header id="index"><h1>Notice &amp; Name</h1><p>Clinical review copy · ${new Date().toISOString().slice(0,10)} · Awaiting independent review</p>
<p>Read each caption alone first. Could it imply a diagnosis, a requirement to continue, or a result everyone should expect? Check numbers against the original population and question. Then read the lesson and try the drawing in the app.</p>
<p>Square brackets mark text supplied by the drawing. Alternatives and fragments appear separately. This copy does not show the animations or every assembled sentence. Annotate a private copy with the lesson, wording, decision, evidence, reviewer and date.</p></header>
<nav>${concepts.map(c=>'<a href="#'+escape(c.id)+'">'+escape(c.name)+'</a>').join('')}</nav>
<h2>First visit · Pace</h2>${captions("pace")}
<h2>Chapters and paths</h2>${list([...chapters.map(c=>c.name+' · '+c.blurb),...pathways.map(p=>p.name+' · '+p.summary)])}
${sections.join("")}</html>`)
