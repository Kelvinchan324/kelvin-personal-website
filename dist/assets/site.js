import { journeys } from './journey-data.js';

const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() { if (!menu || !navigation) return; menu.setAttribute('aria-expanded','false'); navigation.classList.remove('open'); }
if (menu && navigation) {
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('open', open);
  });
  document.addEventListener('pointerdown',event=>{if(!navigation.contains(event.target)&&!menu.contains(event.target))closeMenu()})
  document.querySelector('.header').querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if(event.key === 'Escape') closeMenu(); });
}
document.querySelector('#year').textContent = new Date().getFullYear();


const progress = document.querySelector('.scroll-progress');
let scrollPending = false;
function updateProgress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0) + ')';
  scrollPending = false;
}
window.addEventListener('scroll', () => { if (!scrollPending) { scrollPending = true; requestAnimationFrame(updateProgress); } }, {passive:true});
window.addEventListener('resize', updateProgress);
updateProgress();

const selectedWorkToggle = document.querySelector('.selected-work-toggle');
const selectedWorkContent = document.querySelector('#selected-work-content');
if (selectedWorkToggle && selectedWorkContent) {
  selectedWorkToggle.addEventListener('click', () => {
    const expanded = selectedWorkToggle.getAttribute('aria-expanded') === 'true';
    selectedWorkToggle.setAttribute('aria-expanded', String(!expanded));
    selectedWorkContent.hidden = expanded;
    selectedWorkToggle.innerHTML = (expanded ? 'Show projects' : 'Collapse projects') + ' <span aria-hidden="true">' + (expanded ? '+' : '−') + '</span>';
    updateProgress();
  });
}

function keyboardTabs(tablist, select) {
  tablist.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const current = tabs.indexOf(document.activeElement);
    if (current < 0) return;
    event.preventDefault();
    const index = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (current + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    select(tabs[index]); tabs[index].focus();
  });
}


const create = (tag, className, text) => { const node = document.createElement(tag); if(className) node.className = className; if(text) node.textContent = text; return node; };
const externalLink = (label,url,className='artifact-action') => { const link=create('a',className,label); link.href=url; link.target='_blank'; link.rel='noopener noreferrer'; return link; };
const downloadLink = (label,url) => { const link=create('a','artifact-action',label); link.href=url; link.download=''; return link; };
let modelModule;

async function showModel(panel, artifact) {
  const stage=create('div','model-stage');
  const model=create('model-viewer');
  model.setAttribute('src',artifact.src); model.setAttribute('poster',artifact.poster);
  model.setAttribute('alt',artifact.title); model.setAttribute('camera-controls',''); model.setAttribute('touch-action','pan-y');
  model.setAttribute('camera-orbit','35deg 65deg auto'); model.setAttribute('shadow-intensity','1');
  model.setAttribute('exposure','1'); model.setAttribute('interaction-prompt','none');
  const status=create('p','model-status','Loading interactive 3D view…'); status.setAttribute('role','status');
  model.addEventListener('load',()=>status.remove(),{once:true});
  model.addEventListener('error',()=>{status.textContent='3D preview unavailable in this browser. You can download the model below.';},{once:true});
  stage.append(model,status); panel.append(stage);
  const controls=create('div','model-controls'); controls.append(create('span','','DRAG TO ROTATE / SCROLL TO ZOOM'));
  const actions=create('div','artifact-actions'); const reset=create('button','artifact-action','Reset view');reset.type='button';
  reset.addEventListener('click',()=>{model.setAttribute('camera-orbit','35deg 65deg auto');model.setAttribute('camera-target','auto auto auto');model.setAttribute('field-of-view','auto');model.jumpCameraToGoal?.();});
  actions.append(reset,downloadLink('Download GLB',artifact.src)); controls.append(actions);panel.append(controls);
  try { modelModule ??= import('./vendor/model-viewer.min.js'); await modelModule; }
  catch {status.textContent='3D preview could not load. Download the model or view the concept image.';const fallback=create('img','artifact-image');fallback.src=artifact.poster;fallback.alt=artifact.title;stage.prepend(fallback);}
}

function renderArtifact(workspace, index) {
  const entry=journeys.find(item=>item.id===workspace.dataset.journey);
  const artifact=entry?.artifacts[index]; if(!artifact) return;
  const panel=workspace.querySelector('.artifact-panel');
  panel.querySelectorAll('video').forEach(video=>video.pause());
  panel.replaceChildren(); panel.setAttribute('aria-labelledby','tab-'+entry.id+'-'+index);
  workspace.querySelectorAll('[role="tab"]').forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;});
  workspace.dataset.activeArtifact=String(index);
  if(artifact.type==='image') {
    const image=create('img','artifact-image');image.src=artifact.src;image.alt=artifact.caption;image.loading='lazy';panel.append(image);
  } else if(artifact.type==='video') {
    const video=create('video');video.controls=true;video.playsInline=true;video.preload='metadata';video.poster=artifact.poster;video.src=artifact.src;
    video.append(downloadLink('Download video',artifact.src));panel.append(video);
  } else if(artifact.type==='model') {
    showModel(panel,artifact);
  } else if(artifact.type==='website') {
    const card=create('div','website-card');
    if(artifact.logo) { const logo=create('img','website-logo');logo.src=artifact.logo;logo.alt=artifact.logoAlt || artifact.title;logo.loading='lazy';card.append(logo); }
    const hostLabel=/^https?:/.test(artifact.url)?new URL(artifact.url).hostname:'Archived on this site · '+artifact.url;
    card.append(create('span','eyebrow',/^https?:/.test(artifact.url)?'ON THE WEB':'ARCHIVED PAGE'),create('h4','',artifact.title),create('p','',hostLabel));
    const actions=create('div','artifact-actions');const preview=create('button','artifact-action','Load website here');preview.type='button';
    actions.append(externalLink('Open full website',artifact.url,'artifact-action accent'),preview);card.append(actions);panel.append(card);
    preview.addEventListener('click',()=>{
      const iframe=create('iframe','embedded-website');iframe.title=artifact.title;iframe.src=artifact.url;iframe.loading='lazy';iframe.referrerPolicy='no-referrer';iframe.setAttribute('sandbox','allow-scripts allow-same-origin allow-popups');
      card.after(iframe);preview.remove();
      const note=create('p','artifact-caption','If this website does not allow embedded viewing, use “Open full website” above.');iframe.after(note);
    },{once:true});
  } else if(artifact.type==='files') {
    const list=create('div','file-list');artifact.files.forEach(file=>{
      const link=create('a','file-row');link.href=file.src;link.download='';const label=create('span');label.append(create('b','',file.title));link.append(label,create('span','',file.format+' ↓'));list.append(link);
    });panel.append(list);
  } else if(artifact.type==='notes') {
    const notes=create('div','artifact-notes');notes.append(create('h4','',artifact.heading));const sections=create('div','note-sections');
    artifact.sections.forEach(section=>{const block=create('div');block.append(create('strong','',section.title),create('p','',section.text));sections.append(block);});notes.append(sections);panel.append(notes);
  }
  panel.append(create('p','artifact-caption',artifact.caption));
}

document.querySelectorAll('.journey-entry').forEach(details=>{
  const workspace=details.querySelector('.artifact-workspace');
  const tabs=workspace.querySelector('.artifact-tabs');
  if (!tabs) { details.addEventListener('toggle', updateProgress); return; }
  const select=button=>renderArtifact(workspace,Number(button.dataset.artifact));
  tabs.addEventListener('click',event=>{const button=event.target.closest('[data-artifact]');if(button)select(button);});
  keyboardTabs(tabs,select);
  details.addEventListener('toggle',()=>{
    if(details.open && workspace.dataset.activeArtifact===undefined) renderArtifact(workspace,0);
    if(!details.open) workspace.querySelectorAll('video').forEach(video=>video.pause());
    updateProgress();
  });
});
function openLinkedJourney(){const target=document.getElementById(location.hash.slice(1));if(target?.matches('.journey-entry')){target.open=true;}}
window.addEventListener('hashchange',openLinkedJourney);openLinkedJourney();

const journeyEntries = [...document.querySelectorAll('.journey-entry')];
const expandAll = document.querySelector('.expand-all');
function syncExpandAll() {
  const allOpen = journeyEntries.every(entry => entry.open);
  expandAll.setAttribute('aria-expanded', String(allOpen));
  expandAll.innerHTML = (allOpen ? 'Collapse all' : 'Expand all') + ' <span aria-hidden="true">' + (allOpen ? '−' : '+') + '</span>';
}
expandAll.hidden = false;
expandAll.addEventListener('click', () => {
  const open = !journeyEntries.every(entry => entry.open);
  journeyEntries.forEach(entry => { entry.open = open; });
  syncExpandAll();
});
journeyEntries.forEach(entry => entry.addEventListener('toggle', syncExpandAll));
syncExpandAll();

const portrait = document.querySelector('.about-portrait');
const portraitSlides = [...portrait.querySelectorAll('.portrait-slide')];
const portraitSelectors = [...portrait.querySelectorAll('.portrait-select')];
const portraitPlay = portrait.querySelector('.portrait-play');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const coins=[...document.querySelectorAll('.flip-photo')]
const surfaces=[...coins,portrait]
let turns=0,portraitPlaying=!reducedMotion.matches,portraitTimer
function syncPhoto(){
 const index=Math.abs(turns%2)
 const zh=document.documentElement.lang.startsWith('zh')
 for(const surface of surfaces){
  surface.style.setProperty('--turn',turns*180+'deg')
  surface.querySelectorAll('img').forEach((img,i)=>img.setAttribute('aria-hidden',String(i!==index)))
 }
 for(const coin of coins){
  const label=zh?'關於我':'About Me'
  coin.setAttribute('aria-label',label)
  coin.title=label
 }
 portraitSelectors.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
}
function schedulePortrait(){
 clearInterval(portraitTimer)
 portraitPlay.setAttribute('aria-label',portraitPlaying?'Pause photo slideshow':'Play photo slideshow')
 portraitPlay.textContent=portraitPlaying?'Ⅱ':'▶'
 if(portraitPlaying&&!document.hidden&&!reducedMotion.matches)portraitTimer=setInterval(()=>{turns++;syncPhoto()},4500)
}
function turn(direction){
 turns+=direction;syncPhoto()
}
window.addEventListener('portrait-turn',e=>turn(e.detail))
for(const surface of surfaces){
 let drag=null,ignoreClick=false
 surface.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||e.target.closest('.portrait-controls'))return
  ignoreClick=false
  drag={x:e.clientX,y:e.clientY}
  surface.setPointerCapture(e.pointerId)
 })
 surface.addEventListener('pointercancel',()=>{drag=null})
 surface.addEventListener('pointerup',e=>{
  if(!drag||!e.isPrimary)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  drag=null
  ignoreClick=Math.max(Math.abs(dx),Math.abs(dy))>10
  if(Math.abs(dx)>24&&Math.abs(dx)>Math.abs(dy))turn(Math.sign(dx))
 })
 surface.addEventListener('click',e=>{
  if(e.target.closest('.portrait-controls'))return
  if(!ignoreClick||!e.detail){
   if(surface.id==='portrait'){
    document.querySelector('#bio-link')?.click()
   }else{
    turn(1)
   }
  }
  ignoreClick=false
 })
 surface.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault();e.stopPropagation()
  if(!e.repeat)turn(e.key==='ArrowLeft'?-1:1)
 })
}
let lastScroll=0,delta=0,flipped=false
document.addEventListener('wheel',e=>{
 if(e.ctrlKey||(!e.shiftKey&&Math.abs(e.deltaX)<=Math.abs(e.deltaY)))return
 if(!e.target.closest('#portrait,.about-portrait'))return
 e.preventDefault()
 const now=performance.now()
 if(now-lastScroll>180){delta=0;flipped=false}
 lastScroll=now
 delta+=(e.deltaX||e.deltaY)*(e.deltaMode?32:1)
 if(!flipped&&Math.abs(delta)>22){turn(-Math.sign(delta));flipped=true}
},{passive:false})
portraitSelectors.forEach((button,i)=>button.onclick=()=>turn(i-Math.abs(turns%2)))
portraitPlay.onclick=()=>{portraitPlaying=!portraitPlaying;schedulePortrait()}
document.addEventListener('visibilitychange',schedulePortrait)
document.querySelector('#archive').addEventListener('close',()=>{schedulePortrait()})
new MutationObserver(syncPhoto).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
portrait.querySelector('.portrait-controls').hidden=false
syncPhoto();schedulePortrait()
