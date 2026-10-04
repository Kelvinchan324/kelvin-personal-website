import {readFile,access} from 'node:fs/promises';
const root = new URL('../dist/',import.meta.url);
const html=await readFile(new URL('index.html',root),'utf8');
const journeys=JSON.parse(await readFile(new URL('../content/journey.json',root),'utf8'));
const refs=[...html.matchAll(/(?:src|href|poster)="([^"]+)"/g)].map(match=>match[1]).filter(value=>!value.startsWith('#')&&!/^[a-z]+:/i.test(value));
for(const entry of journeys) for(const artifact of entry.artifacts) {
  if(artifact.src)refs.push(artifact.src);
  if(artifact.poster)refs.push(artifact.poster);
  for(const file of artifact.files||[])refs.push(file.src);
}
const missing=[];
for(const file of new Set(refs)) {try {await access(new URL(file,root));}catch {missing.push(file);}}
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);
const brokenAnchors=[...html.matchAll(/href="#([^"]+)"/g)].map(match=>match[1]).filter(id=>!ids.includes(id));
const duplicates=ids.filter((id,index)=>ids.indexOf(id)!==index);
console.log(JSON.stringify({localAssets:new Set(refs).size,missing,brokenAnchors,duplicateIds:duplicates,journeys:journeys.length,athenaInPage:/athenaestus/i.test(html)},null,2));
if(missing.length||brokenAnchors.length||duplicates.length)process.exitCode=1;
