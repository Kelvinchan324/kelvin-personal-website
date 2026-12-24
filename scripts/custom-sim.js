import * as THREE from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'

const params = new URLSearchParams(location.search)
const robotId = params.get('robot') === 'yolotracker' ? 'yolotracker' : 'engg1101arm'

const META = {
 engg1101arm: {
  title: 'ENGG1101 Robot Arm',
  sub: 'Custom Fusion 360 CAD · 4-DOF Articulated Arm + Gripper',
  glb: './images/engg1101arm-hero.glb',
  ctaLabel: 'Download CAD (.f3d) ↓',
  ctaHref: '../assets/cad/ENGG1101_Robot_Arm.f3d',
  download: 'ENGG1101_Robot_Arm.f3d',
  controls: [
   {id:'yaw',label:'Base Yaw',min:-160,max:160,val:0},
   {id:'shoulder',label:'Shoulder Pitch',min:-55,max:55,val:0},
   {id:'elbow',label:'Elbow Pitch',min:-65,max:65,val:0},
   {id:'wrist',label:'Wrist Pitch',min:-65,max:65,val:0}
  ]
 },
 yolotracker: {
  title: 'YOLO Camera Tracker',
  sub: 'Two-Axis SolidWorks Gimbal CAD · STS3215 Servos & Raspberry Pi',
  glb: './images/yolotracker-hero.glb',
  ctaLabel: 'View CAD & Code on GitHub ↗',
  ctaHref: 'https://github.com/Kelvinchan324/YOLO_tracker',
  download: null,
  controls: [
   {id:'yaw',label:'Yaw Pan (ID 1)',min:-140,max:140,val:0},
   {id:'pitch',label:'Pitch Tilt (ID 2)',min:-65,max:65,val:0}
  ]
 }
}[robotId]

document.getElementById('sim-title').textContent = META.title
document.getElementById('sim-sub').textContent = META.sub
const cta = document.getElementById('sim-cta')
cta.textContent = META.ctaLabel
cta.href = META.ctaHref
if (META.download) cta.setAttribute('download', META.download)
else { cta.target = '_blank'; cta.rel = 'noopener noreferrer' }

const host = document.getElementById('viewport')
const renderer = new THREE.WebGLRenderer({antialias:true,alpha:true})
renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
renderer.setSize(host.clientWidth, host.clientHeight)
renderer.shadowMap.enabled = true
host.appendChild(renderer.domElement)

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(42, host.clientWidth / host.clientHeight, 0.01, 50)
camera.position.set(0.38, 0.30, 0.48)

const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true
controls.target.set(0, 0.14, 0)

scene.add(new THREE.HemisphereLight(0xf2f8ff, 0x20324f, 1.5))
const dir = new THREE.DirectionalLight(0xfff5e4, 2.2)
dir.position.set(1.2, 2.2, 1.5); dir.castShadow = true
scene.add(dir)
const rim = new THREE.DirectionalLight(0x63d8ff, 1.6)
rim.position.set(-1.5, 1.0, -1.2)
scene.add(rim)

const grid = new THREE.GridHelper(1.2, 24, 0x3b82f6, 0x1e293b)
scene.add(grid)

const state = Object.fromEntries(META.controls.map(c => [c.id, c.val]))
let autoDemo = true
const slidersEl = document.getElementById('sliders')
const inputs = {}
for (const c of META.controls) {
 const row = document.createElement('label')
 row.className = 'slider-row'
 row.innerHTML = `<span>${c.label}<b id="val-${c.id}">${c.val}°</b></span><input type="range" min="${c.min}" max="${c.max}" value="${c.val}">`
 const inp = row.querySelector('input')
 const valEl = row.querySelector('b')
 inp.addEventListener('input', () => {
  autoDemo = false
  document.getElementById('demo-btn').setAttribute('aria-pressed', 'false')
  state[c.id] = Number(inp.value)
  valEl.textContent = c.id === 'grip' ? `${inp.value}%` : `${inp.value}°`
 })
 slidersEl.appendChild(row)
 inputs[c.id] = {inp, valEl}
}
document.getElementById('demo-btn').addEventListener('click', e => {
 autoDemo = !autoDemo
 e.currentTarget.setAttribute('aria-pressed', String(autoDemo))
})
document.getElementById('reset-btn').addEventListener('click', () => {
 autoDemo = false
 document.getElementById('demo-btn').setAttribute('aria-pressed', 'false')
 for (const c of META.controls) {
  state[c.id] = c.val
  inputs[c.id].inp.value = c.val
  inputs[c.id].valEl.textContent = c.id === 'grip' ? `${c.val}%` : `${c.val}°`
 }
})

let applyPose = () => {}
new GLTFLoader().load(META.glb, gltf => {
 const model = gltf.scene
 scene.add(model)
 const j = n => model.getObjectByName(n)
 if (robotId === 'engg1101arm') {
  const sh = j('shoulder'), ua = j('upper_arm'), la = j('lower_arm'), wr = j('wrist')
  const rSH = sh ? sh.rotation.y : 0, rUA = ua ? ua.rotation.x : 0, rLA = la ? la.rotation.x : 0, rWR = wr ? wr.rotation.x : 0
  applyPose = () => {
   const d = Math.PI / 180
   if (sh) sh.rotation.y = rSH + state.yaw * d
   if (ua) ua.rotation.x = rUA + state.shoulder * d
   if (la) la.rotation.x = rLA + state.elbow * d
   if (wr) wr.rotation.x = rWR + state.wrist * d
  }
 } else {
  const yt = j('yaw_turret'), pc = j('pitch_camera')
  applyPose = () => {
   const d = Math.PI / 180
   if (yt) yt.rotation.y = state.yaw * d
   if (pc) pc.rotation.x = state.pitch * d
  }
 }
})

window.addEventListener('resize', () => {
 camera.aspect = host.clientWidth / host.clientHeight
 camera.updateProjectionMatrix()
 renderer.setSize(host.clientWidth, host.clientHeight)
})

const clock = new THREE.Clock()
function tick() {
 requestAnimationFrame(tick)
 const t = clock.getElapsedTime()
 if (autoDemo) {
  if (robotId === 'engg1101arm') {
   state.yaw = Math.round(Math.sin(t * 0.8) * 55)
   state.shoulder = Math.round(Math.sin(t * 1.1) * 20)
   state.elbow = Math.round(Math.cos(t * 1.1) * 22)
   state.wrist = Math.round(Math.sin(t * 1.4) * 24)
  } else {
   state.yaw = Math.round(Math.sin(t * 1.05) * 62)
   state.pitch = Math.round(Math.sin(t * 1.55) * 28)
  }
  for (const c of META.controls) {
   inputs[c.id].inp.value = state[c.id]
   inputs[c.id].valEl.textContent = c.id === 'grip' ? `${state[c.id]}%` : `${state[c.id]}°`
  }
 }
 applyPose()
 controls.update()
 renderer.render(scene, camera)
}
tick()
