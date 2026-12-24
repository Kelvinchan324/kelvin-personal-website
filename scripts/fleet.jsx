import {createRoot} from 'react-dom/client'
import {HeroRobot} from '@/components/HeroDuck'
const robots=[['go2','Unitree Go2','unitree-go2-pro'],['microduck','Micro Duck','microduck-replica'],['aloha','Aloha Mini','aloha-mini'],['pupper','Pupper V3','pupper-v3'],['so101','SO-101','so101-arm'],['openduck','Open Duck Mini','open-duck-mini']]
const root=createRoot(document.querySelector('#models')),dialog=document.querySelector('#lab')
let page=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
const $=s=>document.querySelector(s)
const zh=()=>document.documentElement.lang.startsWith('zh')
const names=robots.map(r=>r[1]).join('   •   ')+'   •   '
for(let i=0;i<2;i++){let row=document.createElement('span');row.textContent=names.repeat(2);$('#names').append(row)}
window.addEventListener('simulate-robot',e=>launch(e.detail))
function launch(id){
 const frame=document.createElement('iframe')
 frame.title='Robot simulator'
 frame.src='robots/simulator.html?robot='+id+'&theme='+document.documentElement.dataset.theme+'&lang='+(zh()?'zh':'en')
 dialog.append(frame)
 dialog.showModal()
 frame.focus()
}
const ready=()=>{}
function show(){
 root.render([robots[page],robots[(page+1)%6]].map(([id,name,image])=><button className="enter-model" key={id} onClick={()=>launch(id)} aria-label={'Simulate '+name}><HeroRobot id={id} onReady={ready} src={'robots/images/'+image+'.png'} alt={name}/><strong>{name} ↗</strong></button>))
 document.querySelector('#pair').textContent='0'+(page+1)+' / 06'
}
$('#prev').onclick=()=>{page=(page+5)%6;show()}
$('#drive').onclick=()=>window.dispatchEvent(new Event('ride-ring'))
$('#motion').onclick=()=>{paused=!paused;sync()}
function sync(){
 $('#robots').classList.toggle('still',paused)
 $('#motion').textContent=paused?'Play':'Pause'
}
sync()
setInterval(()=>{
 if($("#archive").open&&!paused&&!dialog.open&&!document.hidden&&!$('#models').matches(':hover,:focus-within')&&$('#models').getBoundingClientRect().bottom>0&&$('#models').getBoundingClientRect().top<innerHeight)$('#next').click()
},5200)
document.querySelector('#next').onclick=()=>{page=(page+1)%6;show();const models=$('#models');models.classList.remove('moving');void models.offsetWidth;models.classList.add('moving')}
document.querySelector('#simulate').onclick=()=>launch(robots[page][0])
dialog.querySelector(':scope > button').onclick=()=>dialog.close()
dialog.onclose=()=>dialog.querySelector('iframe')?.remove()
window.addEventListener('message',e=>{if(e.origin===location.origin&&e.data==='close-lab')dialog.close()})
show()
const deck=document.querySelector('.argus-robot-grid')
const chooser=document.createElement('div')
chooser.className='chooser'
deck.before(chooser)
const cards=[...deck.children]
const links=[null,'aloha',null,'openduck','pupper','go2']
cards.forEach((card,i)=>{
 const key=document.createElement('button')
 key.textContent=card.querySelector('h5').textContent
 chooser.append(key)
 key.onclick=()=>cards.forEach((item,j)=>{
 item.hidden=i!==j
 chooser.children[j].setAttribute('aria-pressed',String(i===j))
 })
 if(links[i]){
 const robot=robots.find(r=>r[0]===links[i])
 const launchButton=document.createElement('button')
 launchButton.className='previewRobot'
 launchButton.innerHTML='<img loading="lazy" alt="" src="robots/images/'+robot[2]+'.png"><span>Try in simulator ↗</span>'
 launchButton.onclick=()=>launch(robot[0])
 card.prepend(launchButton)
 }
})
chooser.children[3].click()
