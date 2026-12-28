const $=s=>document.querySelector(s)
const html=document.documentElement,system=matchMedia('(prefers-color-scheme:dark)')
const theme=$('#appearance'),lang=$('#language')
theme.value=localStorage.getItem('appearance')||'auto'
function apply(){
 const dark=theme.value==='auto'?system.matches:theme.value==='dark'
 html.dataset.theme=dark?'dark':'light'
 $('meta[name=theme-color]').content=dark?'#070b12':'#f2f6fa'
}
theme.onchange=()=>{localStorage.setItem('appearance',theme.value);apply()}
system.addEventListener('change',apply)
apply()
// Starry background + flying counter-rotating particles & LHC collision burst on #intro loading screen
const introEl=$('#intro'),introCanvas=$('#intro-canvas')
let introRaf=0
if(introEl&&introCanvas&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const ctx=introCanvas.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1)
 const w=innerWidth,h=innerHeight
 introCanvas.width=w*dpr;introCanvas.height=h*dpr;ctx.scale(dpr,dpr)
 const cx=w/2,cy=h/2
 const starColors=['#ffffff','#b8dcff','#ffe6b3','#d8baff']
 const stars=Array.from({length:200},()=>({
  x:Math.random()*w,y:Math.random()*h,r:.5+Math.random()*1.6,
  a:.25+Math.random()*.75,tw:1.5+Math.random()*3.5,ph:Math.random()*6.28,
  c:starColors[Math.floor(Math.random()*starColors.length)]
 }))
 const sparks=[],waves=[]
 function burst(){
  waves.push({r:8,alpha:1})
  const cols=['#78faff','#ffd269','#ff7be5','#ffffff','#6ea8ff']
  for(let i=0;i<54;i++){
   const ang=Math.random()*Math.PI*2,spd=2.8+Math.random()*8.5
   const curve=(Math.random()-.5)*.055
   sparks.push({x:cx,y:cy,vx:Math.cos(ang)*spd,vy:Math.sin(ang)*spd,curve,life:1,decay:.016+Math.random()*.02,c:cols[i%cols.length],w:1.1+Math.random()*1.8,pts:[[cx,cy]]})
  }
 }
 let collided1=false,collided2=false
 const t0=performance.now()
 function frame(now){
  if(!introEl.isConnected)return
  const t=(now-t0)/1000
  ctx.clearRect(0,0,w,h)
  // Twinkling deep-space stars
  for(const s of stars){
   ctx.globalAlpha=s.a*(.55+.45*Math.sin(t*s.tw+s.ph))
   ctx.fillStyle=s.c;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,6.283);ctx.fill()
  }
  ctx.globalAlpha=1
  // Two counter-flying particle beams accelerating toward center for two collisions (0.65s & 1.45s)
  for(const [hitT,offY] of [[.65,0],[1.45,0]]){
   const dt=hitT-t
   if(dt>0&&dt<.65){
    const prog=1-dt/.65,easeP=prog*prog
    const span=Math.max(w,h)*.55
    const xL=cx-span*(1-easeP),xR=cx+span*(1-easeP)
    // Left cyan proton beam
    const gL=ctx.createLinearGradient(xL-95,cy+offY,xL,cy+offY)
    gL.addColorStop(0,'rgba(120,250,255,0)');gL.addColorStop(1,'rgba(210,255,255,0.95)')
    ctx.strokeStyle=gL;ctx.lineWidth=3.2;ctx.beginPath();ctx.moveTo(xL-95,cy+offY);ctx.lineTo(xL,cy+offY);ctx.stroke()
    ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(xL,cy+offY,4,0,6.283);ctx.fill()
    // Right gold proton beam
    const gR=ctx.createLinearGradient(xR+95,cy+offY,xR,cy+offY)
    gR.addColorStop(0,'rgba(255,204,92,0)');gR.addColorStop(1,'rgba(255,244,205,0.95)')
    ctx.strokeStyle=gR;ctx.lineWidth=3.2;ctx.beginPath();ctx.moveTo(xR+95,cy+offY);ctx.lineTo(xR,cy+offY);ctx.stroke()
    ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(xR,cy+offY,4,0,6.283);ctx.fill()
   }
  }
  if(!collided1&&t>=.65){collided1=true;burst()}
  if(!collided2&&t>=1.45){collided2=true;burst()}
  // Expanding collision shockwaves
  for(let i=waves.length-1;i>=0;i--){
   const wv=waves[i];wv.r+=7.5;wv.alpha-=.028
   if(wv.alpha<=0){waves.splice(i,1);continue}
   ctx.strokeStyle=`rgba(165,246,255,${wv.alpha*.7})`;ctx.lineWidth=2.4
   ctx.beginPath();ctx.arc(cx,cy,wv.r,0,6.283);ctx.stroke()
   const flash=ctx.createRadialGradient(cx,cy,0,cx,cy,wv.r*.65)
   flash.addColorStop(0,`rgba(255,250,225,${wv.alpha*.55})`);flash.addColorStop(1,'rgba(120,240,255,0)')
   ctx.fillStyle=flash;ctx.beginPath();ctx.arc(cx,cy,wv.r*.65,0,6.283);ctx.fill()
  }
  // Curved magnetic-field particle collision tracks (like a CERN detector event display)
  for(let i=sparks.length-1;i>=0;i--){
   const sp=sparks[i]
   const cosC=Math.cos(sp.curve),sinC=Math.sin(sp.curve)
   const nvx=sp.vx*cosC-sp.vy*sinC,nvy=sp.vx*sinC+sp.vy*cosC
   sp.vx=nvx*.985;sp.vy=nvy*.985;sp.x+=sp.vx;sp.y+=sp.vy;sp.life-=sp.decay
   sp.pts.push([sp.x,sp.y]);if(sp.pts.length>12)sp.pts.shift()
   if(sp.life<=0){sparks.splice(i,1);continue}
   ctx.strokeStyle=sp.c;ctx.globalAlpha=sp.life;ctx.lineWidth=sp.w
   ctx.beginPath();sp.pts.forEach(([px,py],k)=>k?ctx.lineTo(px,py):ctx.moveTo(px,py));ctx.stroke()
  }
  ctx.globalAlpha=1
  introRaf=requestAnimationFrame(frame)
 }
 introRaf=requestAnimationFrame(frame)
}
setTimeout(()=>{cancelAnimationFrame(introRaf);introEl?.remove()},2650)
// Astrophysics + Frequent Particle Collisions + Shooting Stars + Active Walking Robots background for Explore page (#archive)
const archEl=$('#archive'),archCanvas=$('#archive-bg')
if(archEl&&archCanvas&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const ctx=archCanvas.getContext('2d')
 const robotNames=['unitree-go2-pro.webp','microduck-replica.webp','aloha-mini.webp','pupper-v3.webp','open-duck-mini.webp']
 const robotImgs=robotNames.map(()=>new Image())
 let robotImgsLoaded=false
 function loadRobotImgs(){if(robotImgsLoaded)return;robotImgsLoaded=true;robotNames.forEach((n,idx)=>{robotImgs[idx].src='robots/images/'+n})}
 let w=1000,h=700,dpr=1
 function resizeArch(){
  w=innerWidth;h=innerHeight;dpr=Math.min(1.5,devicePixelRatio||1)
  archCanvas.width=w*dpr;archCanvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)
 }
 const starCols=['#ffffff','#a8dcff','#ffe5a8','#d8baff']
 const stars=Array.from({length:170},()=>({x:Math.random(),y:Math.random(),r:.6+Math.random()*1.8,a:.3+Math.random()*.65,tw:1.2+Math.random()*3.2,ph:Math.random()*6.28,c:starCols[Math.floor(Math.random()*starCols.length)]}))
 const sparks=[],waves=[],meteors=[],walkers=[]
 let nextHit=0.5,hitX=.62,hitY=.36,beamActive=false,beamStart=0
 let nextMeteor=0.4,nextWalker=0.3,wasOpen=false
 function spawnMeteor(){
  const fromRight=Math.random()<.65
  const sx=fromRight?w*(.35+Math.random()*.7):w*(Math.random()*.55)
  const sy=h*(Math.random()*.42)
  const spd=9+Math.random()*7
  const ang=fromRight?(2.35+Math.random()*.35):(.42+Math.random()*.35)
  meteors.push({x:sx,y:sy,vx:Math.cos(ang)*spd,vy:Math.sin(ang)*spd,life:1,len:85+Math.random()*85,c:Math.random()<.5?'#b8f4ff':'#ffe8b0'})
 }
 function spawnWalker(startInside=false){
  if(walkers.length>=4)return
  const dir=Math.random()<.5?1:-1
  const img=robotImgs[Math.floor(Math.random()*robotImgs.length)]
  const size=92+Math.random()*36
  const startX=startInside?w*(.25+Math.random()*.55):(dir>0?-size:w+size)
  walkers.push({img,dir,size,x:startX,y:h*(.16+Math.random()*.72),spd:.95+Math.random()*.65,ph:Math.random()*6.28})
 }
 function burst(bx,by){
  waves.push({x:bx,y:by,r:8,alpha:.85})
  const cols=['#78faff','#ffd269','#ff88d4','#9cb8ff','#ffffff']
  for(let i=0;i<38;i++){
   const ang=Math.random()*Math.PI*2,spd=2.1+Math.random()*6.2,curve=(Math.random()-.5)*.052
   sparks.push({x:bx,y:by,vx:Math.cos(ang)*spd,vy:Math.sin(ang)*spd,curve,life:1,decay:.012+Math.random()*.015,c:cols[i%cols.length],w:1.2+Math.random()*1.5,pts:[[bx,by]]})
  }
 }
 let t0=performance.now(),last=0
 function loop(now){
  requestAnimationFrame(loop)
  if(!archEl.open||document.hidden){wasOpen=false;return}
  if(now-last<28)return
  last=now
  if(archCanvas.width<10)resizeArch()
  const t=(now-t0)/1000
  if(!wasOpen){
   wasOpen=true;resizeArch();loadRobotImgs()
   // Immediately populate the About Me section on open so it feels alive right away
   nextHit=t+.35;nextMeteor=t+.25;nextWalker=t+2.2
   if(walkers.length<2){spawnWalker(true);spawnWalker(false)}
   spawnMeteor()
  }
  const isDark=html.dataset.theme!=='light'
  ctx.clearRect(0,0,w,h)
  // Soft astrophysics nebula clouds (focused around About Me & upper canvas)
  const g1=ctx.createRadialGradient(w*.22,h*.22,0,w*.22,h*.22,w*.4)
  g1.addColorStop(0,isDark?'rgba(45,140,240,0.16)':'rgba(45,110,200,0.07)');g1.addColorStop(1,'rgba(0,0,0,0)')
  ctx.fillStyle=g1;ctx.fillRect(0,0,w,h)
  const g2=ctx.createRadialGradient(w*.78,h*.55,0,w*.78,h*.55,w*.38)
  g2.addColorStop(0,isDark?'rgba(145,85,235,0.14)':'rgba(120,80,190,0.06)');g2.addColorStop(1,'rgba(0,0,0,0)')
  ctx.fillStyle=g2;ctx.fillRect(0,0,w,h)
  // Twinkling stars
  for(const s of stars){
   ctx.globalAlpha=s.a*(.5+.5*Math.sin(t*s.tw+s.ph))
   ctx.fillStyle=isDark?s.c:'#36557a'
   ctx.beginPath();ctx.arc(s.x*w,s.y*h,s.r,0,6.283);ctx.fill()
  }
  ctx.globalAlpha=1
  // Shooting stars streaking across the sky
  if(t>=nextMeteor){spawnMeteor();nextMeteor=t+1.8+Math.random()*1.8}
  for(let i=meteors.length-1;i>=0;i--){
   const m=meteors[i];m.x+=m.vx;m.y+=m.vy;m.life-=.022
   if(m.life<=0||m.x<-160||m.x>w+160||m.y>h+160){meteors.splice(i,1);continue}
   const mag=Math.hypot(m.vx,m.vy)||1,tx=m.x-m.vx/mag*m.len,ty=m.y-m.vy/mag*m.len
   const gm=ctx.createLinearGradient(tx,ty,m.x,m.y)
   gm.addColorStop(0,'rgba(255,255,255,0)')
   gm.addColorStop(1,isDark?m.c:'#2b6cb0')
   ctx.globalAlpha=m.life*.96;ctx.strokeStyle=gm;ctx.lineWidth=2.8
   ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(m.x,m.y);ctx.stroke()
   ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(m.x,m.y,3.0,0,6.283);ctx.fill()
  }
  ctx.globalAlpha=1
  // Frequent high-energy CERN particle collisions
  if(t>=nextHit&&!beamActive){
   beamActive=true;beamStart=t;hitX=.42+Math.random()*.42;hitY=.18+Math.random()*.52
  }
  if(beamActive){
   const dt=t-beamStart,dur=.58
   const bx=hitX*w,by=hitY*h
   if(dt<dur){
    const p=dt/dur,ep=p*p,span=w*.58
    const xL=bx-span*(1-ep),xR=bx+span*(1-ep)
    const gL=ctx.createLinearGradient(xL-95,by,xL,by)
    gL.addColorStop(0,'rgba(110,245,255,0)');gL.addColorStop(1,isDark?'rgba(165,252,255,0.92)':'rgba(25,130,220,0.75)')
    ctx.strokeStyle=gL;ctx.lineWidth=2.8;ctx.beginPath();ctx.moveTo(xL-95,by);ctx.lineTo(xL,by);ctx.stroke()
    ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(xL,by,3.2,0,6.283);ctx.fill()
    const gR=ctx.createLinearGradient(xR+95,by,xR,by)
    gR.addColorStop(0,'rgba(255,210,115,0)');gR.addColorStop(1,isDark?'rgba(255,236,170,0.92)':'rgba(220,130,25,0.75)')
    ctx.strokeStyle=gR;ctx.lineWidth=2.8;ctx.beginPath();ctx.moveTo(xR+95,by);ctx.lineTo(xR,by);ctx.stroke()
    ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(xR,by,3.2,0,6.283);ctx.fill()
   }else{
    beamActive=false;burst(bx,by);nextHit=t+2.8+Math.random()*1.8
   }
  }
  for(let i=waves.length-1;i>=0;i--){
   const wv=waves[i];wv.r+=5.2;wv.alpha-=.022
   if(wv.alpha<=0){waves.splice(i,1);continue}
   ctx.strokeStyle=isDark?`rgba(130,244,255,${wv.alpha})`:`rgba(40,130,210,${wv.alpha})`
   ctx.lineWidth=2;ctx.beginPath();ctx.arc(wv.x,wv.y,wv.r,0,6.283);ctx.stroke()
   const fl=ctx.createRadialGradient(wv.x,wv.y,0,wv.x,wv.y,wv.r*.6)
   fl.addColorStop(0,`rgba(255,248,220,${wv.alpha*.45})`);fl.addColorStop(1,'rgba(110,240,255,0)')
   ctx.fillStyle=fl;ctx.beginPath();ctx.arc(wv.x,wv.y,wv.r*.6,0,6.283);ctx.fill()
  }
  for(let i=sparks.length-1;i>=0;i--){
   const sp=sparks[i],c=Math.cos(sp.curve),s=Math.sin(sp.curve)
   const vx=sp.vx*c-sp.vy*s,vy=sp.vx*s+sp.vy*c
   sp.vx=vx*.986;sp.vy=vy*.986;sp.x+=sp.vx;sp.y+=sp.vy;sp.life-=sp.decay
   sp.pts.push([sp.x,sp.y]);if(sp.pts.length>12)sp.pts.shift()
   if(sp.life<=0){sparks.splice(i,1);continue}
   ctx.strokeStyle=sp.c;ctx.globalAlpha=sp.life*.82;ctx.lineWidth=sp.w
   ctx.beginPath();sp.pts.forEach(([px,py],k)=>k?ctx.lineTo(px,py):ctx.moveTo(px,py));ctx.stroke()
  }
  ctx.globalAlpha=1
  // Active robots walking/rolling across the background
  if(t>=nextWalker){spawnWalker(false);nextWalker=t+3.6+Math.random()*2.4}
  for(let i=walkers.length-1;i>=0;i--){
   const wk=walkers[i]
   wk.x+=wk.dir*wk.spd*1.55
   if((wk.dir>0&&wk.x>w+wk.size*1.2)||(wk.dir<0&&wk.x<-wk.size*1.4)){walkers.splice(i,1);continue}
   if(!wk.img.complete||!wk.img.naturalWidth)continue
   const bob=Math.abs(Math.sin(t*6.2+wk.ph))*6.5
   const tilt=Math.sin(t*6.2+wk.ph)*.065
   const aspect=wk.img.naturalWidth/wk.img.naturalHeight
   const dw=wk.size,dh=dw/aspect
   ctx.save()
   ctx.globalAlpha=isDark?.62:.48
   // Crisp cyan ground glow beneath each walking robot
   const grd=ctx.createRadialGradient(wk.x,wk.y+dh*.42,2,wk.x,wk.y+dh*.42,dw*.52)
   grd.addColorStop(0,'rgba(110,245,255,0.62)');grd.addColorStop(1,'rgba(110,245,255,0)')
   ctx.fillStyle=grd;ctx.beginPath();ctx.ellipse(wk.x,wk.y+dh*.42,dw*.45,8,0,0,6.283);ctx.fill()
   ctx.translate(wk.x,wk.y-bob)
   if(wk.dir<0)ctx.scale(-1,1)
   ctx.rotate(tilt)
   ctx.drawImage(wk.img,-dw/2,-dh/2,dw,dh)
   ctx.restore()
  }
 }
 new ResizeObserver(resizeArch).observe(archEl)
 requestAnimationFrame(loop)
}
const dict={
 'Research & Papers':'研究與論文',
 'Research':'研究','Map':'地圖','Tour':'導覽',
'About':'關於我','Projects':'作品','Journey':'經歷','Awards':'獎項','Next':'未來','Auto':'自動','Light':'淺色','Dark':'深色','Menu':'目錄',
'01 / THE PERSON BEHIND THE PROJECTS':'01 / 關於我','Physics taught me to ask why.':'物理教我追問原因。','Engineering taught me to find out.':'工程讓我動手找答案。','About me':'自我介紹','My projects':'我的作品','Follow the journey':'我的經歷','Move to catch their eye. Tap to simulate.':'移動游標，讓機械人看向你。點選即可模擬。','Pause':'暫停','Play':'播放','Drive my story →':'駕駛探索 →','Simulator ↗':'模擬器 ↗','Papers':'研究報告','Close simulator ×':'關閉模擬器 ×','Resume tour →':'繼續探索 →','TELEOPERATION':'遙距操作','Collapse projects −':'收起作品 −','Collapse projects':'收起作品','Show projects':'顯示作品','CURRENT / ONGOING WORK':'進行中','One cockpit.':'一個駕駛艙。','Connected robots.':'連接多款機械人。','Explore ARGUS ↗':'探索 ARGUS ↗','Explore all six ARGUS platforms':'查看六款 ARGUS 平台','COCKPIT':'駕駛艙','ROBOTS':'機械人','PAST RESEARCH / PUBLICATIONS':'研究與發表','Research in print':'研究報告','Read the report':'閱讀報告','Read the paper':'閱讀論文','03 / THE JOURNEY':'03 / 我的經歷','EXPERIENCE / THROUGH THE YEARS':'歷年經歷','Expand all':'全部展開','Collapse all':'全部收起','ONGOING':'至今','THE WORK':'工作內容','PHOTO':'照片','VIDEO':'影片','WEBSITE':'網站','RESEARCH':'研究','TEACH':'教學','BUILD':'研發','The University of Hong Kong':'香港大學','Research Assistant · RoboCPS Lab':'RoboCPS 實驗室研究助理','Active Learning Team Teaching Assistant':'主動學習團隊助教','Hong Kong Observatory':'香港天文台','HKUST Robotics Team':'香港科技大學機械人團隊','HKUST Physics Department':'香港科技大學物理系','City University of Hong Kong':'香港城市大學','Research Assistant':'研究助理','Summer Research Student':'暑期研究生','Placement Student':'實習生','Undergraduate Researcher':'本科研究員','Satellite Science Project Teacher':'衛星科學專題導師','Team Leader & R&D Member':'隊長及研發成員','Co-founder · Robotics, AI & R&D':'共同創辦人 · 機械人及人工智能研發',
'04 / AWARDS & RECOGNITION':'04 / 獎項與榮譽','Silver Award':'銀獎','Honorary Mention':'榮譽獎','Individual recognition':'個人獎項','Creativity Category Champion':'創意組冠軍','HKSAR Government Scholarship':'香港特區政府獎學金','05 / NEXT CHAPTER · FUTURE WORK':'05 / 未來計劃','Next chapter':'下一章','FUTURE WORK / CONCEPT':'概念階段','MODULAR ROBOT BACKPACK':'模組化機械背包','One backpack.':'一個背包。','More hands. Better sensing.':'多一雙手，感知更廣。','Design and development':'設計與開發','CONCEPT VISUALIZATION':'概念圖','Different carriers.':'不同載體。','One shared robotic spine.':'共用同一套機械脊柱。','Wearable augmentation':'穿戴式輔助','Mobile manipulation':'移動操作','Additional reach':'延伸操作範圍','Events & awards':'活動與獎項','Pause loop':'暫停輪播','Play loop':'播放輪播','06 / GET IN TOUCH':'06 / 聯絡','Get in touch':'聯絡我','Let’s connect':'與我聯絡','Back to top ↑':'回到頂部 ↑'}
Object.assign(dict,{'Try in simulator ↗':'試用模擬器 ↗','01 / HUMAN':'01 / 人體','02 / QUADRUPED':'02 / 四足機械人','03 / HUMANOID':'03 / 人形機械人','THE BODIES IT CAN AUGMENT':'適用載體','Explore my work':'探索作品','Back to robots':'返回機械人','Talent Development Scholarship 2021':'才藝發展獎學金 2021','Talent Development Scholarship 2022':'才藝發展獎學金 2022','Reach Out Award 2025':'外展體驗獎 2025','Hong Kong Robocon':'香港大專生機械人大賽','ARGUS Project':'ARGUS 計劃','1st Runner-up · Best Engineering Award':'亞軍 · 最佳工程獎','Hong Kong Champion · Best Engineering Award':'香港冠軍 · 最佳工程獎','BIMANUAL MOBILE ROBOT':'雙臂移動機械人','COMPACT DUAL-ARM ROBOT':'小型雙臂機械人','TRACKED INSPECTION ROBOT':'履帶式巡檢機械人','BIPED ROBOT':'雙足機械人','OPEN-SOURCE QUADRUPED':'開源四足機械人','QUADRUPED · dimOS':'四足機械人 · dimOS'})
const summaries=[
['Building robotic systems','設計機械人升降及操作裝置，整合激光雷達和車載電腦。'],
['A place to turn','開發 ARGUS 遙距控制系統，製作機械人原型及教學示範。'],
['Helping first-year','設計機械臂比賽，指導工程系新生製作原型。'],
['Building the experimental','研發金屬增材製造的自動測試與監測設備。'],
['Taking satellite','指導學生設計衛星電路、製作原型及測試感測器。'],
['Connecting autonomous','研究無人機自主定位、輻射感測及像素探測器整合。'],
['Designing physical','設計軟體致動器的實驗平台，研究磁場對複合材料的影響。'],
['Connecting environmental','製作氣象及輻射監測儀器，推廣輻射安全教育。'],
['Learning to engineer','帶領跨學科團隊研發、整合及測試比賽機械人。'],
['A large wheeled','輪式底盤配合雙臂，兼顧移動及操作。'],['A compact mobile','以小型雙臂平台研究協調動作和遙距控制。'],['A tracked base','履帶、升降架及雙臂配合工業巡檢。'],['A small two-legged','小型雙足平台，用於步行及互動實驗。'],['A four-legged','實驗四足機械人的移動、控制及人工智能。'],['A quadruped platform','四足感知及巡檢平台，計劃透過 dimOS 接入 ARGUS。'],
['I’m a physics','我畢業於香港科技大學物理系，副修天體物理及宇宙學，現從事機械人、感測、軟件和工程教育工作。'],
['From research','從歐洲核子研究中心、香港天文台到機械人團隊，我喜歡把研究變成實物。'],
['I’m currently','我正在開發 ARGUS，以同一個駕駛艙控制多款機械人。'],
['The cockpit','操作員可透過機械人觀察環境、接收回饋並控制動作。'],
['MorphSpine is','MorphSpine 是為人和機械人設計的模組化背包，結合額外機械臂、激光雷達及鏡頭。'],
['The mount','不同載體使用專屬支架，共用控制、安全及感知介面。'],
['These concept','同一套背包可配合人、四足或人形機械人使用。'],
['A body-worn','穿戴式裝置提供額外雙臂、安全控制及感測器。'],['A legged','四足機械人配備雙臂、激光雷達及鏡頭。'],['A humanoid','保留原有雙臂，再加一對機械臂協作。']]
const original=new WeakMap()
function translate(root){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
 while(walker.nextNode()){
 const n=walker.currentNode
 if(n.parentElement.closest('script,style,#language,#names'))continue
 const raw=original.get(n)??n.data,key=raw.trim()
 const value=dict[key]||summaries.find(([prefix])=>key.startsWith(prefix))?.[1]
 if(!value)continue
 original.set(n,raw)
 const next=lang.value==='zh'?raw.replace(key,value):raw
 if(next!==n.data)n.data=next
 }
}
lang.value=localStorage.getItem('language')||'en'
lang.onchange=()=>{html.lang=lang.value==='zh'?'zh-Hant':'en';document.title=lang.value==='zh'?'陳智傑 — 研究 × 機械人 × 工程':'Kelvin Chan Chi Kit — Research × Robotics × Engineering';localStorage.setItem('language',lang.value);translate(document.body)}
lang.onchange()
new MutationObserver(records=>{for(const r of records)if(r.type==='childList')translate(r.target)}).observe(document.body,{childList:true,subtree:true})

// Mobile navigation drawer & mobile hub controls
const mMenuBtn=$('#mobile-menu-btn'),mDrawer=$('#mobile-drawer'),mAvatar=$('#mhub-avatar'),mHub=$('#mobile-hub')
function handleMobileNav(e){
 const act=e.target.closest('[data-mhub-action]')
 if(act){
  e.stopPropagation()
  setDrawer(false)
  const type=act.dataset.mhubAction
  if(type==='portfolio')window.__openPanel?.('about')
  else if(type==='sim')window.dispatchEvent(new CustomEvent('simulate-robot',{detail:'go2'}))
  else if(type==='home'){$('#archive')?.close();$('#map-mode')?.click()}
  return
 }
 const modeBtn=e.target.closest('[data-mhub-mode]')
 if(modeBtn){
  e.stopPropagation()
  setDrawer(false)
  window.__enterMode?.(modeBtn.dataset.mhubMode,0)
 }
}
if(mHub){
 for(const ev of ['pointerdown','pointerup','touchstart'])mHub.addEventListener(ev,e=>e.stopPropagation())
 mHub.addEventListener('click',e=>{handleMobileNav(e);e.stopPropagation()})
}
if(mDrawer)mDrawer.addEventListener('click',handleMobileNav)
function setDrawer(open){
 if(!mMenuBtn||!mDrawer)return
 mDrawer.hidden=!open
 mMenuBtn.setAttribute('aria-expanded',String(open))
 mMenuBtn.textContent=open?'×':'☰'
}
if(mMenuBtn&&mDrawer){
 mMenuBtn.addEventListener('click',e=>{e.stopPropagation();setDrawer(mDrawer.hidden)})
 document.addEventListener('click',e=>{if(!mDrawer.hidden&&!mDrawer.contains(e.target)&&e.target!==mMenuBtn)setDrawer(false)})
 document.addEventListener('keydown',e=>{if(e.key==='Escape')setDrawer(false)})
}
let mAvatarIdx=0
if(mAvatar){
 mAvatar.addEventListener('click',e=>{
  e.stopPropagation()
  mAvatarIdx=1-mAvatarIdx
  const img=mAvatar.querySelector('img')
  if(img)img.src=mAvatarIdx?'assets/kelvin-graduation.webp':'assets/kelvin.webp'
 })
}
Object.assign(dict,{
 'Kelvin Chan Chi Kit':'陳智傑',
 'KELVIN CHAN CHI KIT':'陳智傑',
 'Kelvin Chan':'陳智傑',
 'KELVIN CHAN':'陳智傑',
 'Explore Full Portfolio →':'瀏覽完整個人檔案 →',
 'MPhil in Robotics · HKU RoboCPS':'機械人哲學碩士 · 港大 RoboCPS',
 'BSc Physics · Minor in Astrophysics':'物理學士 · 副修天體物理',
 'My Projects':'我的作品',
 'My Journey':'我的經歷',
 'Life & Awards':'生活與獎項',
 'Robot Simulator':'機械人模擬器',
 '3D Robot Simulator':'3D 機械人模擬器',
 'ARGUS, YOLO Tracker & 6 Robots':'ARGUS、YOLO 追蹤雲台及 6 款機械人',
 'HKU, CERN, HKO & HKUST':'港大、CERN、天文台及科大',
 'Events, Teaching & Robocon':'活動、教學與機械人大賽',
 'Control Go2, Duck & Arms live':'即時操控 Go2、機械鴨與機械臂'
})
lang.onchange()

