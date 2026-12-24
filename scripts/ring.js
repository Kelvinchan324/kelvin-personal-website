import * as T from 'three'
import {bindFleet} from '@/components/fleetHero'
import {bindGo2} from '@/components/go2Hero'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
const $=s=>document.querySelector(s), host=$('#ring'), screen=$('#landscape')
const stops=[
 ['HKUST','HKUST','2020 · Robotics team','My first teammates and I built robots for Robocon. Every match gave us a new problem to solve.','journey-robocon','科大機械人隊','2020 · 機械人大賽','我和隊友一起為 Robocon 製作機械人，每場比賽都帶來新的挑戰。'],
 ['HKO','Observatory','2022 · Hong Kong','I took radiation monitors out of the lab and onto Hong Kong’s rainy streets.','journey-hko','香港天文台','2022 · 環境監測','我把輻射監測儀帶出實驗室，走進香港雨中的街道。'],
 ['CERN','CERN','2024 · Summer research','Could a drone locate itself and map radiation at the same time? I spent a summer exploring that question.','journey-cern','歐洲核子研究中心','2024 · 暑期研究','無人機可以邊定位邊繪製輻射地圖嗎？我用一個暑假研究這個問題。'],
 ['Studio','A.T Matrix','Robotics studio','I bring prototypes into classrooms so students can build and test robots themselves.','journey-studio','A.T Matrix','機械人工作室','我把原型帶進課室，讓學生親手製作和測試機械人。'],
 ['RoboCPS','RoboCPS','HKU · Research assistant','At HKU, I build the mounts and mechanisms that let mobile robots sense and handle objects.','journey-robocps','RoboCPS','港大 · 研究助理','我在香港大學設計機械結構，讓移動機械人感知環境和搬運物件。'],
]
function insert(i,data,img){
 stops.splice(i,0,data);memories.splice(i,0,img)
}
const memories=['awards/robocon-2022.webp','hko/weather-balloon.png','cern/accelerator-tunnel.png','media/dual-arm.webp','organizations/hku.webp']
insert(2,['Physics','HKUST Physics','2023 · Materials','I built experiments to study how soft materials move and change shape.','journey-physics','科大物理系','2023 · 材料研究','我設計實驗，研究軟材料如何移動和變形。'],'physics/experimental-apparatus.png')
insert(4,['DDC','DDC Academy','2025 · Satellites','I helped students turn satellite mission ideas into prototypes they could test.','journey-ddc','DDC Academy','2025 · 衛星課程','我和學生將衛星任務構想變成可測試的原型。'],'media/ddc-satellites-enhanced.png')
insert(5,['CityU','CityU','2025 · Manufacturing','I built experimental systems for metal additive manufacturing research.','journey-cityu','香港城市大學','2025 · 製造研究','我為金屬增材製造研究搭建實驗系統。'],'media/cityu-prototype.png')
insert(7,['HKU','HKU Teaching','2025 · Engineering','I helped first-year engineering students turn their ideas into working robotic arms.','journey-hku','港大教學','2025 · 工程教育','我協助工程系一年級學生將構思變成可操作的機械臂。'],'media/hku-class-photo.png')
const thumbnails=[...memories]
const bots=['go2','microduck','aloha','pupper','so101','openduck']
const names=['Unitree Go2','Micro Duck','Aloha Mini','Pupper V3','SO-101','Open Duck Mini']
const order=stops.map((_,i)=>i%bots.length)
const zh=()=>document.documentElement.lang.startsWith('zh'), bi=(a,b)=>zh()?b:a
const tau=Math.PI*2,N=stops.length,step=tau/N,R=48
const mod=i=>(i%N+N)%N, fmt=n=>String(n).padStart(2,'0')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let arrival=0,index=0,angle=0,trip=null,map=true,auto=false,nextAt=0,zoom=1,world
const nav=$('#waypoints'),markers=$('#markers'),chapter=$('#chapter')
function buttons(parent){
 stops.forEach((s,i)=>{
  const b=document.createElement('button')
  b.onclick=()=>go(i)
  parent.append(b)
 })
}
buttons(nav); buttons(markers)
const layers=[['About Me','關於我','about'],['Projects','作品','robots'],['Journey','經歷','journey'],['Awards & Events','獎項與活動','awards']]
const sizes=[2.75,1.91,1.28,1]
let level=3,scale=1
const layerButtons=layers.map(([, ,id],i)=>{
 const b=document.createElement('button')
 b.onclick=()=>{if(i!==level)overview(i);else openPanel(id)}
 $('#layers').append(b)
 return b
})
const events=[
 ['DeepTech 100','awards/hku-deeptech100.webp'],
 ['Meituan','awards/meituan-challenge.webp'],
 ['HKU × EMSD','media/hku-exhibition.webp','journey-hku'],
 ['USEL–ASMPT','awards/usel-asmpt-2025.webp'],
 ['AERC','awards/aerc-2025.webp'],
 ['DDC Academy','media/ddc-satellites-enhanced.png','journey-ddc'],
 ['Robocon ’22','awards/robocon-2022.webp'],
 ['Robocon ’21','awards/robocon-2021.webp']
]
function place(el,i,n,offset=0){
 const a=tau*i/n+offset
 el.style.left=50+50*Math.sin(a)+'%'
 el.style.top=50-50*Math.cos(a)+'%'
}
events.forEach(([name,src,id],i)=>{
 const b=document.createElement('button'),img=new Image(),label=document.createElement('span')
 img.src='assets/'+src;img.alt='';label.textContent=name;b.append(img,label)
 place(b,i,events.length,Math.PI/8)
 b.onclick=()=>{
  if(id){openPanel(id);return}
  openPanel('awards')
  const card=document.querySelector('.award-photo-card img[src="assets/'+src+'"]').closest('article')
  archive.scrollTop+=card.getBoundingClientRect().top-archive.getBoundingClientRect().top-66
 }
 $('#milestones').append(b)
})
$('#bio-link').onclick=()=>openPanel('about')
function paint(){
 host.dataset.level=level
 layerButtons.forEach((b,i)=>{
  b.textContent=layers[i][zh()?1:0]
  b.setAttribute('aria-pressed',String(i===level))
 })
 $('#bio-link').textContent=bi('About Me','關於我')
 const i=mod(index),s=stops[i],k=zh()?5:1
 chapter.innerHTML='<small>'+fmt(i+1)+' / '+fmt(N)+'　·　'+s[k+1]+'</small><h2>'+s[k]+'</h2><p>'+s[k+2]+'</p><button id="go">'+bi('Next stop','下一站')+' →</button><a href="#'+s[4]+'">'+bi('Explore','深入了解')+' ↗</a>'
 $('#go').onclick=()=>go(index+1)
 const photo=document.createElement('button')
 photo.className='memory'
 photo.innerHTML='<img src="assets/'+memories[i]+'" alt="'+s[k]+'">'
 photo.onclick=()=>openPanel(s[4])
 chapter.prepend(photo)
 chapter.querySelector('a').onclick=e=>{e.preventDefault();openPanel(s[4])}
 const drive=document.createElement('button')
 drive.id='pilot-drive';drive.textContent=bi('Drive','駕駛')+' ↗'
 drive.onclick=()=>{play(false);window.dispatchEvent(new CustomEvent('simulate-robot',{detail:bots[order[i]]}))}
 chapter.append(drive)
 for(const a of document.querySelectorAll('.header a'))a.toggleAttribute('aria-current',a.hash===(map?'#ring':'#'+s[4]))

 for(const parent of [nav,markers])Array.from(parent.children).forEach((b,j)=>{
  b.textContent=zh()?['科大','天文台','物理','CERN','衛星','城大','工作室','港大教學','實驗室'][j]:stops[j][0]
  if(parent===markers){
   const img=new Image(),label=document.createElement('span')
   place(b,j,N,Math.PI)
   img.src='assets/'+thumbnails[j];img.alt=''
   label.textContent=b.textContent
   b.replaceChildren(img,label)
  }
  b.setAttribute('aria-label',fmt(j+1)+' '+stops[j][k])
  b.toggleAttribute('aria-current',i===j)
  if(i===j)b.setAttribute('aria-current','step')
 })
 nav.style.setProperty('--percent',((i+.5)/N*100)+'%')
 $('#pilot-name').textContent='◉  '+names[order[i]]

 $('#map-mode').textContent=map?bi('↙ Follow','↙ 跟隨'):bi('◎ Ring map','◎ 全景')
 $('#map-mode').setAttribute('aria-pressed',map)
 $('#travel').textContent=map?bi('Scroll to zoom · Swipe to travel','滾動縮放 · 左右滑動探索'):bi('← Swipe to travel →','← 左右滑動探索 →')
 play(auto)
}
const archive=$('#archive'),welcome=$('#welcome')
document.body.append($('#lab'))
const pointer={x:innerWidth/2,y:innerHeight/2}
window.addEventListener('pointermove',e=>{pointer.x=e.clientX;pointer.y=e.clientY},{passive:true})
const orbit=$('#inner-orbit')
const portraits=bots.map((id,i)=>{
 const key=document.createElement('button')
 key.title=names[i]
 key.setAttribute('aria-label',names[i]+' · simulator')
 key.style.left=50+49*Math.sin(tau*i/6)+'%'
 key.style.top=50-49*Math.cos(tau*i/6)+'%'
 key.onclick=()=>window.dispatchEvent(new CustomEvent('simulate-robot',{detail:id}))
 orbit.append(key)
 return {key,yaw:0,pitch:0}
})
let zoomLevel=1,detailZoom=1,pinch=0,start=null,blocked=false,wheel=0,lastWheel=0
function closePanel(){
 if(archive.open)archive.close()
}
function openPanel(id){
 play(false)
 archive.classList.toggle('papers-only',id==='publications-title')
 const item=document.getElementById(id)
 if(!item)return
 const section=[...archive.children].find(el=>el.contains(item))
 if(!section)return
 for(const el of archive.children){
  if(el.matches('section,footer'))el.hidden=el!==section&&!(id==='awards'&&el.matches('.reel'))&&!(id==='about'&&el.matches('footer'))
 }
 if(item.matches('.journey-entry'))item.open=true
 if(section.id==='work'&&$('#selected-work-content').hidden)$('.selected-work-toggle').click()
 if(!archive.open)archive.showModal()
 archive.scrollTop=0
 if(item!==section)requestAnimationFrame(()=>archive.scrollTop+=item.getBoundingClientRect().top-archive.getBoundingClientRect().top-58)
}
$('#dismiss').onclick=closePanel
archive.addEventListener('close',()=>archive.querySelectorAll('video').forEach(v=>v.pause()))
archive.onclick=e=>{if(e.target===archive)closePanel()}
function routeTo(id){
 closePanel()
 if(['ring','top','main',''].includes(id)){overview(3);return}
 if(id==='journey'){overview(2);return}
 if(['about','awards','robots','publications-title'].includes(id)){openPanel(id);return}
 const i=stops.findIndex(s=>s[4]===id||id==='morphspine'&&s[4]==='next-chapter')
 if(i>=0){play(false);go(i)}
 else openPanel(id)
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a||host.contains(a))return
 e.preventDefault()
 const id=a.hash.slice(1)
 if(archive.contains(a)&&!['top','ring','journey','sectors'].includes(id))openPanel(id)
 else routeTo(id)
})
addEventListener('hashchange',()=>routeTo(location.hash.slice(1)))
addEventListener('ride-ring',()=>{closePanel();go(index+1)})
function play(value){
 auto=value;nextAt=performance.now()+6000
 $('#autoplay').textContent=auto?bi('Ⅱ Pause','Ⅱ 暫停'):bi('▶ Play','▶ 播放')
 $('#autoplay').setAttribute('aria-pressed',auto)
}
function overview(nextLevel=2){
 level=nextLevel
 play(false)
 if(trip){index=trip.to;angle=index*step;trip=null}
 map=true;host.classList.add('overview');paint()
}
function go(target){
 level=2
 const wasMap=map
 map=false;host.classList.remove('overview')
 if(trip){index=trip.to;trip=null}
 let d=mod(target-index);if(d>N/2)d-=N
 if(!d||reduced.matches||!world||Math.abs(d)>1||wasMap){
  index+=d;angle=index*step;arrival=performance.now();paint();return
 }
 trip={from:index,to:index+d,start:performance.now(),duration:5650}
 paint()
 $('#travel').textContent=nav.children[mod(index)].textContent+' → '+nav.children[mod(index+d)].textContent
 $('#pilot-name').textContent=names[order[mod(index)]]+' → '+names[order[mod(index+d)]]
}
function advance(direction){
 if(trip||archive.open||$('#lab').open)return
 play(false)
 if(map){level=2;go(index);return}
 go(index+direction)
}
function changeZoom(direction){
 play(false)
 if(!map){
  if(direction>0){detailZoom=1;overview(2)}
  else detailZoom=Math.max(.68,detailZoom*.82)
  return
 }
 overview(Math.max(0,Math.min(3,level+direction)))
}
$('#zoom-in').onclick=()=>changeZoom(-1)
$('#zoom-out').onclick=()=>changeZoom(1)
$('#map-mode').onclick=()=>overview(2)
$('#autoplay').onclick=()=>{play(!auto);if(auto&&!trip)go(map?index:index+1)}
$('#back-stop').onclick=()=>advance(-1)
$('#forward-stop').onclick=()=>advance(1)
addEventListener('keydown',e=>{
 if(archive.open||$('#lab').open||e.target.closest('select,input')||e.ctrlKey||e.altKey)return
 if(['ArrowRight','ArrowLeft'].includes(e.key)){
  e.preventDefault();if(!e.repeat)advance(e.key==='ArrowLeft'?-1:1)
 }
 if(e.key==='Escape'&&!e.target.closest('#navigation,.menu-toggle'))overview(map?3:2)
 if(['ArrowUp','PageUp','+','='].includes(e.key))changeZoom(-1)
 if(['ArrowDown','PageDown','-'].includes(e.key))changeZoom(1)
})
host.addEventListener('wheel',e=>{
 e.preventDefault()
 const horizontal=!e.ctrlKey&&(e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))
 if(horizontal&&e.target.closest('#portrait'))return
 const now=performance.now()
 if(now-lastWheel>170){wheel=0;blocked=false}
 lastWheel=now
 wheel+=(horizontal?(e.deltaX||e.deltaY):e.deltaY)*(e.deltaMode?32:1)
 if(!blocked&&Math.abs(wheel)>22){
  blocked=true
  if(horizontal)advance(Math.sign(wheel))
  else changeZoom(Math.sign(wheel))
 }
},{passive:false})
const gap=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY)
let suppressClick=false
host.addEventListener('pointerdown',e=>{
 suppressClick=false
 start=e.isPrimary&&!e.target.closest('#portrait')?e:null
})
host.addEventListener('touchstart',e=>{
 pinch=e.touches.length===2?gap(e):0
 if(pinch)start=null
},{passive:true})
host.addEventListener('touchmove',e=>{
 if(pinch&&e.touches.length===2){
  const d=gap(e)
  if(Math.abs(d-pinch)>45){changeZoom(d>pinch?-1:1);pinch=d}
 }
},{passive:true})
host.addEventListener('pointercancel',()=>start=null)
host.addEventListener('pointerup',e=>{
 if(!start)return
 const dx=start.clientX-e.clientX,dy=start.clientY-e.clientY
 start=null
 if(Math.max(Math.abs(dx),Math.abs(dy))<38)return
 suppressClick=true
 if(Math.abs(dx)>Math.abs(dy))advance(Math.sign(dx))
 else changeZoom(Math.sign(dy))
})
host.addEventListener('click',e=>{
 if(suppressClick&&e.detail){e.preventDefault();e.stopImmediatePropagation()}
 suppressClick=false
},true)
new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
paint()
const polar=(a,r=R,h=0)=>new T.Vector3(Math.sin(a)*r,h,Math.cos(a)*r)
const ease=t=>t*t*(3-2*t),clamp=t=>Math.max(0,Math.min(t,1))
function build(){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
 screen.append(renderer.domElement)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(41,1,.08,1250)
 scene.fog=new T.FogExp2(0x5488b9,.018)
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 const light=new T.DirectionalLight(0xffe6bf,3.1)
 light.castShadow=true
 light.shadow.mapSize.set(1024,1024)
 Object.assign(light.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:95})
 light.shadow.normalBias=.025
 scene.add(light.target)
 scene.add(light,new T.HemisphereLight(0xd6ecff,0x8c9dcc,1.9))
 const sky=new T.Mesh(new T.SphereGeometry(1000,48,28),new T.ShaderMaterial({side:T.BackSide,
 vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec3 dir;void main(){float h=normalize(dir).y;vec3 c=mix(vec3(.99,.65,.48),vec3(.24,.50,.84),smoothstep(-.13,.10,h)); c=mix(c,vec3(.018,.045,.17),smoothstep(.02,.55,h));gl_FragColor=vec4(c,1.);}' }))
 scene.add(sky)
 const mat=(color,metalness=.1)=>new T.MeshStandardMaterial({color,metalness,roughness:.48,flatShading:false})
 const glow=color=>new T.MeshBasicMaterial({color})
 const steel=mat(0x8eaac2,.47),blue=mat(0x136dd8,.27),ink=mat(0x112643),gold=mat(0xff8525),white=mat(0xe2edf9),cyan=glow(0x78faff),amber=glow(0xffc140)
 const box=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,24),cone=new T.ConeGeometry(1,1,7),sphere=new T.SphereGeometry(1,18,14)
 const batches=new Map()
 function put(geo,m,p,x,y,z,ry=0,rx=0){
  const obj=new T.Object3D()
  obj.position.copy(p);obj.rotation.set(rx,ry,0,'YXZ');obj.scale.set(x,y,z);obj.updateMatrix()
  if(!batches.has(geo))batches.set(geo,new Map())
  const group=batches.get(geo)
  if(!group.has(m))group.set(m,[])
  group.get(m).push(obj.matrix)
 }
 function mesh(g,m,parent=scene){let o=new T.Mesh(g,m);parent.add(o);return o}
 function loop(r,y,w,m){
  const o=mesh(new T.TorusGeometry(r,w,12,192),m);o.rotation.x=Math.PI/2;o.position.y=y;return o
 }
 let seed=31
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 const rock=mat(0x405772),fir=mat(0x153b34),pine=mat(0x28624a)
 // Layered ridges share a continuous surface with the forest floor.
 const terrain=new T.PlaneGeometry(720,720,360,360)
 terrain.rotateX(-Math.PI/2)
 const points=terrain.attributes.position,colors=[]
 function height(x,z){
  const r=Math.hypot(x,z)
  const n=Math.sin(x*.066+Math.sin(z*.13))*Math.cos(z*.096)+.44*Math.sin(z*.29+x*.155)+.21*Math.cos(x*.55-z*.45)
  const edge=ease(clamp((r-57)/64))
  return -4-3*(1-ease(clamp((r-24)/5)))+Math.min(1,Math.abs(r-R)/13)*n*1.7+edge*(29+n*17+Math.sin(x*.93+z)*1.5)
 }
 for(let i=0;i<points.count;i++){
  const x=points.getX(i),z=points.getZ(i),y=height(x,z)
  points.setY(i,y)
  const c=new T.Color(0x406348).lerp(new T.Color(0x718196),clamp(y/19)).lerp(new T.Color(0xf3f8ff),clamp((y-26+rand()*4)/8))
  c.multiplyScalar(.65+rand()*.42);colors.push(c.r,c.g,c.b)
 }
 terrain.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 terrain.computeVertexNormals()
 mesh(terrain,new T.MeshStandardMaterial({vertexColors:true,roughness:1})).receiveShadow=true
 const water=mesh(new T.CircleGeometry(29,96),mat(0x227997,.32))
 water.position.y=-3.55;water.rotation.x=-Math.PI/2
 for(let i=0;i<4300;i++){
  const a=rand()*tau,r=rand()<.25?29+rand()*13:54+rand()*51,h=.9+rand()*3.7
  const p=polar(a,r),y=height(p.x,p.z)
  if(Math.abs(Math.sin(a*6))<.18&&r<R)continue
  put(cyl,rock,polar(a,r,y+h*.25),.06,h*.6,.06)
  for(let j=0;j<5;j++){
   const width=h*(.25-j*.031)*(.8+rand()*.32)
   put(cone,j>2?pine:fir,polar(a,r,y+h*(.34+j*.136)),width,h*.45,width,a+j)
  }
 }
 // Radial access tunnels, service roads and inspection lights.
 for(let i=0;i<N;i++){
  const a=i*step
  put(box,rock,polar(a,38,-2.6),2,.55,20,a)
  put(box,steel,polar(a,38,-2.26),.065,.05,20,a)
  for(let j=0;j<6;j++){
   const q=a+.046+j*.083
   put(box,steel,polar(q,R-1.78,.57),.065,1.15,.065,q)
   put(box,amber,polar(q,R-1.78,1.18),.115,.12,.115,q)
  }
 }
 loop(R-1.78,1.04,.034,steel)
 loop(R-1.78,.54,.024,steel)
 // Segmented blue dipoles with steel couplings and two beam lines.
 const deck=mesh(new T.RingGeometry(R-1.9,R+1.9,240),ink)
 deck.receiveShadow=true;deck.rotation.x=-Math.PI/2
 for(const side of [-1,1]){
  loop(R+side*1.86,-.16,.18,steel);loop(R+side*1.73,.01,.035,cyan)
  loop(R+side*1.29,.012,.028,gold)
  loop(R+side*.28,-1.48,.15,amber)
 }
 for(let i=0;i<240;i++){
  const a=tau*i/240
  for(const s of [-1,1]){
   const r=R+s*.99
   put(cyl,blue,polar(a,r,-.9),.78,r*tau/240-.06,.78,a+Math.PI/2,Math.PI/2)
   put(cyl,i%3?steel:gold,polar(a+tau/480,r,-.9),.81,.105,.81,a+tau/480+Math.PI/2,Math.PI/2)
  }
  put(box,steel,polar(a,R-1.5,.015),.32,.02,.075,a)
  put(box,steel,polar(a,R+1.5,.015),.32,.02,.075,a)
  if(i%4===0){
   put(box,steel,polar(a,R,-3),.68,2.7,2.9,a)
   put(box,ink,polar(a,R,-1.75),.9,.32,3.8,a)
  }
 }
 // Detector endcaps sit across the track at the entrance to each chapter.
 const hoop=new T.TorusGeometry(2.62,.29,8,12)
 for(let i=0;i<N;i++){
  const a=i*step,b=a-.157
  for(let j=-2;j<=2;j++){
   const q=b+j*.011
   put(hoop,j===0?gold:Math.abs(j)===1?steel:blue,polar(q,R,1.01),1,1,1,q+Math.PI/2)
  }
  put(hoop,cyan,polar(b+.031,R,1.01),.88,.88,.88,b+.085+Math.PI/2)
  put(cyl,steel,polar(a,R,-.26),2.6,.5,2.6)
  put(cyl,ink,polar(a,R,.001),2.52,.03,2.52)
  const pad=mesh(new T.TorusGeometry(2.33,.043,8,64),cyan)
  pad.rotation.x=Math.PI/2;pad.position.copy(polar(a,R,.038))
  for(let j=0;j<7;j++){
   const q=a+j*.019,r=R-4-rand()*2,h=3+rand()*4
   put(box,j%2?white:steel,polar(q,r,-4+h/2),1,h,1,q)
   put(box,blue,polar(q,r,-4.3+h),1.05,.32,1.05,q)
   put(box,amber,polar(q,r,-4.7+h),1.05,.08,1.05,q)
  }
  const image=new T.TextureLoader().load('assets/'+memories[i],tex=>{
   const ratio=tex.image.width/tex.image.height
   tex.repeat.set(Math.min(1,1.4/ratio),Math.min(1,ratio/1.4))
   tex.offset.set((1-tex.repeat.x)/2,(1-tex.repeat.y)/2)
  })
  image.colorSpace=T.SRGBColorSpace
  const panel=mesh(new T.PlaneGeometry(4.2,3),new T.MeshBasicMaterial({map:image,transparent:true}))
  const pa=a-.29
  panel.position.copy(polar(pa,R-3.7,2.24))
  panel.rotation.y=pa
  put(box,ink,polar(pa,R-3.8,2.24),4.42,3.22,.13,pa)
  put(box,cyan,polar(pa,R-3.7,.66),4.4,.065,.08,pa)
  put(box,steel,polar(pa,R-3.8,-1.55),.26,4.6,.26,pa)
  const sign=document.createElement('canvas');sign.width=768;sign.height=144
  const ctx=sign.getContext('2d')
  ctx.fillStyle='#081933';ctx.fillRect(0,0,768,144)
  ctx.fillStyle='#75faff';ctx.fillRect(0,0,12,144)
  ctx.font='bold 68px Arial';ctx.fillText(fmt(i+1),36,96)
  ctx.fillStyle='white';ctx.fillText(stops[i][0].toUpperCase(),170,96,565)
  const tex=new T.CanvasTexture(sign);tex.colorSpace=T.SRGBColorSpace
  const board=mesh(new T.PlaneGeometry(3.45,.65),new T.MeshBasicMaterial({map:tex}))
  board.position.copy(polar(a-.015,R-2.5,3.25));board.rotation.y=a
  for(const s of [-1,1])put(box,steel,polar(a-.015+s*.034,R-2.55,1.41),.09,3,.09,a)
 }
 for(const [g,group] of batches)for(const [m,matrices] of group){
  const o=new T.InstancedMesh(g,m,matrices.length)
  if(g===cone||g===box)o.castShadow=true
  matrices.forEach((v,i)=>o.setMatrixAt(i,v));scene.add(o)
 }
 // Central cutaway of the collision detector, visible in the aerial view.
 for(let layer=0;layer<5;layer++){
  const r=6.7-layer*1.12
  loop(r,-2.4+layer*.12,.42,layer%2?gold:steel)
  loop(r,-1.9+layer*.12,.055,cyan)
  const wall=mesh(new T.CylinderGeometry(r,r,1.8,32,1,true),layer%2?blue:ink)
  wall.position.y=-3.18+layer*.12
 }
 const core=mesh(new T.IcosahedronGeometry(1.62,1),new T.MeshBasicMaterial({wireframe:true,color:0x98ffff}))
 core.position.y=-.6
 const loader=new GLTFLoader(),actors=[]
 for(let i=0;i<N;i++){
  const group=new T.Group();scene.add(group)
  const shadow=mesh(new T.CircleGeometry(.84,28),new T.MeshBasicMaterial({color:0x020716,transparent:true,opacity:.68}),group)
  shadow.rotation.x=-Math.PI/2;shadow.position.y=.018;shadow.scale.y=.57
  actors.push({group,walk:()=>{}})
 }
 function rig(raw,id,actor){
  const robot=raw.clone(),body=new T.Group()
  body.add(robot)
  if(id==='microduck')robot.rotation.y=Math.PI/2
  else robot.rotation.x=-Math.PI/2
  robot.traverse(o=>{if(o.isMesh)o.castShadow=true})
  const joint=n=>robot.getObjectByName(n)
  if(id==='go2'){
   joint('base').position.set(0,0,337)
   for(const leg of ['FL','FR','RL','RR']){
    joint(leg+'_thigh').rotation.y=.74;joint(leg+'_calf').rotation.y=-1.48
   }
  }
  const bounds=new T.Box3().setFromObject(body,true),size=bounds.getSize(new T.Vector3())
  const scale=Math.min(2.25/size.y,3.45/size.x)
  robot.position.copy(bounds.getCenter(new T.Vector3())).multiplyScalar(-1)
  robot.position.y=-bounds.min.y
  body.scale.setScalar(scale);actor.group.add(body)
  const joints=[]
  function swing(name,axis,amp,phase,knee=false){
   const j=joint(name)
   if(j)joints.push({j,axis,amp,phase,knee,rest:j.rotation[axis]})
  }
  if(id==='openduck'){
   for(let i=0;i<2;i++){
    swing((i?'right':'left')+'_roll_to_pitch_assembly','z',.43,i*Math.PI)
    swing('knee_and_ankle_assembly'+(i?'_3':''),'z',-.55,i*Math.PI,true)
    swing('foot_assembly'+(i?'_2':''),'z',-.22,i*Math.PI)
   }
  }else{
   const legs=id==='go2'?['FL','FR','RL','RR']:['leg_front_l','leg_front_r','leg_back_l','leg_back_r']
   legs.forEach((leg,j)=>{
    const shift=j===0||j===3?0:Math.PI
    swing(leg+(id==='go2'?'_thigh':'_2'),'y',.47,shift)
    swing(leg+(id==='go2'?'_calf':'_3'),'y',-.59,shift,true)
   })
  }
  const wheels=id==='aloha'?['wheel1','wheel2','wheel3'].map(name=>{
   const wheel=joint(name),axis=wheel.position.clone()
   axis.z=0
   return {wheel,axis:axis.normalize()}
  }):[]
  // Micro Duck's exported legs share a mesh. Rotate each side around its hip.
  const gait={value:0},swingPhase={value:0}
  if(id==='microduck')robot.traverse(node=>{
   if(!node.name.startsWith('body_'))return
   node.material=node.material.clone()
   node.material.onBeforeCompile=shader=>{
    shader.uniforms.gait=gait;shader.uniforms.swingPhase=swingPhase
    shader.vertexShader='uniform float gait, swingPhase;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
     vec3 transformed=position;
     float weight=(1.-smoothstep(93.,126.,position.y))*smoothstep(12.,35.,abs(position.x));
     float phase=swingPhase+step(0.,position.x)*3.141593;
     float arc=weight*gait*.39*cos(phase);
     transformed.yz=mat2(cos(arc),sin(arc),-sin(arc),cos(arc))*(position.yz-vec2(112.,0.))+vec2(112.,0.);
     transformed.y+=weight*gait*15.*max(0.,sin(phase));
    `)
   }
  })
  const neck=joint('neck_yaw_assembly')
  actor.walk=(time,stride,phase)=>{
   for(const {j,axis,amp,phase:p,knee,rest} of joints)
    j.rotation[axis]=rest+stride*amp*(knee?Math.max(0,Math.sin(phase+p)):Math.cos(phase+p))
   gait.value=stride;swingPhase.value=phase
   if(id==='so101'||id==='aloha'){
    body.position.y=.02
    for(const {wheel,axis} of wheels)wheel.quaternion.setFromAxisAngle(axis,phase*axis.y/(3.1*42.2*scale))
    return
   }
   if(id==='microduck')joint('Gaze').rotation.y=.36*Math.sin(time)-.65*(1-stride)
   body.position.y=.028+stride*.115*Math.abs(Math.sin(phase))+.012*Math.sin(time*2)
   body.rotation.z=.025*Math.sin(time*1.8)+.045*stride*Math.sin(phase)
   if(neck)neck.rotation.z=.24*Math.sin(time*1.5)
  }
 }
 // Draw the six close-ups in the same WebGL context as the terrain.
 const gallery=new T.Scene(),front=new T.OrthographicCamera(-1,1,1,-1,.1,3000)
 front.position.z=1500
 const keyLight=new T.DirectionalLight(0xfff4e7,2.4),rim=new T.DirectionalLight(0x99dfff,2)
 keyLight.position.set(4,7,5);rim.position.set(-4,3,-4)
 gallery.add(keyLight,rim,new T.HemisphereLight(0xffffff,0xc3d8ff,1.8))
 function closeUp(raw,id,k){
  const model=raw.clone(),entry=portraits[k],pivot=new T.Group()
  if(id==='go2')entry.pose=bindGo2(model)
  else if(id==='microduck')entry.pose=(y,p)=>model.getObjectByName('Gaze').rotation.set(p,y,0,'YXZ')
  else entry.pose=bindFleet(model,id).pose
  entry.pose(0,0)
  const bounds=new T.Box3().setFromObject(model,true)
  model.position.sub(bounds.getCenter(new T.Vector3()))
  entry.fit=id==='so101'?.68:.82
  entry.span=Math.max(...bounds.getSize(new T.Vector3()).toArray().slice(0,2))
  entry.disc=mesh(new T.CircleGeometry(.5,64),new T.MeshBasicMaterial({color:0xb9deef,transparent:true,opacity:.72,depthWrite:false}),gallery)
  entry.pivot=pivot;pivot.add(model);gallery.add(pivot)
 }
 function renderGallery(dt){
  const w=host.clientWidth,h=host.clientHeight
  front.left=-w/2;front.right=w/2;front.top=h/2;front.bottom=-h/2;front.updateProjectionMatrix()
  for(const entry of portraits){
   if(!entry.pivot)continue
   const rect=entry.key.getBoundingClientRect(),x=rect.left+rect.width/2,y=rect.top+rect.height/2
   const gain=1-Math.exp(-dt*12),unit=Math.max(rect.height,76)
   entry.yaw+=(Math.atan((pointer.x-x)/unit)*.76-entry.yaw)*gain
   entry.pitch+=(T.MathUtils.clamp(Math.atan((pointer.y-y)/unit)*.46,-.22,.29)-entry.pitch)*gain
   entry.pose(entry.yaw,entry.pitch)
   entry.pivot.position.set(x-w/2,h/2-y,0)
   entry.disc.position.set(x-w/2,h/2-y,-300)
   entry.disc.scale.setScalar(rect.width)
   entry.pivot.scale.setScalar(rect.width*entry.fit/entry.span)
  }
  renderer.autoClear=false;renderer.clearDepth();renderer.render(gallery,front);renderer.autoClear=true
 }
 bots.forEach((id,k)=>loader.load('robots/images/'+id+'-hero.glb',g=>{
  closeUp(g.scene,id,k)
  actors.forEach((actor,i)=>{if(order[i]===k)rig(g.scene,id,actor)})
 }))
 const ball=mesh(sphere,glow(0xfff6a3));ball.scale.setScalar(.145)
 const halo=mesh(sphere,new T.MeshBasicMaterial({color:0xff9b1a,transparent:true,opacity:.23}));halo.scale.setScalar(.29)
 const lamp=new T.PointLight(0xffb037,6,3);scene.add(lamp)
 const energy=Array.from({length:25},(_,i)=>{
  const o=mesh(sphere,cyan);o.scale.setScalar(.075*(1-i/27));return o
 })
 let narrow=false
 new ResizeObserver(()=>{
  const w=host.clientWidth,h=host.clientHeight

  narrow=w<760;camera.aspect=w/h;camera.updateProjectionMatrix()
  renderer.setPixelRatio(Math.min(1.55,devicePixelRatio));renderer.setSize(w,h,false)
 }).observe(host)
 let last=0
 function draw(ms){
  if(archive.open||$('#lab').open||document.hidden||ms-last<(map&&zoom>.99?33:24))return
  if(!ms)return
  const dt=Math.min(.1,(ms-last)/1000);last=ms
  const time=reduced.matches?0:ms/1000
  if(auto&&!trip&&ms>=nextAt)go(index+1)
  const t=trip?clamp((ms-trip.start)/trip.duration):0
  if(t===1){arrival=ms;index=trip.to;trip=null;angle=index*step;paint()}

  const from=mod(index),to=trip?mod(trip.to):from,dir=trip?Math.sign(trip.to-index):1
  const move=trip?ease(clamp(t/.76)):0,hand=trip?ease(clamp((t-.75)/.25)):0
  const end=trip?trip.to*step:angle
  const distance=trip?end-index*step-dir*.078:0
  const runner=index*step+distance*move
  angle=runner+dir*.078*hand
  const stride=trip?Math.sin(Math.PI*Math.pow(move,.85))**.45:0
  const lift=Math.sin(Math.PI*move)
  zoom=reduced.matches?Number(map):zoom+(Number(map)-zoom)*(1-Math.exp(-dt*3.3))
  zoomLevel+= (detailZoom-zoomLevel)*(1-Math.exp(-dt*6))
  const exchange=ease(clamp((t-.63)/.13))*(1-hand)
  const look=polar(angle,R,narrow?1.12:1.34)
  const tangent=polar(angle+Math.PI/2,1)
  const cameraPos=polar(angle,R+(narrow?13.4:11.4)*zoomLevel+lift*2+exchange*(narrow?9:2.5),1.4+2.65*zoomLevel+lift*2)
  cameraPos.addScaledVector(tangent,2.9-dir*lift*8)
  look.addScaledVector(tangent,dir*1.9*exchange-(narrow?0:Math.min(2.85,1.7*camera.aspect)*(1-lift)*(1-exchange)))
  const targetScale=sizes[level]
  scale=reduced.matches?targetScale:scale+(targetScale-scale)*(1-Math.exp(-dt*6))
  const diameter=Math.min(host.clientHeight*.72,host.clientWidth*.82,Math.max(180,host.clientHeight-226))*scale
  host.style.setProperty('--diameter',diameter+'px')
  const top=new T.Vector3(0,host.clientHeight*R/(.693*diameter*Math.tan(41*Math.PI/360)),0.1)
  camera.position.copy(cameraPos).lerp(top,zoom)
  camera.lookAt(look.lerp(new T.Vector3(),zoom))
  camera.setViewOffset(host.clientWidth,host.clientHeight,0,-host.clientHeight*(narrow?.16* (1-lift):0)*(1-zoom),host.clientWidth,host.clientHeight)
  camera.updateMatrixWorld()
  core.rotation.y=time*.35;sky.position.copy(camera.position)
  scene.fog.density=.013-.012*zoom
  light.target.position.copy(look)
  light.position.copy(look).add(new T.Vector3(24,32,16))
  actors.forEach(({group,walk},j)=>{
   const active=j===from,a=active?runner:j*step
   group.position.copy(polar(a,R,.02))
   const passing=trip&&!active&&j!==to?ease(clamp((1-Math.cos(a-angle))/.004)):1
   const shrink=active&&trip?1-ease(clamp((hand-.65)/.35)):1
   group.scale.setScalar(Math.max(.001,shrink*passing))
   const facing=dir===1?0:-Math.PI
   group.rotation.y=a+(active?-.74+(facing+.74)*ease(clamp(t*7)):trip&&j===to?(dir===1?-Math.PI:0)*(1-hand)-.74*hand:-.74)
   group.visible=zoom>.1||Math.cos(a-angle)>.85
   walk(time+j,active?stride:0,move*Math.abs(distance)*R*3.1)

  })
  ball.position.copy(polar(angle,R+.22,2.68+.115*Math.sin(time*3)+Math.sin(hand*Math.PI)*1.25))
  halo.position.copy(ball.position);lamp.position.copy(ball.position)
  energy.forEach((o,j)=>o.position.copy(polar(time*.75-j*.02,R+1.73,.11)))
  if(trip){
   chapter.inert=true;chapter.style.opacity=String(1-ease(clamp(t*5)))
   nav.style.setProperty('--percent',((from+.5+(to-from)*move)/N*100)+'%')
  }else {chapter.inert=zoom>.25;chapter.style.opacity=String((1-zoom)*ease(clamp((ms-arrival)/460)))}
  renderer.render(scene,camera)
  if(map&&level>0&&zoom>.94)renderGallery(dt)
 }
 renderer.setAnimationLoop(draw)
 return scene
}
try{world=build()}catch(error){console.error(error);host.classList.add('fallback');go(0)}
if(location.hash)routeTo(location.hash.slice(1))

