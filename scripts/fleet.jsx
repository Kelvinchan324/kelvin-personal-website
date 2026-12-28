import {useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import * as THREE from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {HeroRobot} from '@/components/HeroDuck'

const robots=[['go2','Unitree Go2','unitree-go2-pro'],['microduck','Micro Duck','microduck-replica'],['aloha','Aloha Mini','aloha-mini'],['pupper','Pupper V3','pupper-v3'],['so101','SO-101','so101-arm'],['openduck','Open Duck Mini','open-duck-mini']]

function RealCadHero({id,name,fallback}){
 const ref=useRef(null)
 useEffect(()=>{
  const host=ref.current
  if(!host)return
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  if(reduced.matches)return
  let disposed=false,frame=0,visible=true
  const abort=new AbortController(),options={signal:abort.signal}
  let renderer,model,ground,resize,observer
  const disposeObj=o=>o&&o.traverse(n=>{if(n.isMesh){n.geometry.dispose();for(const m of [n.material].flat())m.dispose()}})
  const stop=()=>{
   if(disposed)return
   disposed=true;abort.abort();cancelAnimationFrame(frame)
   resize?.disconnect();observer?.disconnect()
   disposeObj(model);disposeObj(ground);renderer?.dispose();renderer?.domElement.remove()
   delete host.dataset.ready
  }
  ;(async()=>{
   const res=await fetch('robots/images/'+id+'-hero.glb',options)
   if(!res.ok)return
   const gltf=await new GLTFLoader().parseAsync(await res.arrayBuffer(),'robots/images/')
   if(disposed){disposeObj(gltf.scene);return}
   model=gltf.scene
   const pivot=new THREE.Group()
   pivot.add(model)
   model.rotation.y=id==='yolotracker'?0:-0.65
   const j=n=>model.getObjectByName(n)
   let pose
   if(id==='engg1101arm'){
    const sh=j('shoulder'),ua=j('upper_arm'),la=j('lower_arm'),wr=j('wrist')
    const rSH=sh?sh.rotation.y:0,rUA=ua?ua.rotation.x:0,rLA=la?la.rotation.x:0,rWR=wr?wr.rotation.x:0
    pose=(yaw,pitch)=>{
     if(sh)sh.rotation.y=rSH+yaw*0.95
     if(ua)ua.rotation.x=rUA+pitch*0.42
     if(la)la.rotation.x=rLA+pitch*0.38
     if(wr)wr.rotation.x=rWR+pitch*0.35
    }
   }else{
    const yt=j('yaw_turret'),pc=j('pitch_camera')
    const rYT=yt?yt.rotation.y:0,rPC=pc?pc.rotation.x:0
    pose=(yaw,pitch)=>{
     if(yt)yt.rotation.y=rYT+yaw*0.92
     if(pc)pc.rotation.x=rPC+pitch*0.85
    }
   }
   const box=new THREE.Box3().setFromObject(pivot,true)
   const size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3())
   const scale=235/Math.max(size.y,size.x*0.85)
   pivot.scale.setScalar(scale)
   pivot.position.set(-center.x*scale,-box.min.y*scale+14,-center.z*scale)

   const view=renderer=new THREE.WebGLRenderer({alpha:true,antialias:true})
   view.setPixelRatio(Math.min(devicePixelRatio,1.75))
   const canvas=view.domElement
   canvas.setAttribute('aria-hidden','true')
   canvas.addEventListener('webglcontextlost',stop,options)
   host.appendChild(canvas)

   const world=new THREE.Scene()
   const camera=new THREE.OrthographicCamera(-105,105,155,-155,1,1500)
   camera.position.set(0,190,740)
   camera.lookAt(0,138,0)
   const key=new THREE.DirectionalLight(0xfff6e9,2.15);key.position.set(4,7,5)
   const rim=new THREE.DirectionalLight(0x99cfff,2.4);rim.position.set(-3,3,-4)
   world.add(pivot,key,rim,new THREE.HemisphereLight(0xf7fcff,0x90a8cc,1.65))

   const shadow=new THREE.Mesh(new THREE.PlaneGeometry(180,110),new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 v;void main(){gl_FragColor=vec4(.04,.08,.16,.28*(1.-smoothstep(.08,.5,length(v-.5))));}'
   }))
   shadow.rotation.x=-Math.PI/2;shadow.position.set(0,12,0)
   world.add(shadow);ground=shadow

   let yaw=0,pitch=0,targetYaw=0,targetPitch=0,last=performance.now(),pointer=null
   const schedule=()=>{if(!disposed&&!frame&&visible&&!document.hidden)frame=requestAnimationFrame(draw)}
   const draw=now=>{
    frame=0
    if(!visible||document.hidden||disposed)return
    if(pointer){
     const b=host.getBoundingClientRect(),unit=Math.max(b.height,220)
     targetYaw=Math.atan((pointer.x-b.left-b.width/2)/(unit*.78))*.78
     targetPitch=THREE.MathUtils.clamp(Math.atan((pointer.y-b.top-b.height*.4)/(unit*.77))*.46,-.32,.36)
    }
    const gain=1-Math.exp(-Math.min(48,now-last)/90)
    last=now;yaw+=(targetYaw-yaw)*gain;pitch+=(targetPitch-pitch)*gain
    pose(yaw,pitch)
    view.render(world,camera)
    if(!host.dataset.ready)host.dataset.ready='true'
    if(Math.abs(yaw-targetYaw)+Math.abs(pitch-targetPitch)>.0005)schedule()
   }
   const reset=()=>{pointer=null;targetYaw=targetPitch=0;schedule()}
   const aim=e=>{if(!visible||(e.buttons&&e.pointerType==='mouse'))return;pointer={x:e.clientX,y:e.clientY};schedule()}
   resize=new ResizeObserver(()=>{
    const w=host.clientWidth,h=host.clientHeight
    if(!w||!h)return
    const halfH=Math.max(155,112*h/w)
    camera.top=halfH;camera.bottom=-halfH;camera.right=halfH*w/h;camera.left=-camera.right
    camera.updateProjectionMatrix();view.setSize(w,h,false);schedule()
   })
   resize.observe(host)
   observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(!visible)reset();else schedule()})
   observer.observe(host)
   window.addEventListener('pointermove',aim,options)
   window.addEventListener('pointerdown',aim,options)
   window.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')reset()},options)
   window.addEventListener('pointercancel',reset,options)
   document.documentElement.addEventListener('pointerleave',reset,options)
   window.addEventListener('blur',reset,options)
   window.addEventListener('scroll',schedule,{...options,passive:true})
  })().catch(()=>{})
  return stop
 },[id])
 return <div className="hero-duck" ref={ref}><img src={fallback} alt={name} draggable={false}/></div>
}

const root=createRoot(document.querySelector('#models')),dialog=document.querySelector('#lab')
const $=s=>document.querySelector(s)
const zh=()=>document.documentElement.lang.startsWith('zh')
window.addEventListener('simulate-robot',e=>launch(e.detail))
function launch(id){
 const isCustom=id==='engg1101arm'||id==='yolotracker'
 const frame=document.createElement('iframe')
 frame.title='Robot simulator'
 frame.src=(isCustom?'robots/custom-sim.html?robot=':'robots/simulator.html?robot=')+id+'&theme='+document.documentElement.dataset.theme+'&lang='+(zh()?'zh':'en')
 dialog.append(frame)
 dialog.showModal()
 frame.focus()
}
const ready=()=>{}
root.render([
 ...robots.map(([id,name,image])=><button className="enter-model" key={id} onClick={()=>launch(id)} aria-label={'Simulate '+name}><HeroRobot id={id} onReady={ready} src={'robots/images/'+image+'.webp'} alt={name}/><strong>{name} ↗</strong></button>),
 <button className="enter-model" key="engg1101arm" onClick={()=>launch('engg1101arm')} aria-label="Simulate ENGG1101 Robot Arm"><RealCadHero id="engg1101arm" name="ENGG1101 Robot Arm" fallback="assets/cad/engg1101-robot-arm.webp"/><strong>ENGG1101 Robot Arm ↗</strong></button>,
 <button className="enter-model" key="yolotracker" onClick={()=>launch('yolotracker')} aria-label="Simulate YOLO Tracker"><RealCadHero id="yolotracker" name="YOLO Tracker" fallback="assets/yolo-tracker.webp"/><strong>YOLO Tracker ↗</strong></button>
])
const simBtn=$('#simulate')
if(simBtn)simBtn.onclick=()=>launch(robots[0][0])
dialog.querySelector(':scope > button').onclick=()=>dialog.close()
dialog.onclose=()=>dialog.querySelector('iframe')?.remove()
window.addEventListener('message',e=>{if(e.origin===location.origin&&e.data==='close-lab')dialog.close()})
