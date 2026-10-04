import { readFile, writeFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const records = JSON.parse(await readFile(new URL('content/journey.json', root), 'utf8'));
const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const labels = {image:'PHOTO',video:'VIDEO',website:'WEBSITE',model:'3D MODEL',files:'CAD FILES',notes:'WORK NOTES'};
const markup = records.map((item) => `<details class="journey-entry" id="journey-${esc(item.id)}">
  <summary><span class="journey-date">${esc(item.period)}</span><span class="organization-heading">${item.logo?`<span class="organization-logo logo-${esc(item.id)}"><img src="${esc(item.logo)}" alt="" loading="lazy"></span>`:''}<span class="journey-title"><strong>${esc(item.organisation)}</strong><span>${esc(item.role)}</span></span></span><span class="journey-category">${esc(item.category)}</span><span class="expand-icon" aria-hidden="true">+</span></summary>
  <div class="journey-content"><div class="journey-description"><p class="eyebrow">THE WORK</p><h3>${esc(item.intro)}</h3><ul>${item.work.map(text=>`<li>${esc(text)}</li>`).join('')}</ul><div class="tags">${item.focus.map(text=>`<span>${esc(text)}</span>`).join('')}</div></div>
  <div class="artifact-workspace" data-journey="${esc(item.id)}">${item.artifacts.length===1 && item.artifacts[0].presentation==='link-only' ? `<a class="button dark-button" href="${esc(item.artifacts[0].url)}" target="_blank" rel="noopener noreferrer">Open Full website <span aria-hidden="true">↗</span></a>` : `<div class="artifact-tabs" role="tablist" aria-label="${esc(item.organisation)} supporting work">${item.artifacts.map((artifact,i)=>`<button type="button" role="tab" id="tab-${esc(item.id)}-${i}" aria-controls="panel-${esc(item.id)}" aria-selected="${i===0}" tabindex="${i===0?'0':'-1'}" data-artifact="${i}"><span>${labels[artifact.type]}</span>${esc(artifact.title)}</button>`).join('')}</div><div class="artifact-panel" id="panel-${esc(item.id)}" role="tabpanel" tabindex="0" aria-labelledby="tab-${esc(item.id)}-0"><p class="artifact-noscript">Enable JavaScript to view the supporting media. The work summary remains available above.</p></div>`}</div></div>
</details>`).join('\n');
const htmlPath = new URL('dist/index.html',root);
const html = await readFile(htmlPath,'utf8');
if(!html.includes('<!-- JOURNEY:START -->') || !html.includes('<!-- JOURNEY:END -->')) throw new Error('Journey markers not found');
await writeFile(htmlPath,html.replace(/<!-- JOURNEY:START -->[\s\S]*?<!-- JOURNEY:END -->/,`<!-- JOURNEY:START -->\n${markup}\n<!-- JOURNEY:END -->`));
await writeFile(new URL('dist/assets/journey-data.js',root),`export const journeys = ${JSON.stringify(records,null,2)};\n`);
console.log(`Built ${records.length} expandable experience entries.`);
