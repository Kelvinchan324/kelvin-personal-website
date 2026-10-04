import { journeys } from './journey-data.js';

const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {menu.setAttribute('aria-expanded','false'); navigation.classList.remove('open');}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if(event.key === 'Escape') closeMenu(); });
document.querySelector('#year').textContent = new Date().getFullYear();

const themeButton = document.querySelector('.theme-toggle');
function updateThemeLabel() {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeButton.setAttribute('aria-label', 'Switch to ' + (dark ? 'light' : 'dark') + ' mode');
  themeButton.title = themeButton.getAttribute('aria-label');
  document.querySelector('meta[name="theme-color"]').content = dark ? '#0d131b' : '#f5f7fa';
}
themeButton.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('kc-theme-v2', theme); } catch {}
  updateThemeLabel();
});
updateThemeLabel();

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
    selectedWorkToggle.innerHTML = (expanded ? 'Show selected work' : 'Collapse selected work') + ' <span aria-hidden="true">' + (expanded ? '+' : '−') + '</span>';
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
    card.append(create('span','eyebrow','ON THE WEB'),create('h4','',artifact.title),create('p','',new URL(artifact.url).hostname));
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
let portraitIndex = 0;
let portraitPlaying = !reducedMotion.matches;
let portraitTimer;
function showPortrait(index) {
  portraitIndex = index;
  portraitSlides.forEach((slide, i) => {
    slide.classList.toggle('is-active', i === index);
    slide.setAttribute('aria-hidden', String(i !== index));
    portraitSelectors[i].setAttribute('aria-pressed', String(i === index));
  });
}
function schedulePortrait() {
  clearInterval(portraitTimer);
  portraitPlay.setAttribute('aria-label', portraitPlaying ? 'Pause photo slideshow' : 'Play photo slideshow');
  portraitPlay.textContent = portraitPlaying ? 'Ⅱ' : '▶';
  if (portraitPlaying && !document.hidden) portraitTimer = setInterval(() => showPortrait((portraitIndex + 1) % portraitSlides.length), 5000);
}
portraitSelectors.forEach((button, index) => button.addEventListener('click', () => { showPortrait(index); schedulePortrait(); }));
portraitPlay.addEventListener('click', () => { portraitPlaying = !portraitPlaying; schedulePortrait(); });
document.addEventListener('visibilitychange', schedulePortrait);
reducedMotion.addEventListener('change', () => { portraitPlaying = !reducedMotion.matches; schedulePortrait(); });
portrait.querySelector('.portrait-controls').hidden = false;
schedulePortrait();
