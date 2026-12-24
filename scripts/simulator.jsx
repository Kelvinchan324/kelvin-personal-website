import {createRoot} from 'react-dom/client'
import {useState} from 'react'
import {UnitreeGo2MujocoSim} from '@/components/UnitreeGo2MujocoSim'
const params=new URLSearchParams(location.search)
document.documentElement.dataset.theme=params.get('theme')||'dark'
const exit=()=>parent.postMessage('close-lab',location.origin)
let previous,progress=0
window.addEventListener('tour-motion',({detail:d})=>{
 if(previous?.id!==d.id) progress=0
 else if(d.moving) progress+=d.id==='so101'?0.12:Math.min(.25,Math.abs(d.distance-previous.distance)/.23)
 previous=d
 parent.postMessage({type:'motion',id:d.id,progress:Math.min(1,progress)},location.origin)
})
window.addEventListener('keydown',e=>{if(e.key==='Escape')exit()})
function Simulator(){
 const [robot,setRobot]=useState(params.get('robot')||'openduck')
 return <UnitreeGo2MujocoSim locale={params.get("lang")||"en"} theme={document.documentElement.dataset.theme} robot={robot} onRobotChange={setRobot} onBookRobot={exit}/>
}
createRoot(document.querySelector('main')).render(<Simulator/>)
