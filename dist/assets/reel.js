const host=document.querySelector('.reel-rows')
const items=[
 ['assets/cern/accelerator-tunnel.webp','#journey-cern'],
 ['assets/cern/jungfraujoch.webp','#journey-cern'],
 ['assets/hko/weather-balloon.webp','#journey-hko'],
 ['assets/events/zero-carbon-park-ai-expo.webp','https://airb.hk/'],
 ['assets/events/hk-arts-centre-go2.webp','https://airb.hk/'],
 ['assets/events/party-dec-2026-go2.webp','https://airb.hk/'],
 ['assets/events/real-estate-inspection-go2.webp','https://airb.hk/'],
 ['assets/events/cas-robot-dog-demo-blurred.webp','https://airb.hk/'],
 ['assets/events/kns-lion-dance-go2.webp','https://airb.hk/'],
 ['assets/media/hku-exhibition.webp','#journey-hku'],
 ['assets/media/hku-class-photo.webp','#journey-hku'],
 ['assets/media/ddc-satellites-enhanced.webp','#journey-ddc'],
 ['assets/events/hku-robotics-hackathon-2026.jpg','https://talented.hku.hk/robotics-hackathon-2026/'],
 ['assets/awards/hku-deeptech100.webp','assets/awards/hku-deeptech100.webp'],
 ['assets/awards/meituan-challenge.webp','assets/awards/meituan-challenge.webp'],
 ['assets/awards/usel-asmpt-2025.webp','assets/awards/usel-asmpt-2025.webp'],
 ['assets/awards/aerc-2025.webp','assets/awards/aerc-2025.webp'],
 ['assets/awards/robocon-2022.webp','assets/awards/robocon-2022.webp'],
 ['assets/awards/robocon-2021.webp','assets/awards/robocon-2021.webp']
]
const tracks=[]
let reelBuilt=false
function buildReel(){
 if(reelBuilt||!host)return
 reelBuilt=true
 for(let r=0;r<3;r++){
  const track=document.createElement('div')
  track.className='track reel-row r'+(r+1)
  const group=document.createElement('div')
  const slice=items.filter((_,idx)=>idx%3===r)
  for(const [src] of slice){
   const tile=document.createElement('div'),img=new Image()
   tile.className='reel-tile'
   img.src=src;img.alt='';img.decoding='async'
   tile.append(img)
   group.append(tile)
  }
  const dup=group.cloneNode(true)
  dup.setAttribute('aria-hidden','true')
  dup.querySelectorAll('a').forEach(a=>a.tabIndex=-1)
  track.append(group,dup)
  host.append(track)
  tracks.push(track)
 }
 pause(matchMedia('(prefers-reduced-motion: reduce)').matches)
}
const archiveDialog=document.querySelector('#archive')
if(archiveDialog){
 if(archiveDialog.open)buildReel()
 else new MutationObserver(()=>{if(archiveDialog.open)buildReel()}).observe(archiveDialog,{attributes:true,attributeFilter:['open']})
}else buildReel()
const toggle=document.querySelector('.reel .reel-actions button')
function pause(value){
 tracks.forEach(t=>t.classList.toggle('paused',value))
 if(toggle){
  toggle.textContent=value?'Play loop':'Pause loop'
  toggle.setAttribute('aria-pressed',String(value))
 }
}
pause(matchMedia('(prefers-reduced-motion: reduce)').matches)
if(toggle)toggle.onclick=()=>pause(!tracks[0]?.classList.contains('paused'))
