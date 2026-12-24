const fs=require('fs'),path=require('path')
const root=path.resolve(process.argv[2]),out='dist/robots'
const esbuild=require(require.resolve('esbuild',{paths:[process.cwd(),process.argv[3]||root]}))
fs.mkdirSync(out+'/images',{recursive:true})
for(const name of fs.readdirSync(root+'/public/images').filter(n=>/^airb-fleet\.webp$|hero.glb$|^(aloha-mini|microduck-replica|open-duck-mini|pupper-v3|so101-arm|unitree-go2-pro).png$/.test(n)))
 fs.copyFileSync(root+'/public/images/'+name,out+'/images/'+name)
fs.cpSync(root+'/public/mujoco',out+'/mujoco',{recursive:true})
fs.copyFileSync(root+'/src/app/globals.css',out+'/sim.css')
esbuild.build({entryPoints:['scripts/ring.js','scripts/fleet.jsx','scripts/simulator.jsx','scripts/custom-sim.js'],bundle:true,minify:true,jsx:'automatic',format:'esm',splitting:true,outdir:out,nodePaths:[root+'/node_modules'],alias:{'@':root+'/src'},plugins:[{name:'portfolio',setup(b){
 b.onLoad({filter:/HeroDuck\.tsx$|UnitreeGo2MujocoSim\.tsx$/},({path:file})=>({
 loader:'tsx',contents:fs.readFileSync(file,'utf8').replaceAll('/images/','robots/images/').replaceAll('/mujoco/','./mujoco/').replace('dynamicImport("./mujoco/mujoco_wasm.js")','dynamicImport(new URL("./mujoco/mujoco_wasm.js",location.href).href)').replace(/\{activeMeta.isDeveloping\s*\? tLocale[^}]*?Waitlist[\s\S]*?預約[^\n]+/,'Back to robots')
 .replace('setTelemetry({','window.dispatchEvent(new CustomEvent("tour-motion",{detail:{id:curRobot,moving:curRobot==="so101"?curAction==="grip":curAction==="drive"&&Math.abs(cmdFwd)>0.01, distance:actInst.getDistance()}})); setTelemetry({')
 .replace('Back to robots','{locale==="zh"?"返回機械人":"Back to robots"}')
 .replace('useState<CameraViewMode>("lineup")','useState<CameraViewMode>(innerWidth < 700 ? "focus" : "lineup")')
 .replace('orbit.targetDistance = 5.35;', 'orbit.targetDistance = Math.max(5.35, 6.3 / camera.aspect);')
 .replace('0.65, 6.4)', '0.65, Math.max(6.4, 7 / camera.aspect))')
 .replace('camera.aspect = w / h;', 'camera.aspect = w / h; if(simCtrlRef.current.cameraMode === "lineup") orbit.targetDistance = Math.max(5.35, 6.3 / camera.aspect);')
 }))
}}]}).catch(()=>process.exitCode=1)
