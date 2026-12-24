const track=document.querySelector('.track')
const group=document.createElement('div')
function add(src,title,link){
 const a=document.createElement('a'), img=new Image(), label=document.createElement('span')
 a.href=link
 img.src=src
 img.alt=''
 img.loading='lazy'
 label.textContent=title
 a.append(img,label)
 group.append(a)
}
add('assets/media/hku-exhibition.webp','HKU / EMSD exhibition','#journey-hku')
for(const card of document.querySelectorAll('.award-photo-card')){
 add(card.querySelector('img').getAttribute('src'),card.querySelector('p').textContent+' · '+card.closest('.award-year-group').querySelector('h3').textContent,card.querySelector('a').href)
}
add('assets/media/ddc-satellites-enhanced.png','DDC Academy · Satellite science','#journey-ddc')
const duplicate=group.cloneNode(true)
duplicate.setAttribute('aria-hidden','true')
duplicate.querySelectorAll('a').forEach(a=>a.tabIndex=-1)
track.append(group,duplicate)
const toggle=document.querySelector('.reel button')
function pause(value){
 track.classList.toggle('paused',value)
 toggle.textContent=value?'Play loop':'Pause loop'
 toggle.setAttribute('aria-pressed',String(value))
}
pause(matchMedia('(prefers-reduced-motion: reduce)').matches)
toggle.onclick=()=>pause(!track.classList.contains('paused'))
