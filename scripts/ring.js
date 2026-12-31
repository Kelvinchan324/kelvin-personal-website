import * as T from 'three'
import {bindFleet} from '@/components/fleetHero'
import {bindGo2} from '@/components/go2Hero'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
const $=s=>document.querySelector(s), host=$('#ring'), screen=$('#landscape')
const stops=[
 ['Robotics Team','Robotics Team','2020 · HKUST Robotics','I had been in the HKUST Robotics Team for most of my undergraduate life. I was in the Robocon team in Year 1 and 2, where I was the team leader for the 2022 competition. I also joined the UAV team in my Year 4 of studies.','journey-robocon','科大機械人隊','2020 · 機械人大賽','我大學大部分時間都在科大機械人隊度過。一年級和二年級參與 Robocon 並擔任 2022 年隊長，四年級亦加入了無人機隊。'],
 ['HKO','Observatory','2022 · Hong Kong','It was a 1-year placement where I developed a GM counter radiation detector from scratch. I learned a lot of coding and electronics skills during the placement.','journey-hko','香港天文台','2022 · 環境監測','在為期一年的實習期間，我從零開發蓋革計數器輻射探測儀，並學習了大量編程與電子工程技能。'],
 ['CERN','CERN','2024 · Summer research','At CERN, I worked as a Summer Research Student focusing on UAV radiation mapping and onboard radiation sensors.','journey-cern','歐洲核子研究中心','2024 · 暑期研究','在 CERN 擔任暑期研究學生期間，我專注於無人機輻射測繪與機載輻射感測器研究。'],
 ['ROBO-HIRE','ROBO-HIRE','Ongoing · Robot Rental Platform','This is a platform I built to allow people to hire the robots I have been working on — from Unitree Go2 and Microduck to Aloha Mini and SO-101.','journey-robohire','ROBO-HIRE','進行中 · 機械人租賃平台','這是我建立的機械人租賃平台，讓人們可以租用我一直研發的機械人——包括 Unitree Go2、Microduck、Aloha Mini 及 SO-101。'],
 ['RoboCPS','RoboCPS Lab','HKU · MPhil Student','As an MPhil student at HKU RoboCPS Lab, I build the mounts, sensing, and mechanisms that let mobile robots learn about the real world and do more good.','journey-robocps','RoboCPS 實驗室','港大 · 哲學碩士生','身為香港大學 RoboCPS 實驗室的哲學碩士生，我設計機械結構、感測系統與機構，讓移動機械人認識真實世界並發揮更大價值。'],
]
function insert(i,data,img){
 stops.splice(i,0,data);memories.splice(i,0,img)
}
const memories=['organizations/hkust-robotics.webp','organizations/hko.webp','organizations/cern.webp','organizations/airb.svg','organizations/robocps.webp']
insert(2,['HKUST','HKUST','2023 · Physics Research','I used the mechanical design skills I learned from the Robotics Team to design physics experiment setups for composite soft material curing and testing.','journey-physics','香港科技大學','2023 · 物理研究','我運用在機械人隊學到的機械設計技能，設計用於複合軟材料固化與測試的物理實驗裝置。'],'organizations/hkust.svg')
insert(4,['DDC','DDC Academy','2025 · Satellites','I worked as a Satellite Physics and Engineering Teacher in my last year of undergraduate studies, where students turned knowledge into prototypes and real satellites that they can launch.','journey-ddc','DDC Academy','2025 · 衛星課程','我在大學最後一年擔任衛星物理與工程導師，帶領學生將知識轉化為原型，以至可發射的真實衛星。'],'organizations/ddc.webp')
insert(5,['CityU','CityU','2025 · Manufacturing','I built experimental systems for metal additive manufacturing research.','journey-cityu','香港城市大學','2025 · 製造研究','我為金屬增材製造研究搭建實驗系統。'],'organizations/cityu.webp')
insert(6,['HKU','HKU Teaching','2025 · Engineering','I worked as the TA of the ENGG1101 course for first-year engineering students, where they learn hands-on skills to build real engineering products. I also met a lot of great students who became good friends of mine.','journey-hku','港大教學','2025 · 工程教育','我擔任港大工程系一年級 ENGG1101 課程助教，帶領學生動手製作真實工程產品，亦結識了許多成為摯友的優秀學生。'],'organizations/hku.webp')
const thumbnails=[...memories]
const journeyPhotos=[
 'awards/robocon-2022.webp',
 'hko/weather-balloon.webp',
 'physics/experimental-apparatus.webp',
 'cern/accelerator-tunnel.webp',
 'media/ddc-satellites-enhanced.webp',
 'media/cityu-prototype.webp',
 'media/hku-class-photo.webp',
 'events/zero-carbon-park-ai-expo.webp',
 'media/dual-arm.webp'
]
const bots=['go2','microduck','aloha','pupper','so101','openduck','engg1101arm','yolotracker']
const names=['Unitree Go2','Micro Duck','Aloha Mini','Pupper V3','SO-101','Open Duck Mini','ENGG1101 Robot Arm','YOLO Tracker']
const order=stops.map((_,i)=>i%6)
const projectStops=[
 ['ARGUS','ARGUS','Current · Multi-Robot Teleoperation','ARGUS is a platform that connects different robot bodies with a cockpit for telepresence, feedback, and coordinated control.','work','ARGUS','進行中 · 多機械人遙控系統','ARGUS 是一個以駕駛艙連接不同機械人平台的系統，實現遠程遙控、回饋與協調控制。',null,'assets/argus-team.webp','Featured','精選與論文','https://kelvinchan324.github.io/ARGUS-collaboration/'],
 ['YOLO Tracker','YOLO Tracker','Two-Axis Gimbal · Hardware & Code','Two-axis camera and sensor tracker I designed and coded — combining SolidWorks mechanical design, Raspberry Pi STS3215 servo control, YOLO object tracking, and a 65-page workshop guide.','yolo-tracker','YOLO 追蹤雲台','雙軸雲台 · 硬件與程式','我設計並編寫程式的雙軸攝影機與感測器追蹤雲台——結合 SolidWorks 機構設計、樹莓派 STS3215 伺服控制、YOLO 目標追蹤與 65 頁工作坊指南。','yolotracker','assets/yolo-tracker.webp','Featured','精選與論文','https://github.com/Kelvinchan324/YOLO_tracker'],
 ['RoboArm Contest','ROBOARM Contest 2026/27','Competition Designed · HKU ENGG1101','The head-to-head Tic-Tac-Toe robotic arm competition (“Domination of the Nine Squares”) I designed and hosted for HKU ENGG1101, archived with the full rulebook, FAQ, and rules video.','roboarm-contest','九宮爭霸機械臂大賽','自創比賽 · 港大 ENGG1101','我為港大 ENGG1101 設計及主辦的「九宮爭霸」對戰機械臂比賽，收錄完整比賽簡介、規則影片、官方賽規與常見問題 PDF。',null,'assets/roboarm-contest/contest-logo.webp','Featured','精選與論文','roboarm-contest.html'],
 ['ENGG1101 Arm','ENGG1101 Robot Arm','Custom CAD · Fusion 360','Designed for the students in ENGG1101 — fully 3D printed (except for motors, screws, electronics, and bearings) and used for the Competition: Domination of the Nine Squares.','engg1101-robot-arm','ENGG1101 自製機械臂','原創 CAD 設計 · Fusion 360','專為港大 ENGG1101 學生設計的機械臂——除馬達、螺絲、電子零件及軸承外全機 3D 打印，並用於「九宮爭霸」機械臂比賽。','engg1101arm','assets/cad/engg1101-robot-arm.webp','Featured','精選與論文','assets/cad/ENGG1101_Robot_Arm.f3d'],
 ['Papers','Research & Papers','CERN & HKUST · Publications','Published research on UAV radiation mapping at CERN and a self-made radiation detector at HKUST.','publications-title','研究論文','CERN 與科大 · 發表報告','發表於 CERN 的無人機輻射測繪研究及於科大自製的輻射探測器論文。',null,'assets/cern/accelerator-tunnel.webp','Featured','精選與論文'],
 ['Go2','Unitree Go2','Quadruped · dimOS & Perception','The Unitree Go2 is the main quadruped robot platform I have used for auto navigation & multi-robot research. (also for renting 😊)','robots','Unitree Go2','四足機械人 · 感知與導航','Unitree Go2 是我主要用於自動導航與多機械人研究的四足機械人平台（亦提供租借 😊）。','go2','robots/images/unitree-go2-pro.webp','Robots','機械人平台'],
 ['Micro Duck','Micro Duck','Compact Biped · Expressive Motion','The MicroDuck is a cute palm-sized walking robot for fun and reinforcement learning practice.','robots','Micro Duck','迷你雙足機械人','MicroDuck 是一款可愛的掌上型雙足行走機械人，用於趣味互動與強化學習實踐。','microduck','robots/images/microduck-replica.webp','Robots','機械人平台'],
 ['Aloha Mini','Aloha Mini','Dual-Arm Mobile Manipulation','The Aloha Mini is a bimanual teleoperation robot for loco-manipulation research.','robots','Aloha Mini','雙臂移動機械人','Aloha Mini 是用於移動操作研究的雙臂遙控機械人平台。','aloha','robots/images/aloha-mini.webp','Robots','機械人平台'],
 ['Pupper V3','Pupper V3','Open-Source Quadruped','Pupper is a robot dog platform for experimenting with locomotion, RL control, and embedded AI.','robots','Pupper V3','開源四足機械人','Pupper 是用於步態控制、強化學習與嵌入式 AI 實驗的機械狗平台。','pupper','robots/images/pupper-v3.webp','Robots','機械人平台'],
 ['SO-101','SO-101','6-DOF Desktop Manipulator','A 6-DOF robot arm for leader-follower teleoperation and hands-on engineering education. It is also installed on the Aloha Mini.','robots','SO-101','六自由度機械臂','用於主從遙控與動手工程教學的六自由度機械臂，亦安裝於 Aloha Mini 上。','so101','robots/images/so101-arm.webp','Robots','機械人平台'],
 ['Open Duck','Open Duck Mini','Bipedal Locomotion','The Open Duck Mini is a robot platform for me and my students to practice basic assembling and soldering skills. It is very similar to the MicroDuck, just larger in size.','robots','Open Duck Mini','雙足步態機械人','Open Duck Mini 是讓我與學生練習基本組裝與焊接技能的機械人平台，與 MicroDuck 非常相似但體積較大。','openduck','robots/images/open-duck-mini.webp','Robots','機械人平台']
]
const eventStops=[
 // My Life & Events (research journeys + live Hong Kong robotics events via airb.hk)
 ['CERN','CERN','2024 · Underground Research','It was one of the best experiences in my life. It was a truly unforgettable experience to learn physics from the world’s largest particle accelerator and work on UAV radiation mapping and semiconductor detectors at CERN.','journey-cern','CERN','2024 · 暑期研究','這是我人生中最美好的經歷之一。能在全球最大的粒子加速器學習物理，並於 CERN 研究無人機輻射測繪與半導體探測器，實在難以忘懷。','cern/accelerator-tunnel.webp','My Life & Events','生活與活動','journey-cern'],
 ['Switzerland','Switzerland','2024 · Jungfraujoch','After doing research at CERN, I traveled around Switzerland to enjoy the best views on Earth and enjoy cheese fondue.','journey-cern','瑞士之旅','2024 · 少女峰','在 CERN 完成研究後，我環遊瑞士欣賞世上最美的風景，並品嚐芝士火鍋。','cern/jungfraujoch.webp','My Life & Events','生活與活動','journey-cern'],
 ['HKO','Hong Kong Observatory','2023 · Weather Balloon','During my work at HKO, I really enjoyed doing measurements in King’s Park and around Hong Kong for earthquake measurements outside of my main focus.','journey-hko','香港天文台','2023 · 探空氣球觀測','在香港天文台工作期間，除了主要研究外，我亦非常享受在京士柏及香港各地進行地震測量工作。','hko/weather-balloon.webp','My Life & Events','生活與活動','journey-hko'],
 ['AI Exhibition','AI Exhibition · Zero Carbon Park','2026 / 10 · CIC-Zero Carbon Park','It was an exhibition where I showcased most of the robots I built, including the ARGUS cockpit, Robot AR, Unitree Go2, and Aloha Mini.','awards','零碳天地 · AI 創科展','2026 / 10 · 九龍灣建造業零碳天地','在這場展覽中，我展示了大部分親手製作的機械人，包括 ARGUS 駕駛艙、Robot AR、Unitree Go2 及 Aloha Mini。','events/zero-carbon-park-ai-expo.webp','My Life & Events','生活與活動','journey-robohire','https://airb.hk/'],
 ['Robot Art Exhibition','Robot Art Exhibition · HK Arts Centre','2026 / 10 · Hong Kong Arts Centre','Unitree Go2 Pro performance at the Tradition & Intelligence art exhibition in Admiralty.','awards','香港藝術中心 · 機械狗演出','2026 / 10 · 金鐘香港藝術中心','《傳統與智能》展覽現場 Unitree Go2 Pro 演出。','events/hk-arts-centre-go2.webp','My Life & Events','生活與活動','journey-robohire','https://airb.hk/'],
 ['Party Show','Birthday Party Robot Show','2026 / 12 · Hong Kong Ballroom','Live Unitree Go2 Pro tricks paired with expressive Microduck Replica twins for family & kids guests.','awards','生日派對機械人演出','2026 / 12 · 香港私人宴會廳','Unitree Go2 Pro 現場表演配搭一對 Microduck 雙足機械鴨互動。','events/party-dec-2026-go2.webp','My Life & Events','生活與活動','journey-robohire','https://airb.hk/'],
 ['Property Go2','Smart Property Patrol · Go2','2026 / 09 · Commercial Property','Live outdoor autonomous patrol and real-time camera inspection demo with Unitree Go2.','awards','商業物業智能巡檢 · Go2','2026 / 09 · 香港商業物業','現場實測 Unitree Go2 戶外巡邏與實時影像巡檢。','events/real-estate-inspection-go2.webp','My Life & Events','生活與活動','journey-robohire','https://airb.hk/'],
 ['CAS Demo','Civil Aid Service · Go2 Demo','2026 / 03 · Civil Aid Service (CAS)','Hands-on Unitree Go2 Pro driving session and interactive demonstration for CAS youth and members.','awards','民安隊 · 機械狗操控體驗','2026 / 03 · 民眾安全服務隊','民安隊少年團及隊員親身操控 Go2 Pro 及近距離互動體驗。','events/cas-robot-dog-demo-blurred.webp','My Life & Events','生活與活動','journey-robohire','https://airb.hk/'],
 ['Robot Show','Robot Show · Lion Dance & Claw','2026 / 02 · Kiangsu & Chekiang Nursery','Lion-dance Unitree Go2 show paired with a hands-on SO-101 robotic arm candy-grabbing booth.','awards','蘇浙新春 · 醒獅狗及夾糖臂','2026 / 02 · 蘇浙幼兒園','醒獅 Go2 賀歲演出配搭 SO-101 機械臂互動夾糖遊戲攤位。','events/kns-lion-dance-go2.webp','My Life & Events','生活與活動','journey-robohire','https://airb.hk/'],
 ['HKU × EMSD','HKU × EMSD Exhibition','2025 · Bimanual Robotics','Demonstrating bimanual leader-arm teleoperation at the exhibition hosted at EMSD Headquarters.','journey-hku','港大 × 機電署展覽','2025 · 雙臂機械人示範','於機電工程署總部展覽現場展示雙臂主從遙控系統。','media/hku-exhibition.webp','My Life & Events','生活與活動','journey-hku'],
 // Teaching & Outreach (links to My Journey)
 ['HKU ENGG1101','HKU ENGG1101','2025 · Active Learning Teaching','Students learn about robot arms, 3D modeling & printing, Raspberry Pi, sensors, YOLO, AI & IoT to solve different engineering challenges in real life. I also hosted a Robot Arm competition and designed a robot arm and a YOLO tracker for the course.','journey-hku','港大 ENGG1101','2025 · 主動學習課堂','學生學習機械臂、3D 建模與打印、樹莓派、感測器、YOLO、AI 與物聯網來解決現實工程挑戰。我亦為課程舉辦機械臂比賽，並設計了機械臂與 YOLO 追蹤雲台。','media/hku-class-photo.webp','Teaching','教學與展示','journey-hku','roboarm-contest.html'],
 ['DDC Academy','DDC Satellite Science','2025 · CanSat & CubeSat','Guiding students through satellite mission planning, sensor integration, and prototype testing. At last they were able to help in building real satellites that were launched into orbit.','journey-ddc','DDC 衛星科學課程','2025 · 衛星任務教學','帶領學生完成衛星任務設計、感測器整合與原型測試，最終他們更參與製作並發射真實衛星進入軌道。','media/ddc-satellites-enhanced.webp','Teaching','教學與展示','journey-ddc'],
 ['ARGUS','ARGUS','2026 · Teleoperation Teaching & Demo','Mentoring and demonstrating the ARGUS dual-cockpit teleoperation system with my students at HKU Engineering. Thanks a lot to Dev, Elane, Joyce and Lucy for all the help!','work','ARGUS','2026 · 遙控機械人教學與示範','與我的港大工程學院學生一起指導及展示 ARGUS 雙駕駛艙遙控機械人系統。非常感謝 Dev、Elane、Joyce 和 Lucy 的幫忙！','argus-team.webp','Teaching','教學與展示','journey-hku','https://kelvinchan324.github.io/ARGUS-collaboration/'],
 ['Hackathon Judge','HKU Robotics Hackathon 2026','2026 · Judging Panel','Served on the Judging Panel for the Global Engineering Alliance / HKU Robotics Hackathon 2026 alongside HKU Faculty of Engineering professors and lecturers.','journey-hku','港大機械人黑客松 2026 評審','2026 · 評審團','擔任 Global Engineering Alliance / 港大 Robotics Hackathon 2026 評審團成員，與港大工程學院教授及講師共同評審參賽隊伍。','events/hku-robotics-hackathon-2026.jpg','Teaching','教學與展示','journey-hku','https://talented.hku.hk/robotics-hackathon-2026/'],
 // Awards & Competitions (placed after Journey / Life & Teaching)
 ['DeepTech 100','HKU DEEPTECH100','2026 · ARGUS Project','Presenting the ARGUS multi-robot telepresence cockpit at HKU DEEPTECH100.','awards','HKU DEEPTECH100','2026 · ARGUS 項目','於 HKU DEEPTECH100 展示 ARGUS 多機械人遙控系統。','awards/hku-deeptech100.webp','Awards','獎項與比賽','journey-robocps'],
 ['Meituan Challenge','Meituan Challenge','2025 · Creativity Champion','Creativity Category Champion at the Meituan Low-Altitude Economy Intelligent Flight Management Challenge.','awards','美團低空經濟挑戰賽','2025 · 創意組冠軍','憑空地協同機械人奪得美團低空經濟挑戰賽創意組冠軍。','awards/meituan-challenge.webp','Awards','獎項與比賽','journey-robocon'],
 ['USEL–ASMPT','USEL–ASMPT Award','2025 · Silver Award','Silver Award for student-initiated experiential learning robotics engineering with the HKUST team.','awards','USEL–ASMPT 科技獎','2025 · 銀獎','憑自主研發機械人項目獲得 USEL–ASMPT 科技獎銀獎。','awards/usel-asmpt-2025.webp','Awards','獎項與比賽','journey-robocon'],
 ['AERC','AERC Drone Racing','2025 · Honorary Mention','Competing in AERC Manual Drone Racing 2025 with the HKUST robotics competition team.','awards','AERC 無人機競速賽','2025 · 優異獎','代表科大機械人隊參與 2025 年 AERC 手動無人機競速賽。','awards/aerc-2025.webp','Awards','獎項與比賽','journey-robocon'],
 ['Robocon ’22','Hong Kong Robocon ’22','2022 · 1st Runner-up & Best Engineering','1st Runner-up and Best Engineering Award with the HKUST Robotics Team.','awards','全港大專生機械人大賽 2022','2022 · 亞軍及最佳工程獎','與科大機械人隊奪得 2022 年全港大專生機械人大賽亞軍及最佳工程獎。','awards/robocon-2022.webp','Awards','獎項與比賽','journey-robocon'],
 ['Robocon ’21','Hong Kong & ABU Robocon ’21','2021 · HK Champion & Best Design','Hong Kong Champion, Best Engineering Award, and ABU Robocon Best Design Award.','awards','全港及亞太機械人大賽 2021','2021 · 冠軍及最佳設計獎','奪得 2021 年全港冠軍、最佳工程獎及亞太區最佳設計獎。','awards/robocon-2021.webp','Awards','獎項與比賽','journey-robocon']
]
const zh=()=>document.documentElement.lang.startsWith('zh'), bi=(a,b)=>zh()?b:a
const tau=Math.PI*2,N=stops.length,step=tau/N,R=48,R_atom=25.5,Y_atom=2.2,R_space=69.3,Y_space=6.2
const modeMeta={
 projects:{list:projectStops,level:1,r:R_atom,y:Y_atom,offset:0,enter:['↙ Enter Atom','↙ 進入原子模型']},
 journey:{list:stops,level:2,r:R,y:0,offset:0,enter:['↙ Enter Accelerator','↙ 進入加速器']},
 awards:{list:eventStops,level:3,r:R_space,y:Y_space,offset:Math.PI/eventStops.length,enter:['↙ Enter Space','↙ 進入太空系統']}
}
const levelToMode=[null,'projects','journey','awards']
let mode='journey'
const modeIndex={projects:0,journey:0,awards:0}
const curList=()=>modeMeta[mode].list
const curN=()=>curList().length
const curStep=()=>tau/curN()
const curOffset=()=>modeMeta[mode].offset
const modM=(i,n=curN())=>(i%n+n)%n
const mod=i=>(i%N+N)%N, fmt=n=>String(n).padStart(2,'0')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let arrival=0,index=0,angle=0,trip=null,map=true,auto=false,nextAt=0,zoom=1,world
const nav=$('#waypoints'),markers=$('#markers'),chapter=$('#chapter'),chapterPair=$('#chapter-pair')
const pairStep=()=>mode==='awards'&&innerWidth>1020?2:1
stops.forEach((_,i)=>{
 const b=document.createElement('button')
 b.onclick=()=>enterMode('journey',i)
 markers.append(b)
})
const layers=[['About Me','關於我','about'],['My Projects','我的作品','robots'],['My Journey','我的經歷','journey'],['My Life & Awards','生活與獎項','awards']]
const sizes=[2.75,1.91,1.28,1]
let level=3,scale=1
const layerButtons=layers.map(([, ,id],i)=>{
 const b=document.createElement('button')
 b.onclick=()=>{
  if(levelToMode[i])enterMode(levelToMode[i],modeIndex[levelToMode[i]])
  else openPanel(id)
 }
 $('#layers').append(b)
 return b
})
function place(el,i,n,offset=0){
 const a=tau*i/n+offset
 el.style.left=50+50*Math.sin(a)+'%'
 el.style.top=50-50*Math.cos(a)+'%'
}
// Space system decorative orbital tracks, 3 color-coded section arcs & twinkling comets around My Life & Awards
const spaceTrack=document.createElement('div')
spaceTrack.className='space-orbits'
spaceTrack.setAttribute('aria-hidden','true')
spaceTrack.innerHTML='<svg class="space-arcs" viewBox="0 0 200 200"><circle class="arc-seg arc-life" cx="100" cy="100" r="99" pathLength="360" stroke-dasharray="174 186" stroke-dashoffset="-3" transform="rotate(-90 100 100)"/><circle class="arc-seg arc-teaching" cx="100" cy="100" r="99" pathLength="360" stroke-dasharray="66 294" stroke-dashoffset="-183" transform="rotate(-90 100 100)"/><circle class="arc-seg arc-awards" cx="100" cy="100" r="99" pathLength="360" stroke-dasharray="102 258" stroke-dashoffset="-255" transform="rotate(-90 100 100)"/></svg><i class="orbit-ring r1"></i><i class="orbit-ring r2"></i><i class="orbit-comet c1"></i><i class="orbit-comet c2"></i>'
$('#milestones').append(spaceTrack)
const secKey=s=>s[9]==='My Life & Events'?'life':s[9]==='Teaching'?'teaching':'awards'
eventStops.forEach((s,i)=>{
 const b=document.createElement('button'),img=new Image(),label=document.createElement('span')
 b.dataset.sec=secKey(s)
 img.src='assets/'+s[8];img.alt='';label.textContent=s[0];b.append(img,label)
 place(b,i,eventStops.length,Math.PI/eventStops.length)
 b.onclick=()=>enterMode('awards',i)
 $('#milestones').append(b)
})
$('#bio-link').onclick=()=>openPanel('about')
const topSim=$('#top-sim')
if(topSim)topSim.onclick=()=>{play(false);window.dispatchEvent(new CustomEvent('simulate-robot',{detail:'go2'}))}
const idPillBtn=$('#identity-pill')
if(idPillBtn)idPillBtn.onclick=()=>openPanel('about')
const guideMenu=$('#guide-menu')
document.addEventListener('click',e=>{if(guideMenu&&guideMenu.open&&!guideMenu.contains(e.target))guideMenu.open=false})
function paint(){
 host.dataset.level=level
 host.dataset.mode=mode
 layerButtons.forEach((b,i)=>{
  b.textContent=layers[i][zh()?1:0]
  b.setAttribute('aria-pressed',String(i===level))
 })
 $('#bio-link').textContent=bi('About Me','關於我')
 const idPill=$('#identity-pill')
 if(idPill)idPill.innerHTML=zh()
  ?'<span class="id-main"><b>機械人哲學碩士</b> · 港大 RoboCPS<i>✦</i>物理學士 · 副修天體物理</span><small class="id-sub">點擊瀏覽我的經歷、獎項、論文、機械人與生活</small>'
  :'<span class="id-main"><b>MPhil in Robotics</b> · HKU RoboCPS<i>✦</i>BSc Physics · Minor in Astrophysics</span><small class="id-sub">Click to view my full portfolio — Journey, Awards, Papers, Robots &amp; Life</small>'
 if(topSim)topSim.textContent=bi('Simulator','模擬器')
 if(backHome)backHome.textContent=bi('← Back to Home','← 返回主頁')
 if(guideMenu){
  const gl=guideMenu.querySelector('.guide-label'),gp=guideMenu.querySelector('.guide-panel')
  if(gl)gl.textContent=bi('How to use','使用指南')
  if(gp)gp.innerHTML=zh()
   ?'<h4>網站導覽</h4><ul><li><b>懸停各層軌道</b> — 預覽 <em>我的作品</em>（原子）、<em>我的經歷</em>（CERN 加速器）與 <em>生活與獎項</em>（太空）。</li><li><b>點擊軌道或節點</b> — 進入 3D 導覽，可用 <code>← / →</code> 箭頭或右側站點清單自由切換。</li><li><b>點擊關於我或 MPhil 標題</b> — 開啟完整個人檔案（經歷、獎項、論文、機械人與生活）。</li><li><b>點擊模擬器或機械人</b> — 在即時 3D 環境中互動操控機械人與 CAD 模型。</li><li><b>頂部欄</b> — 切換中英文、淺色 / 深色模式，或前往 ROBO-HIRE、GitHub 與 LinkedIn。</li></ul>'
   :'<h4>Explore This Site</h4><ul><li><b>Hover any ring</b> — Preview <em>My Projects</em> (Atom), <em>My Journey</em> (CERN LHC), or <em>My Life &amp; Awards</em> (Space).</li><li><b>Click a ring or node</b> — Enter the 3D tour. Use <code>← / →</code> arrows or the right-side list to jump stops.</li><li><b>Click About Me or the MPhil pill</b> — Open the full scrollable Explore portfolio.</li><li><b>Click Simulator or any robot</b> — Control &amp; test robots and CAD models in live 3D.</li><li><b>Top bar</b> — Switch language (EN / 繁中), Light / Dark mode, or visit ROBO-HIRE, GitHub &amp; LinkedIn.</li></ul>'
 }
 const list=curList(),count=list.length,i=modM(index,count),s=list[i],k=zh()?5:1
 chapter.innerHTML='<h2>'+s[k]+'</h2><p>'+s[k+2]+'</p><div class="chapter-actions"><button id="prev-stop" class="nav-arrow" aria-label="'+bi('Previous stop','上一站')+'">←</button><button id="go" class="nav-arrow" aria-label="'+bi('Next stop','下一站')+'">→</button></div>'
 $('#prev-stop').onclick=()=>go(index-pairStep())
 $('#go').onclick=()=>go(index+pairStep())
 const photo=document.createElement('button')
 photo.className='memory'+(mode==='awards'||(mode==='projects'&&!s[9].startsWith('robots/images/'))?' is-photo':mode==='projects'?' is-robot':'')
 const imgPath=mode==='journey'?'assets/'+memories[i]:mode==='awards'?'assets/'+s[8]:s[9]
 photo.innerHTML='<img src="'+imgPath+'" alt="'+s[k]+'">'
 const openDetail=()=>{
  if(mode==='awards'&&s[4]==='awards'){
   openPanel('awards')
   const card=document.querySelector('.award-photo-card img[src="assets/'+s[8]+'"]')?.closest('article')
   if(card)archive.scrollTop+=card.getBoundingClientRect().top-archive.getBoundingClientRect().top-66
  }else openPanel(s[4])
 }
 photo.onclick=openDetail
 chapter.prepend(photo)
 if(mode==='awards'&&s[12]){
  const ext=document.createElement('a')
  ext.href=s[12]
  if(/^https?:/.test(s[12])){ext.target='_blank';ext.rel='noopener noreferrer'}
  ext.textContent=s[12].includes('airb.hk')?'ROBO-HIRE ↗':s[12].includes('roboarm-contest')?'RoboArm Contest ↗':s[12].includes('talented.hku.hk')?'Hackathon Page ↗':'ARGUS Page ↗'
  chapter.querySelector('.chapter-actions').append(ext)
 }
 if(mode==='awards'&&s[11]){
  const jIdx=stops.findIndex(st=>st[4]===s[11])
  if(jIdx>=0){
   const jBtn=document.createElement('button')
   jBtn.type='button'
   jBtn.className='journey-jump'
   jBtn.textContent=bi('My Journey','我的經歷')+' · '+stops[jIdx][0]+' ↗'
   jBtn.onclick=e=>{e.stopPropagation();enterMode('journey',jIdx)}
   chapter.querySelector('.chapter-actions').append(jBtn)
  }
 }
 if(mode==='journey'&&s[4]==='journey-robohire'){
  const rhLink=document.createElement('a')
  rhLink.href='https://airb.hk/';rhLink.target='_blank';rhLink.rel='noopener noreferrer'
  rhLink.textContent='ROBO-HIRE ↗'
  chapter.querySelector('.chapter-actions').append(rhLink)
 }
 if(mode==='journey'&&s[4]==='journey-robocps'){
  const labLink=document.createElement('a')
  labLink.href='https://cps.hku.hk/';labLink.target='_blank';labLink.rel='noopener noreferrer'
  labLink.textContent=bi('RoboCPS Lab','RoboCPS 官網')+' ↗'
  chapter.querySelector('.chapter-actions').append(labLink)
 }
 if(mode==='projects'&&s[12]){
  const pLink=document.createElement('a')
  pLink.href=s[12]
  if(/^https?:/.test(s[12])){pLink.target='_blank';pLink.rel='noopener noreferrer'}
  if(s[12].endsWith('.f3d'))pLink.setAttribute('download','ENGG1101_Robot_Arm.f3d')
  pLink.textContent=s[12].includes('github.com/Kelvinchan324/YOLO_tracker')?'GitHub ↗':s[12].includes('roboarm-contest')?'Competition Page ↗':s[12].endsWith('.f3d')?'Download CAD (.f3d) ↓':'ARGUS Page ↗'
  chapter.querySelector('.chapter-actions').append(pLink)
 }
 if(mode==='projects'&&s[8]){
  const drive=document.createElement('button')
  drive.id='pilot-drive';drive.textContent=bi('Simulate','模擬')+' ↗'
  drive.onclick=()=>{play(false);window.dispatchEvent(new CustomEvent('simulate-robot',{detail:s[8]}))}
  chapter.querySelector('.chapter-actions').append(drive)
 }
 // Second side-by-side card in My Life & Awards (shows next stop i+1 on the right)
 if(chapterPair){
  if(mode==='awards'){
   const i2=modM(i+1,count),s2=list[i2]
   chapterPair.innerHTML='<h2>'+s2[k]+'</h2><p>'+s2[k+2]+'</p><div class="chapter-actions"></div>'
   const photo2=document.createElement('button')
   photo2.className='memory is-photo'
   photo2.innerHTML='<img src="assets/'+s2[8]+'" alt="'+s2[k]+'">'
   photo2.onclick=()=>{
    if(s2[4]==='awards'){
     openPanel('awards')
     const card=document.querySelector('.award-photo-card img[src="assets/'+s2[8]+'"]')?.closest('article')
     if(card)archive.scrollTop+=card.getBoundingClientRect().top-archive.getBoundingClientRect().top-66
    }else openPanel(s2[4])
   }
   chapterPair.prepend(photo2)
   const act2=chapterPair.querySelector('.chapter-actions')
   if(s2[12]){
    const ext2=document.createElement('a')
    ext2.href=s2[12]
    if(/^https?:/.test(s2[12])){ext2.target='_blank';ext2.rel='noopener noreferrer'}
    ext2.textContent=s2[12].includes('airb.hk')?'ROBO-HIRE ↗':s2[12].includes('roboarm-contest')?'RoboArm Contest ↗':s2[12].includes('talented.hku.hk')?'Hackathon Page ↗':'ARGUS Page ↗'
    act2.append(ext2)
   }
   if(s2[11]){
    const jIdx2=stops.findIndex(st=>st[4]===s2[11])
    if(jIdx2>=0){
     const jBtn2=document.createElement('button')
     jBtn2.type='button';jBtn2.className='journey-jump'
     jBtn2.textContent=bi('My Journey','我的經歷')+' · '+stops[jIdx2][0]+' ↗'
     jBtn2.onclick=e=>{e.stopPropagation();enterMode('journey',jIdx2)}
     act2.append(jBtn2)
    }
   }
  }else chapterPair.innerHTML=''
 }
 for(const a of document.querySelectorAll('.header a'))a.toggleAttribute('aria-current',a.hash===(map?'#ring':'#'+s[4]))
 // Rebuild bottom waypoint rail for the active mode (6 Projects / 9 Journey / 12 Life & Awards)
 nav.replaceChildren(...list.map((item,j)=>{
  const b=document.createElement('button')
  b.style.width=(100/count)+'%'
  b.textContent=mode==='journey'&&zh()?['機械人隊','天文台','科大','CERN','衛星','城大','港大教學','ROBO-HIRE','實驗室'][j]:item[0]
  b.setAttribute('aria-label',fmt(j+1)+' '+item[k])
  b.toggleAttribute('aria-current',i===j)
  if(i===j)b.setAttribute('aria-current','step')
  b.onclick=()=>go(j)
  return b
 }))
 Array.from(markers.children).forEach((b,j)=>{
  const labelText=zh()?['機械人隊','天文台','科大','CERN','衛星','城大','港大教學','ROBO-HIRE','實驗室'][j]:stops[j][0]
  const img=new Image(),label=document.createElement('span')
  place(b,j,N,Math.PI)
  img.src='assets/'+thumbnails[j];img.alt=''
  label.textContent=labelText
  b.replaceChildren(img,label)
  b.setAttribute('aria-label',fmt(j+1)+' '+stops[j][zh()?5:1])
  b.toggleAttribute('aria-current',mode==='journey'&&mod(index)===j)
  if(mode==='journey'&&mod(index)===j)b.setAttribute('aria-current','step')
 })
 const trackPath=$('#track-path')
 const pathHead=mode==='projects'?bi('My Projects','我的作品'):mode==='awards'?bi('My Life & Awards','生活與獎項'):bi('My Journey','我的經歷')
 trackPath.innerHTML='<div class="path-head">'+pathHead+'</div><div class="path-list"></div><button class="path-explore" type="button">'+bi('Explore','深入了解')+' ↗</button>'
 trackPath.querySelector('.path-explore').onclick=openDetail
 const pathList=trackPath.querySelector('.path-list')
 pathList.style.setProperty('--percent',((i+.5)/count*100)+'%')
 let lastGroup=null
 list.forEach((item,j)=>{
  const groupLabel=mode==='awards'?item[zh()?10:9]:mode==='projects'?item[zh()?11:10]:null
  if(groupLabel&&groupLabel!==lastGroup){
   lastGroup=groupLabel
   const div=document.createElement('div')
   div.className='path-group'
   div.textContent=groupLabel
   pathList.append(div)
  }
  const pBtn=document.createElement('button')
  const shortName=mode==='journey'&&zh()?['機械人隊','天文台','科大','CERN','衛星','城大','港大教學','ROBO-HIRE','實驗室'][j]:item[0]
  pBtn.innerHTML='<em>'+fmt(j+1)+'</em><span>'+shortName+'</span>'
  const isPairActive=mode==='awards'&&innerWidth>1020&&modM(i+1,count)===j
  pBtn.toggleAttribute('aria-current',i===j||isPairActive)
  if(i===j||isPairActive)pBtn.setAttribute('aria-current','step')
  pBtn.onclick=()=>go(j)
  pathList.append(pBtn)
 })
 nav.style.setProperty('--percent',((i+.5)/count*100)+'%')
 $('#pilot-name').textContent=mode==='projects'?'⚛  '+s[1]:mode==='awards'?'✦  '+s[1]:'⚡  '+bi('LHC Proton Beam','LHC 質子束')+' · '+s[0]
 $('#map-mode').textContent=bi('◎ Ring map','◎ 全景')
 $('#map-mode').setAttribute('aria-pressed',map)
 $('#travel').textContent=map?bi('Hover a track · Click to enter','懸停軌道 · 點擊進入'):bi('← Swipe to travel →','← 左右滑動探索 →')
 play(auto)
}
const archive=$('#archive'),welcome=$('#welcome')
document.body.append($('#lab'))
const pointer={x:innerWidth/2,y:innerHeight/2}
const trackCaption=$('#track-caption')
const trackCopy={
 projects:{tag:['11 PROJECTS','11 作品'],title:['My Projects','我的作品'],desc:['Robots, CAD designs, papers, and interactive 3D simulators.','我製作的機械人、CAD 設計、研究論文及互動 3D 模擬器。']},
 journey:{tag:['09 STOPS','09 站點'],title:['My Journey','我的經歷'],desc:['Labs, universities, and teams I have worked with.','我曾參與和工作的研究室、大學及團隊。']},
 awards:{tag:['20 PHOTOS · 3 SECTIONS','20 照片 · 三個分區'],title:['My Life & Awards','生活與獎項'],desc:['My research trips, live robot shows, teaching, and awards.','我的科研足跡、機械人現場演出、教學經歷與比賽獎項。']}
}
const secCopy={
 life:{tag:['MY LIFE & EVENTS · 10 PHOTOS','生活與活動 · 10 照片'],title:['My Life & Events','生活與活動'],desc:['Research trips at CERN & HKO, plus live Hong Kong robot shows.','CERN 與天文台科研足跡，以及香港機械人現場演出。']},
 teaching:{tag:['TEACHING · 04 PHOTOS','教學與展示 · 04 照片'],title:['Teaching','教學與展示'],desc:['Teaching engineering, robotics, satellite courses, and judging robotics hackathons.','指導學生學習工程、機械人與衛星設計課程，並擔任機械人黑客松評審。']},
 awards:{tag:['AWARDS · 06 PHOTOS','獎項與比賽 · 06 照片'],title:['Awards','獎項與比賽'],desc:['Robotics competition wins and technology awards.','機械人比賽佳績與科技獎項。']}
}
let hoverTrack=null,hoverSec=null
function setHoverTrack(next,sec=null){
 if(!map||level===0){next=null;sec=null}
 if(next!=='awards')sec=null
 if(next===hoverTrack&&sec===hoverSec)return
 hoverTrack=next;hoverSec=sec
 if(next){
  host.dataset.hover=next
  if(sec)host.dataset.sec=sec
  else delete host.dataset.sec
  const c=sec?secCopy[sec]:trackCopy[next],k=zh()?1:0
  trackCaption.innerHTML='<small>'+c.tag[k]+'</small><strong>'+c.title[k]+'</strong><p>'+c.desc[k]+'</p>'
 }else{
  delete host.dataset.hover
  delete host.dataset.sec
  trackCaption.innerHTML=''
 }
}
function angleToSec(deg){
 return deg<180?'life':deg<252?'teaching':'awards'
}
function detectTrack(e){
 if(!map||level===0||archive.open||$('#lab').open){setHoverTrack(null);return}
 const t=e.target
 if(t&&t.closest('.header,#flight,#portrait,#bio-link,#identity-pill,#guide-menu')){setHoverTrack(null);return}
 if(t&&t.closest('#inner-orbit')){setHoverTrack('projects');return}
 if(t&&t.closest('#markers')){setHoverTrack('journey');return}
 const mBtn=t&&t.closest('#milestones button')
 if(mBtn){setHoverTrack('awards',mBtn.dataset.sec||null);return}
 const lb=t&&t.closest('#layers button')
 if(lb){
  const idx=layerButtons.indexOf(lb)
  setHoverTrack(levelToMode[idx]||null);return
 }
 const rect=host.getBoundingClientRect()
 const cx=rect.left+rect.width/2,cy=rect.top+rect.height/2
 const dia=parseFloat(host.style.getPropertyValue('--diameter'))||Math.min(rect.height*.72,rect.width*.82)
 const rNorm=Math.hypot(e.clientX-cx,e.clientY-cy)/(dia/2)
 if(level>=3&&rNorm>=.85&&rNorm<=1.14){
  const deg=((Math.atan2(e.clientX-cx,cy-e.clientY)*180/Math.PI)+360)%360
  setHoverTrack('awards',angleToSec(deg))
 }else if(level>=2&&rNorm>=.55&&rNorm<=.82)setHoverTrack('journey')
 else if(level>=1&&rNorm>=.24&&rNorm<=.50)setHoverTrack('projects')
 else setHoverTrack(null)
}
window.addEventListener('pointermove',e=>{pointer.x=e.clientX;pointer.y=e.clientY;detectTrack(e)},{passive:true})
host.addEventListener('pointerleave',()=>setHoverTrack(null))
// Clicking directly on a hovered track in overview enters that 3D track immediately
host.addEventListener('click',e=>{
 if(!map||suppressClick||archive.open||$('#lab').open)return
 if(e.target.closest('button,a,.header,#flight,#layers,#guide-menu'))return
 if(!hoverTrack)return
 const rect=host.getBoundingClientRect()
 const cx=rect.left+rect.width/2,cy=rect.top+rect.height/2
 const clickAngle=(Math.atan2(e.clientX-cx,cy-e.clientY)+tau)%tau
 const m=hoverTrack,meta=modeMeta[m],count=meta.list.length
 const nearest=modM(Math.round((clickAngle-meta.offset)/(tau/count)),count)
 enterMode(m,nearest)
})
const orbit=$('#inner-orbit')
// Atomic orbital shells & electrons around the About Me nucleus (Projects = Atom)
const atomShells=document.createElement('div')
atomShells.className='atom-shells'
atomShells.setAttribute('aria-hidden','true')
atomShells.innerHTML='<span class="atom-ring r1"><i></i></span><span class="atom-ring r2"><i></i></span><span class="atom-ring r3"><i></i></span>'
orbit.append(atomShells)
const botStopIdx=id=>projectStops.findIndex(s=>s[8]===id)
const portraits=bots.map((id,i)=>{
 const key=document.createElement('button')
 key.title=names[i]
 key.setAttribute('aria-label',names[i]+' · simulator')
 key.style.left=50+49*Math.sin(tau*i/bots.length)+'%'
 key.style.top=50-49*Math.cos(tau*i/bots.length)+'%'
 key.onclick=()=>enterMode('projects',botStopIdx(id))
 orbit.append(key)
 return {key,yaw:0,pitch:0}
})
let zoomLevel=1,detailZoom=1,pinch=0,start=null,blocked=false,wheel=0,lastWheel=0
function closePanel(){
 if(archive.open)archive.close()
}
function openPanel(id){
 play(false)
 archive.classList.remove('papers-only')
 // Show ALL sections together on the same unified scrollable page
 for(const el of archive.children){
  if(el.matches('section,footer'))el.hidden=false
 }
 const item=document.getElementById(id)||document.getElementById('about')
 if(item&&item.matches('.journey-entry'))item.open=true
 if($('#selected-work-content')?.hidden)$('.selected-work-toggle')?.click()
 if(!archive.open)archive.showModal()
 requestAnimationFrame(()=>{
  if(!item||item.id==='about'){archive.scrollTop=0;return}
  archive.scrollTop+=item.getBoundingClientRect().top-archive.getBoundingClientRect().top-72
 })
}
$('#dismiss').onclick=closePanel
const backHome=$('#back-home')
if(backHome)backHome.onclick=()=>{closePanel();overview(3)}
archive.addEventListener('close',()=>archive.querySelectorAll('video').forEach(v=>v.pause()))
archive.onclick=e=>{if(e.target===archive)closePanel()}
function routeTo(id){
 closePanel()
 if(['ring','top','main',''].includes(id)){overview(3);return}
 if(id==='journey'){overview(2);return}
 if(id==='robots'){overview(1);return}
 if(id==='awards'){overview(3);return}
 if(['about','publications-title'].includes(id)){openPanel(id);return}
 const i=stops.findIndex(s=>s[4]===id||id==='morphspine'&&s[4]==='next-chapter')
 if(i>=0){play(false);enterMode('journey',i)}
 else openPanel(id)
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a||host.contains(a))return
 e.preventDefault()
 const id=a.hash.slice(1)
 if(archive.contains(a)&&!['top','ring','sectors'].includes(id))openPanel(id)
 else routeTo(id)
})
addEventListener('hashchange',()=>routeTo(location.hash.slice(1)))
addEventListener('ride-ring',()=>{closePanel();go(index+1)})
function play(value){
 auto=value;nextAt=performance.now()+6000
 $('#autoplay').textContent=auto?bi('Ⅱ Pause','Ⅱ 暫停'):bi('▶ Play','▶ 播放')
 $('#autoplay').setAttribute('aria-pressed',auto)
}
function enterMode(nextMode,target=modeIndex[nextMode]){
 if(trip){modeIndex[mode]=modM(trip.to);trip=null}
 mode=nextMode
 index=modM(target,curN())
 modeIndex[mode]=index
 angle=index*curStep()+curOffset()
 auto=true
 go(index)
}
function overview(nextLevel=modeMeta[mode].level){
 level=nextLevel
 play(false)
 if(trip){index=trip.to;modeIndex[mode]=modM(index);angle=index*curStep()+curOffset();trip=null}
 map=true;host.classList.add('overview');paint()
}
function go(target){
 setHoverTrack(null)
 level=modeMeta[mode].level
 const wasMap=map
 map=false;host.classList.remove('overview')
 if(trip){index=trip.to;trip=null}
 const count=curN(),st=curStep(),off=curOffset()
 let d=modM(target-index,count);if(d>count/2)d-=count
 if(!d||reduced.matches||!world||Math.abs(d)>pairStep()||wasMap){
  index+=d;modeIndex[mode]=modM(index,count);angle=index*st+off;arrival=performance.now();paint();return
 }
 trip={from:index,to:index+d,start:performance.now(),duration:mode==='journey'?5650:3200}
 paint()
 $('#travel').textContent=nav.children[modM(index,count)].textContent+' → '+nav.children[modM(index+d,count)].textContent
 const list=curList()
 $('#pilot-name').textContent=(mode==='journey'?'⚡  ':mode==='projects'?'⚛  ':'✦  ')+list[modM(index,count)][1]+' → '+list[modM(index+d,count)][1]
}
function advance(direction){
 if(trip||archive.open||$('#lab').open)return
 play(false)
 if(map){
  const m=levelToMode[level]||'journey'
  enterMode(m,modeIndex[m]);return
 }
 go(index+direction*pairStep())
}
function changeZoom(direction){
 play(false)
 if(!map){
  if(direction>0){detailZoom=1;overview(modeMeta[mode].level)}
  else detailZoom=Math.max(.68,detailZoom*.82)
  return
 }
 overview(Math.max(0,Math.min(3,level+direction)))
}
$('#zoom-in').onclick=()=>changeZoom(-1)
$('#zoom-out').onclick=()=>changeZoom(1)
$('#map-mode').onclick=()=>{
 if(map){const m=levelToMode[level]||'journey';enterMode(m,modeIndex[m])}
 else overview(modeMeta[mode].level)
}
$('#autoplay').onclick=()=>{
 play(!auto)
 if(auto&&!trip){
  if(map){const m=levelToMode[level]||'journey';enterMode(m,modeIndex[m])}
  else go(index+1)
 }
}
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
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})
 screen.append(renderer.domElement)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(41,1,.08,1600)
 scene.fog=new T.FogExp2(0x030816,.0012)
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 const light=new T.DirectionalLight(0xfff1dc,3.0)
 light.castShadow=true
 light.shadow.mapSize.set(1024,1024)
 Object.assign(light.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:95})
 light.shadow.normalBias=.025
 scene.add(light.target)
 scene.add(light,new T.HemisphereLight(0xbcd8ff,0x1d2b4d,1.55))
 // Soft radial star sprite (eliminates blocky square WebGL point stars)
 function makeStarSprite(){
  const c=document.createElement('canvas');c.width=c.height=64
  const g=c.getContext('2d')
  const gr=g.createRadialGradient(32,32,0,32,32,32)
  gr.addColorStop(0,'rgba(255,255,255,1)')
  gr.addColorStop(.2,'rgba(255,250,240,.88)')
  gr.addColorStop(.5,'rgba(180,220,255,.24)')
  gr.addColorStop(1,'rgba(0,0,0,0)')
  g.fillStyle=gr;g.fillRect(0,0,64,64)
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t
 }
 const starSprite=makeStarSprite()
 // Photorealistic deep-space sky dome with subtle Milky Way nebula clouds
 const sky=new T.Mesh(new T.SphereGeometry(1200,48,32),new T.ShaderMaterial({side:T.BackSide,
  vertexShader:'varying vec3 dir;void main(){dir=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 dir;
   float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
   float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
   void main(){
    float band=exp(-pow(dir.y*2.4+dir.x*.55,2.)*3.2);
    float n1=noise(dir*4.2),n2=noise(dir*9.5);
    float neb=smoothstep(.35,.88,n1*.65+n2*.35);
    vec3 base=vec3(.008,.015,.038);
    base+=vec3(.05,.09,.19)*neb*band;
    base+=vec3(.13,.06,.16)*smoothstep(.52,.92,n2)*band*.75;
    base+=vec3(.18,.11,.05)*smoothstep(.60,.95,n1)*band*.55;
    gl_FragColor=vec4(base,1.);
   }`}))
 scene.add(sky)
 const mat=(color,metalness=.1,roughness=.48)=>new T.MeshStandardMaterial({color,metalness,roughness,flatShading:false})
 const glow=color=>new T.MeshBasicMaterial({color})
 // Procedural concrete texture matching the CERN LHC tunnel walls & walkway
 function makeConcreteTexture(base='#7e8284',stripe=false){
  const c=document.createElement('canvas');c.width=512;c.height=512
  const g=c.getContext('2d')
  g.fillStyle=base;g.fillRect(0,0,512,512)
  let s=91;const r=()=>{s=s*16807%2147483647;return s/2147483647}
  for(let i=0;i<3600;i++){
   const v=Math.floor((r()-.5)*28)
   g.fillStyle=v>0?`rgba(255,255,255,${v/255})`:`rgba(0,0,0,${-v/220})`
   g.fillRect(r()*512,r()*512,2+r()*10,2+r()*10)
  }
  // Subtle poured-concrete panel seams
  g.strokeStyle='rgba(20,24,28,0.28)';g.lineWidth=3
  for(let x=0;x<512;x+=128){g.beginPath();g.moveTo(x,0);g.lineTo(x,512);g.stroke()}
  g.strokeStyle='rgba(255,255,255,0.12)';g.lineWidth=2
  for(let y=0;y<512;y+=128){g.beginPath();g.moveTo(0,y);g.lineTo(512,y);g.stroke()}
  if(stripe){
   g.fillStyle='rgba(25,28,32,0.22)';g.fillRect(0,0,512,95);g.fillRect(0,417,512,95)
  }
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;return t
 }
 const concreteFloorTex=makeConcreteTexture('#585d61',true);concreteFloorTex.repeat.set(96,2)
 const concreteWallTex=makeConcreteTexture('#8b8f90',false);concreteWallTex.repeat.set(72,2)
 const steel=mat(0x9aa4ad,.68,.34),darkSteel=mat(0x3a434c,.6,.45),lhcBlue=mat(0x1664c0,.36,.22),lhcFlange=mat(0x1b74d8,.40,.26)
 const concreteFloor=new T.MeshStandardMaterial({map:concreteFloorTex,roughness:.88,metalness:.05})
 const concreteWall=new T.MeshStandardMaterial({map:concreteWallTex,roughness:.92,metalness:.04,side:T.DoubleSide})
 const crateMat=mat(0xcfa014,.20,.50),pipeWhite=mat(0xd7dde2,.18,.38),ink=mat(0x112643,.2,.5),gold=mat(0xf2b705,.25,.35)
 const white=mat(0xebeff3,.1,.4),cyan=glow(0x78faff),amber=glow(0xffd24d),orangeBeacon=glow(0xff8c1a),fireRed=mat(0xc81e1e,.35,.3),ledWhite=glow(0xf7fbff)
 const blue=lhcBlue
 const box=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,24),cone=new T.ConeGeometry(1,1,11),sphere=new T.SphereGeometry(1,18,14)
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
 const rock=mat(0x405772),bark=mat(0x4b3626,.04,.92),spruceDark=mat(0x153626,.04,.86),spruceMid=mat(0x215037,.05,.82),spruceTip=mat(0x306b48,.05,.78)
 // 1. Swiss Alpine Terrain Island INSIDE the outermost track (r <= 68.5) — around & inside the CERN LHC accelerator
 const alpineR=68.5,radSegs=128,ringSegs=56
 const terrain=new T.BufferGeometry()
 const tPos=[],tCol=[],tIdx=[]
 function alpineHeight(x,z){
  const r=Math.hypot(x,z)
  const n=Math.sin(x*.066+Math.sin(z*.13))*Math.cos(z*.096)+.44*Math.sin(z*.29+x*.155)+.21*Math.cos(x*.55-z*.45)
  const lakeBasin=1-ease(clamp((r-24)/6))
  const outerSlope=ease(clamp((r-53)/15))
  const gentleRoll=Math.min(1,Math.abs(r-R)/14)*n*1.25*(1-outerSlope*.7)
  return -3.2-3.2*lakeBasin+gentleRoll-outerSlope*11.5
 }
 for(let ir=0;ir<=ringSegs;ir++){
  const r=alpineR*(ir/ringSegs)
  for(let ia=0;ia<=radSegs;ia++){
   const a=tau*(ia/radSegs),x=Math.sin(a)*r,z=Math.cos(a)*r,y=alpineHeight(x,z)
   tPos.push(x,y,z)
   const c=new T.Color(0x15251c).lerp(new T.Color(0x2e3b4c),clamp((y+2)/14)).lerp(new T.Color(0xcbd9ea),clamp((y-9+rand()*2.5)/5.5))
   c.multiplyScalar(.62+rand()*.32);tCol.push(c.r,c.g,c.b)
  }
 }
 const strideR=radSegs+1
 for(let ir=0;ir<ringSegs;ir++){
  for(let ia=0;ia<radSegs;ia++){
   const a=ir*strideR+ia,b=a+strideR,c=b+1,d=a+1
   tIdx.push(a,b,d,b,c,d)
  }
 }
 terrain.setAttribute('position',new T.Float32BufferAttribute(tPos,3))
 terrain.setAttribute('color',new T.Float32BufferAttribute(tCol,3))
 terrain.setIndex(tIdx)
 terrain.computeVertexNormals()
 mesh(terrain,new T.MeshStandardMaterial({vertexColors:true,roughness:.94,metalness:.04})).receiveShadow=true
 // Cinematic rippling dark-alpine reflective lake shader
 const waterUniforms={uTime:{value:0}}
 const water=mesh(new T.CircleGeometry(28.5,96),new T.ShaderMaterial({
  uniforms:waterUniforms,transparent:true,
  vertexShader:'varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:`varying vec2 vUv;varying vec3 vW;uniform float uTime;
   float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
   void main(){
    vec2 p=vW.xz*.35;
    float w1=n(p+vec2(uTime*.18,uTime*.12));
    float w2=n(p*2.3-vec2(uTime*.14,-uTime*.2));
    float rip=w1*.6+w2*.4;
    float r=length(vUv-.5)*2.;
    vec3 deep=vec3(.02,.06,.11),shore=vec3(.05,.12,.18);
    vec3 col=mix(deep,shore,smoothstep(.55,1.,r));
    col+=vec3(.12,.22,.36)*pow(rip,2.4)*.65;
    col+=vec3(.18,.48,.68)*exp(-pow(r/.28,2.))*(.32+.2*sin(uTime*1.8));
    gl_FragColor=vec4(col,.94);
   }`
 }))
 water.position.y=-3.55;water.rotation.x=-Math.PI/2
 // Realistic photorealistic alpha-mapped crossed-card Swiss alpine spruce trees (no geometric plastic cones!)
 function makePineTexture(){
  const c=document.createElement('canvas');c.width=256;c.height=256
  const g=c.getContext('2d')
  let s=137;const rr=()=>{s=s*16807%2147483647;return s/2147483647}
  // Dark organic trunk
  g.fillStyle='#2a1d14';g.fillRect(122,195,12,61)
  // Layered feathery evergreen boughs from bottom to top
  for(let row=0;row<26;row++){
   const t=row/25,y=218-t*196,halfW=(1-t*.92)*88+6
   const sprigs=Math.floor(14+(1-t)*24)
   for(let k=0;k<sprigs;k++){
    const u=(rr()-.5)*2,bx=128+u*halfW,by=y+(rr()-.5)*14+Math.abs(u)*10
    const len=8+rr()*14*(1-t*.45)
    const shade=Math.floor(18+t*26+rr()*22+(u>0?10:-6))
    g.strokeStyle=`rgb(${Math.floor(shade*.48)},${Math.floor(shade*1.12)},${Math.floor(shade*.72)})`
    g.lineWidth=1.5+rr()*2.2
    g.beginPath();g.moveTo(128+u*halfW*.45,y-3);g.lineTo(bx+(u>=0?len:-len)*.4,by+len*.45);g.stroke()
   }
  }
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
 }
 const pineTex=makePineTexture()
 const pineMat=new T.MeshStandardMaterial({map:pineTex,alphaTest:.38,transparent:false,side:T.DoubleSide,roughness:.88,metalness:.02})
 // Crossed X-card tree geometry (2 perpendicular planes merged into 1 single instanced draw call!)
 const pA=new T.PlaneGeometry(1,1),pB=new T.PlaneGeometry(1,1);pB.rotateY(Math.PI/2)
 const posA=pA.attributes.position.array,posB=pB.attributes.position.array
 const uvA=pA.attributes.uv.array,uvB=pB.attributes.uv.array
 const nrmA=pA.attributes.normal.array,nrmB=pB.attributes.normal.array
 const idxA=pA.index.array,idxB=pB.index.array
 const pineGeo=new T.BufferGeometry()
 const mPos=new Float32Array(posA.length+posB.length);mPos.set(posA,0);mPos.set(posB,posA.length)
 const mUv=new Float32Array(uvA.length+uvB.length);mUv.set(uvA,0);mUv.set(uvB,uvA.length)
 const mNrm=new Float32Array(nrmA.length+nrmB.length);mNrm.set(nrmA,0);mNrm.set(nrmB,nrmA.length)
 const mIdx=[];for(const v of idxA)mIdx.push(v);for(const v of idxB)mIdx.push(v+4)
 pineGeo.setAttribute('position',new T.BufferAttribute(mPos,3))
 pineGeo.setAttribute('uv',new T.BufferAttribute(mUv,2))
 pineGeo.setAttribute('normal',new T.BufferAttribute(mNrm,3))
 pineGeo.setIndex(mIdx);pineGeo.translate(0,.5,0)
 // Keep alpine spruce trees cleanly in the inner lakeside valley (inside the CERN ring) so the outer edge opens straight onto stars & space
 for(let i=0;i<1150;i++){
  const a=rand()*tau
  const r=29.2+rand()*10.2
  const p=polar(a,r),y=alpineHeight(p.x,p.z),h=1.2+rand()*2.2
  if(Math.abs(Math.sin(a*4))<.18)continue
  put(pineGeo,pineMat,polar(a,r,y-.18),h*.72,h,h*.72,rand()*tau,(rand()-.5)*.06)
 }
 // 2. Deep-Space Photorealistic Astrophysics Backdrop OUTSIDE the outermost track (r > 68.5)
 const nebulaUniforms={uTime:{value:0}}
 const cosmicFloor=mesh(new T.PlaneGeometry(960,960,1,1),new T.ShaderMaterial({
  uniforms:nebulaUniforms,
  vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 vUv;uniform float uTime;
   float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
   float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n2(p);p=p*2.04+vec2(1.7,9.2);a*=.5;}return v;}
   void main(){
    vec2 p=(vUv-.5)*2.;
    float band=exp(-pow((p.x*.58+p.y*.82)*2.6,2.));
    float f1=fbm(p*3.2+vec2(uTime*.004,0.));
    float f2=fbm(p*6.8-vec2(0.,uTime*.003));
    float dust=smoothstep(.32,.86,f1*.6+f2*.4);
    vec3 c=vec3(.008,.014,.032);
    c+=vec3(.035,.085,.19)*dust*(.55+band*.85);
    c+=vec3(.13,.045,.17)*smoothstep(.46,.88,f2)*band*.75;
    c+=vec3(.22,.12,.045)*smoothstep(.56,.92,f1*f2*1.9)*band*1.05;
    c*=1.-.42*smoothstep(.55,.85,fbm(p*5.1+3.4))*band;
    gl_FragColor=vec4(c,1.);
   }`
 }))
 cosmicFloor.rotation.x=-Math.PI/2;cosmicFloor.position.y=-22
 // Luminous celestial horizon rings bridging the accelerator rim into open deep space (completely unobstructed view of stars & cosmos)
 const gridGroup=new T.Group();gridGroup.position.y=-3.8;scene.add(gridGroup)
 for(const [gr,col,op] of [[58.5,0x66c8ff,.18],[64.0,0x8c82d8,.16],[69.3,0xffd782,.20],[82,0x7868aa,.12]]){
  const gRing=mesh(new T.TorusGeometry(gr,.07,6,180),new T.MeshBasicMaterial({color:col,transparent:true,opacity:op}),gridGroup)
  gRing.rotation.x=Math.PI/2
 }
 // 3. Photorealistic Interstellar Gargantua-Style BLACK HOLE (Pitch-Black Event Horizon + Fibrous Fiery Accretion Disk + Lensed Einstein Arch)
 const blackHole=new T.Group()
 blackHole.position.set(-66,-4,-60)
 scene.add(blackHole)
 const bhHorizon=mesh(new T.SphereGeometry(6.2,48,36),new T.MeshBasicMaterial({color:0x000000,fog:false}),blackHole)
 bhHorizon.renderOrder=1
 const bhPhotonRing=mesh(new T.TorusGeometry(6.32,.14,12,128),new T.MeshBasicMaterial({color:0xfff2cf,fog:false,transparent:true,opacity:.92}),blackHole)
 bhPhotonRing.rotation.x=Math.PI/2.15
 const bhDiskMat=new T.ShaderMaterial({
  uniforms:nebulaUniforms,transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending,fog:false,
  vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 vUv;uniform float uTime;
   float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
   void main(){
    vec2 p=(vUv-.5)*2.;
    float r=length(p);
    if(r<.23||r>1.)discard;
    float a=atan(p.y,p.x);
    float s1=n(vec2(r*18.,a*4.+r*16.-uTime*1.65));
    float s2=n(vec2(r*36.,a*8.-r*22.-uTime*2.4));
    float filaments=pow(clamp(s1*.62+s2*.38,0.,1.),1.35);
    float inner=smoothstep(.23,.28,r)*exp(-(r-.26)*4.8);
    float doppler=.68+.46*cos(a+.7);
    vec3 fire=mix(vec3(1.15,.26,.02),vec3(1.65,.78,.18),clamp(filaments*1.35,0.,1.));
    vec3 col=mix(fire,vec3(2.3,1.95,1.35),clamp(inner*1.5+filaments*.35,0.,1.));
    float alpha=inner*(.55+.82*filaments)*doppler*(1.-smoothstep(.76,1.,r));
    gl_FragColor=vec4(col*1.35,clamp(alpha,0.,1.));
   }`
 })
 const bhDisk=mesh(new T.PlaneGeometry(54,54),bhDiskMat,blackHole)
 bhDisk.rotation.x=-Math.PI/2.55;bhDisk.rotation.z=.28;bhDisk.renderOrder=2
 // Camera-facing gravitationally lensed upper/lower Einstein ring & razor-sharp pitch-black shadow silhouette
 const bhLensedMat=new T.ShaderMaterial({
  uniforms:nebulaUniforms,transparent:true,side:T.DoubleSide,depthWrite:false,fog:false,
  vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 vUv;uniform float uTime;
   float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
   void main(){
    vec2 p=(vUv-.5)*2.;
    float r=length(p);
    if(r>1.)discard;
    if(r<.355){gl_FragColor=vec4(0.,0.,0.,1.);return;}
    float a=atan(p.y,p.x);
    float swirl=n(vec2(r*20.,a*6.-uTime*1.35));
    float photonRing=exp(-pow((r-.38)/.026,2.))*1.45;
    float innerArch=exp(-pow((r-.47)/.068,2.))*(.55+.55*swirl);
    float outerLens=exp(-pow((r-.72)/.055,2.))*.36;
    vec3 c1=vec3(2.3,1.95,1.35)*photonRing;
    vec3 c2=mix(vec3(1.25,.42,.06),vec3(1.85,1.25,.62),swirl)*innerArch;
    vec3 c3=mix(vec3(.32,.56,1.05),vec3(1.15,.52,.16),abs(sin(a)))*outerLens;
    vec3 col=c1+c2+c3;
    float alpha=clamp(photonRing+innerArch*.85+outerLens,0.,1.)*(1.-smoothstep(.86,1.,r));
    gl_FragColor=vec4(col,alpha);
   }`
 })
 const bhLensedHalo=mesh(new T.PlaneGeometry(36,36),bhLensedMat,blackHole)
 bhLensedHalo.renderOrder=1
 // Animated 3D shooting stars / meteors streaking across the outer deep-space cosmos
 const meteors=Array.from({length:6},(_,i)=>{
  const m=mesh(new T.PlaneGeometry(14,.32),new T.MeshBasicMaterial({color:i%2?0xfff1cc:0x9ceeff,transparent:true,opacity:0,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}))
  m.rotation.x=-Math.PI/2
  return {mesh:m,phase:i*1.73,speed:.32+(i%3)*.11,ang:i*1.05,rad:82+i*10}
 })
 // 4. Photorealistic Spiral Galaxy (2,200 logarithmic spiral-arm stars + luminous golden bulge)
 const galaxyGroup=new T.Group()
 galaxyGroup.position.set(78,-10,58)
 galaxyGroup.rotation.x=.42;galaxyGroup.rotation.z=-.25
 scene.add(galaxyGroup)
 const galCount=2200,galPos=new Float32Array(galCount*3),galCol=new Float32Array(galCount*3)
 const gCoreC=new T.Color(0xffe7b8),gArmC=new T.Color(0x7cc8ff),gH2C=new T.Color(0xd88cff)
 for(let i=0;i<galCount;i++){
  const arm=i%4,dist=Math.pow(rand(),1.65)*30
  const spin=dist*.28+arm*(Math.PI/2)+(rand()-.5)*(.45+dist*.02)
  galPos[i*3]=Math.cos(spin)*dist
  galPos[i*3+1]=(rand()-.5)*1.4*Math.exp(-dist/14)
  galPos[i*3+2]=Math.sin(spin)*dist
  const col=gCoreC.clone().lerp(i%7===0?gH2C:gArmC,clamp(dist/24))
  galCol[i*3]=col.r;galCol[i*3+1]=col.g;galCol[i*3+2]=col.b
 }
 const galGeo=new T.BufferGeometry()
 galGeo.setAttribute('position',new T.BufferAttribute(galPos,3))
 galGeo.setAttribute('color',new T.BufferAttribute(galCol,3))
 galaxyGroup.add(new T.Points(galGeo,new T.PointsMaterial({size:1.55,map:starSprite,vertexColors:true,transparent:true,opacity:.92,blending:T.AdditiveBlending,depthWrite:false})))
 const galCore=mesh(new T.SphereGeometry(2.4,20,16),new T.MeshBasicMaterial({color:0xfff0cc,transparent:true,opacity:.68,blending:T.AdditiveBlending}),galaxyGroup)
 galCore.scale.set(1.4,.45,1.4)
 // 5. Relativistic Pulsar / Neutron Star with twin polar magnetic jets
 const pulsar=new T.Group()
 pulsar.position.set(76,-6,-56)
 scene.add(pulsar)
 mesh(new T.SphereGeometry(1.45,20,16),new T.MeshBasicMaterial({color:0xe8fbff}),pulsar)
 mesh(new T.SphereGeometry(2.8,20,16),new T.MeshBasicMaterial({color:0x5ce2ff,transparent:true,opacity:.32,blending:T.AdditiveBlending}),pulsar)
 const jetMat=new T.MeshBasicMaterial({color:0x78f4ff,transparent:true,opacity:.38,blending:T.AdditiveBlending,side:T.DoubleSide,depthWrite:false})
 const jetTop=mesh(new T.ConeGeometry(2.4,22,20,1,true),jetMat,pulsar);jetTop.position.y=11;jetTop.rotation.x=Math.PI
 const jetBot=mesh(new T.ConeGeometry(2.4,22,20,1,true),jetMat,pulsar);jetBot.position.y=-11
 // 6. Procedural Banded Gas Giant (Saturn-like with realistic atmospheric bands & Cassini ring gap)
 function makeGasGiantTexture(){
  const c=document.createElement('canvas');c.width=512;c.height=256
  const g=c.getContext('2d')
  const bands=['#3d2e26','#c8a273','#e6cfa8','#a8784e','#d9ba8c','#7f583a','#ebd7b5','#b4875a','#4e3a2c']
  const grad=g.createLinearGradient(0,0,0,256)
  bands.forEach((col,idx)=>grad.addColorStop(idx/(bands.length-1),col))
  g.fillStyle=grad;g.fillRect(0,0,512,256)
  for(let i=0;i<60;i++){
   g.fillStyle=`rgba(255,245,225,${.04+rand()*.08})`
   g.fillRect(0,rand()*256,512,1+rand()*5)
  }
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t
 }
 const gasGiant=new T.Group()
 gasGiant.position.set(-68,-7,54)
 scene.add(gasGiant)
 mesh(new T.SphereGeometry(4.8,36,28),new T.MeshStandardMaterial({map:makeGasGiantTexture(),roughness:.68,metalness:.05}),gasGiant)
 const ggAtmo=mesh(new T.SphereGeometry(5.35,32,24),new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.BackSide,
  vertexShader:'varying vec3 vN;varying vec3 vV;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
  fragmentShader:'varying vec3 vN;varying vec3 vV;void main(){float f=pow(clamp(1.-abs(dot(vN,vV)),0.,1.),3.2);gl_FragColor=vec4(vec3(1.1,.82,.52),f*.75);}'
 }),gasGiant)
 const ggRingMat=new T.ShaderMaterial({
  transparent:true,side:T.DoubleSide,depthWrite:false,
  vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 vUv;
   void main(){
    vec2 p=(vUv-.5)*2.;float r=length(p);
    if(r<.50||r>1.)discard;
    float bands=.6+.22*sin(r*68.)+.14*sin(r*145.);
    float cassini=1.-.88*exp(-pow((r-.78)/.024,2.));
    float edge=smoothstep(.50,.56,r)*(1.-smoothstep(.92,1.,r));
    vec3 col=mix(vec3(.58,.46,.34),vec3(.92,.82,.66),clamp(bands,0.,1.));
    gl_FragColor=vec4(col,clamp(edge*cassini*(.48+.28*bands),0.,.78));
   }`
 })
 const ggRing=mesh(new T.PlaneGeometry(24,24),ggRingMat,gasGiant)
 ggRing.rotation.x=Math.PI/2.55;ggRing.rotation.y=.28
 // 7. Deep Pinpoint Starfield (2,600 crisp stars across the full cosmos)
 const bgStarN=2600,bgStarPos=new Float32Array(bgStarN*3),bgStarCol=new Float32Array(bgStarN*3)
 const bgPal=[new T.Color(0xffffff),new T.Color(0xc2dcff),new T.Color(0xffe7bd),new T.Color(0xffc796),new T.Color(0xdcc2ff)]
 for(let i=0;i<bgStarN;i++){
  const a=rand()*tau,r=70+rand()*300,y=-19+rand()*150
  bgStarPos[i*3]=Math.sin(a)*r;bgStarPos[i*3+1]=y;bgStarPos[i*3+2]=Math.cos(a)*r
  const col=bgPal[Math.floor(rand()*bgPal.length)]
  bgStarCol[i*3]=col.r;bgStarCol[i*3+1]=col.g;bgStarCol[i*3+2]=col.b
 }
 const bgStarGeo=new T.BufferGeometry()
 bgStarGeo.setAttribute('position',new T.BufferAttribute(bgStarPos,3))
 bgStarGeo.setAttribute('color',new T.BufferAttribute(bgStarCol,3))
 const bgStars=new T.Points(bgStarGeo,new T.PointsMaterial({size:2.1,map:starSprite,vertexColors:true,transparent:true,opacity:.95,blending:T.AdditiveBlending,depthWrite:false}))
 scene.add(bgStars)
 // Radial access tunnels and service roads leading to the central detector.
 for(let i=0;i<N;i++){
  const a=i*step
  put(box,rock,polar(a,38,-2.6),2,.55,20,a)
  put(box,steel,polar(a,38,-2.26),.065,.05,20,a)
 }
 // Photo-accurate CERN LHC tunnel: concrete walkway with white center stripe, glossy blue cryostat dipoles on the inner side, overhead steel ducts, cable trays & LED lights.
 const deck=mesh(new T.RingGeometry(R-3.8,R+2.15,240),concreteFloor)
 deck.receiveShadow=true;deck.rotation.x=-Math.PI/2
 // Crisp white painted center line along the concrete walkway (as in the CERN tunnel photo)
 const centerLine=mesh(new T.RingGeometry(R+.06,R+.22,240),new T.MeshBasicMaterial({color:0xf4f7fa}))
 centerLine.rotation.x=-Math.PI/2;centerLine.position.y=.014
 // Outer concrete curb & low safety rail
 loop(R+2.12,.14,.14,darkSteel)
 loop(R+2.12,.015,.035,cyan)
 // Yellow alignment stripe along the glossy blue LHC dipole magnet + cryogenic QRL line behind it
 loop(R-1.17,1.24,.032,gold)
 loop(R-3.02,1.18,.34,pipeWhite)
 loop(R-3.02,1.72,.14,steel)
 // Curved poured-concrete inner tunnel wall (cutaway on the outer camera side so the view into the tunnel stays unobstructed)
 const tunnelGroup=new T.Group();scene.add(tunnelGroup)
 const wallCurve=new T.TorusGeometry(R-3.85,.12,6,180)
 wallCurve.rotateX(Math.PI/2)
 const wallGeo=new T.CylinderGeometry(R-3.75,R-3.75,4.15,180,1,true)
 const innerWall=mesh(wallGeo,concreteWall,tunnelGroup)
 innerWall.position.y=2.05;innerWall.receiveShadow=true
 // Overhead tunnel roof infrastructure (stainless ducts, cable trays & linear LED strip lights — visible in walkthrough, hidden in top-down map)
 const tunnelRoof=new T.Group();scene.add(tunnelRoof)
 for(const [rPipe,yPipe,rad] of [[R-2.75,3.85,.24],[R-2.05,4.08,.28],[R-1.2,4.18,.26],[R-.3,3.95,.16]]){
  const p=mesh(new T.TorusGeometry(rPipe,rad,10,160),steel,tunnelRoof)
  p.rotation.x=Math.PI/2;p.position.y=yPipe
 }
 for(const rTray of [R-1.6,R-.55]){
  const tray=mesh(new T.TorusGeometry(rTray,.055,6,160),darkSteel,tunnelRoof)
  tray.rotation.x=Math.PI/2;tray.position.y=3.55
 }
 // Segmented glossy CERN blue LHC dipole cryostats with bolted flange collars, lifting lugs & support cradles
 const segs=120
 for(let i=0;i<segs;i++){
  const a=tau*i/segs,segLen=(R-1.95)*tau/segs-.12
  // Main glossy blue LHC dipole cryostat sitting beside the concrete walkway
  put(cyl,lhcBlue,polar(a,R-1.95,1.22),.74,segLen,.74,a+Math.PI/2,Math.PI/2)
  // Raised bolted flange collar & top lifting lugs at every segment joint
  const ja=a+tau/(segs*2)
  put(cyl,lhcFlange,polar(ja,R-1.95,1.22),.85,.16,.85,ja+Math.PI/2,Math.PI/2)
  put(box,lhcFlange,polar(ja,R-1.72,2.02),.18,.22,.16,ja)
  put(box,lhcFlange,polar(ja,R-2.18,2.02),.18,.22,.16,ja)
  // Steel support jacks underneath the dipole
  put(box,darkSteel,polar(a,R-1.95,.28),.44,.56,.44,a)
  // Instrumentation crates tucked beneath every 3rd dipole (like A1102 in the photo)
  if(i%3===1)put(box,crateMat,polar(a,R-1.88,.34),.68,.54,.82,a)
  // Concrete tunnel support ribs & overhead LED lighting fixtures
  if(i%2===0){
   put(box,darkSteel,polar(a,R-3.65,2.05),.14,4.1,.16,a)
   const led=mesh(new T.BoxGeometry(.16,.07,1.25),ledWhite,tunnelRoof)
   led.position.copy(polar(a,R-1.05,3.52));led.rotation.y=a+Math.PI/2
   const rib=mesh(new T.BoxGeometry(3.8,.12,.14),darkSteel,tunnelRoof)
   rib.position.copy(polar(a,R-1.85,4.18));rib.rotation.y=a+Math.PI/2
  }
  // Warm orange tunnel emergency beacons & red fire extinguishers along the curved concrete wall (skipping station signs & logo plaques)
  if(i%6===0){
   const angDiff=(u,v)=>{const d=Math.abs(((u-v+Math.PI)%tau+tau)%tau-Math.PI);return d}
   let blocked=false
   for(let k=0;k<N;k++){
    if(angDiff(a,k*step-.015)<.13||angDiff(a,k*step-.29)<.13){blocked=true;break}
   }
   if(!blocked){
    put(sphere,orangeBeacon,polar(a,R-3.64,2.28),.13,.13,.13)
    put(cyl,fireRed,polar(a,R-3.62,1.38),.12,.52,.12)
   }
  }
  // Sub-deck concrete viaduct piers supporting the tunnel ring over the alpine terrain
  if(i%3===0){
   put(box,darkSteel,polar(a,R-1,-2.2),1.1,4.2,5.6,a)
  }
 }
 // Station arrival pads, sector RF collars, gantry signs & organization logo plaques
 const hoop=new T.TorusGeometry(2.62,.22,8,14)
 for(let i=0;i<N;i++){
  const a=i*step,b=a-.157
  for(let j=-1;j<=1;j++){
   const q=b+j*.014
   put(hoop,j===0?steel:darkSteel,polar(q,R-.8,1.55),1,1,1,q+Math.PI/2)
  }
  put(cyl,darkSteel,polar(a,R,-.14),2.05,.24,2.05)
  const pad=mesh(new T.TorusGeometry(1.92,.04,8,64),cyan)
  pad.rotation.x=Math.PI/2;pad.position.copy(polar(a,R,.028))
  // Realistic metallic cryogenic jumper / control cabinet alcove behind the concrete wall
  for(let j=0;j<3;j++){
   const q=a+.018+j*.024,r=R-4.8-j*.25,h=2.4+j*.4
   put(box,darkSteel,polar(q,r,h/2-.2),.95,h,.95,q)
   put(box,steel,polar(q,r,h-.15),1.02,.18,1.02,q)
  }
  const pa=a-.29
  const logoCard=mesh(new T.PlaneGeometry(4.2,3),new T.MeshBasicMaterial({color:0xffffff}))
  logoCard.position.copy(polar(pa,R-3.35,2.35))
  logoCard.rotation.y=pa
  const panel=mesh(new T.PlaneGeometry(3.4,2.35),new T.MeshBasicMaterial({transparent:true}))
  const image=new T.TextureLoader().load('assets/'+memories[i],tex=>{
   const ratio=tex.image.width/tex.image.height
   const boxRatio=3.4/2.35
   if(ratio>boxRatio)panel.scale.set(1,boxRatio/ratio,1)
   else panel.scale.set(ratio/boxRatio,1,1)
   panel.material.map=tex
   panel.material.needsUpdate=true
  })
  image.colorSpace=T.SRGBColorSpace
  panel.position.copy(polar(pa,R-3.3,2.35))
  panel.rotation.y=pa
  put(box,darkSteel,polar(pa,R-3.42,2.35),4.42,3.22,.13,pa)
  put(box,cyan,polar(pa,R-3.34,.78),4.4,.065,.08,pa)
  put(box,steel,polar(pa,R-3.42,.45),.2,1.1,.2,pa)
  const sign=document.createElement('canvas');sign.width=768;sign.height=144
  const ctx=sign.getContext('2d')
  ctx.fillStyle='#0c1b2e';ctx.fillRect(0,0,768,144)
  ctx.fillStyle='#1b74d8';ctx.fillRect(0,0,16,144)
  ctx.fillStyle='#75faff';ctx.font='bold 68px Arial';ctx.fillText(fmt(i+1),42,96)
  ctx.fillStyle='white';ctx.fillText(stops[i][0].toUpperCase(),176,96,560)
  const tex=new T.CanvasTexture(sign);tex.colorSpace=T.SRGBColorSpace
  const board=mesh(new T.PlaneGeometry(3.45,.65),new T.MeshBasicMaterial({map:tex}))
  board.position.copy(polar(a-.015,R-3.52,2.78));board.rotation.y=a
  for(const s of [-1,1])put(box,steel,polar(a-.015+s*.034,R-3.58,1.55),.08,2.6,.08,a)
 }
 for(const [g,group] of batches)for(const [m,matrices] of group){
  const o=new T.InstancedMesh(g,m,matrices.length)
  if(g===cone||g===box)o.castShadow=true
  matrices.forEach((v,i)=>o.setMatrixAt(i,v));scene.add(o)
 }
 // Central CMS/ATLAS-style High-Energy Particle Detector Cutaway (photographic CMS texture + 3D silver-foil tracker, crimson calorimeter, steel yoke & green frame)
 const cmsGreen=mat(0x5ea832,.55,.32),cmsRed=mat(0xa62024,.42,.38),cmsFoil=mat(0xe4ecf4,.94,.12)
 const cmsTex=new T.TextureLoader().load('assets/cms-detector.webp')
 cmsTex.colorSpace=T.SRGBColorSpace
 const cmsFloor=mesh(new T.CircleGeometry(7.25,64),new T.MeshStandardMaterial({map:cmsTex,roughness:.45,metalness:.35}))
 cmsFloor.rotation.x=-Math.PI/2;cmsFloor.position.y=-2.32
 loop(7.25,-2.15,.34,cmsGreen)
 loop(6.35,-2.25,.42,cmsRed)
 loop(5.2,-2.18,.34,steel)
 loop(3.95,-2.12,.26,cmsFoil)
 loop(5.7,-1.88,.055,cyan)
 for(let k=0;k<8;k++){
  const ka=tau*k/8
  const plate=mesh(new T.BoxGeometry(1.55,.24,2.1),steel)
  plate.position.copy(polar(ka,5.95,-2.02));plate.rotation.y=ka
 }
 const beamPipe=mesh(new T.CylinderGeometry(.68,.68,3.6,28),cmsFoil)
 beamPipe.position.y=-1.45
 const kaptonBand=mesh(new T.CylinderGeometry(.71,.71,.24,28),gold)
 kaptonBand.position.y=-.45
 const core=mesh(new T.IcosahedronGeometry(1.45,1),new T.MeshBasicMaterial({wireframe:true,color:0x98ffff,transparent:true,opacity:.45}))
 core.position.y=-.45
 // Projects layer: 3D Atom orbital shells, central nucleus & 6 robot electron stations
 const atomGroup=new T.Group()
 atomGroup.position.y=Y_atom
 scene.add(atomGroup)
 const atomRadius=R_atom
 const atomRings=[]
 const atomElectrons=[]
 const atomColors=[0x78faff,0x5ec8ff,0xb0ffff]
 // Central glowing Nucleus (About Me core) visible inside the Atom walkthrough
 const nucleusMesh=mesh(new T.IcosahedronGeometry(3.1,2),new T.MeshStandardMaterial({color:0x78faff,emissive:0x1ba8d8,emissiveIntensity:.9,roughness:.25,metalness:.2,wireframe:true}),atomGroup)
 const nucleusInner=mesh(new T.SphereGeometry(2.05,24,18),new T.MeshStandardMaterial({color:0xdfffff,emissive:0x4ceaff,emissiveIntensity:.85,roughness:.2}),atomGroup)
 for(let i=0;i<3;i++){
  const pivot=new T.Group()
  pivot.rotation.y=i*Math.PI/3
  pivot.rotation.x=.22
  const shell=mesh(new T.TorusGeometry(atomRadius,.14,10,128),new T.MeshBasicMaterial({color:atomColors[i],transparent:true,opacity:.62}),pivot)
  shell.rotation.x=Math.PI/2
  shell.scale.set(1,.72,1)
  atomGroup.add(pivot)
  atomRings.push(pivot)
  for(let e=0;e<2;e++){
   const head=mesh(sphere,new T.MeshBasicMaterial({color:0xffffff}),pivot)
   head.scale.setScalar(.55)
   const haloE=mesh(sphere,new T.MeshBasicMaterial({color:atomColors[i],transparent:true,opacity:.45}),pivot)
   haloE.scale.setScalar(1.25)
   atomElectrons.push({pivot,head,halo:haloE,phase:e*Math.PI+i*1.1,speed:1.15+i*.18})
  }
 }
 // 6 3D Atom robot stations on glowing electron orbital pads
 const atomStations=new T.Group();scene.add(atomStations)
 const atomTrack=mesh(new T.TorusGeometry(R_atom,.085,10,160),new T.MeshBasicMaterial({color:0x78faff,transparent:true,opacity:.55}),atomStations)
 atomTrack.rotation.x=Math.PI/2;atomTrack.position.y=Y_atom
 const atomActors=[]
 for(let i=0;i<bots.length;i++){
  const a=tau*botStopIdx(bots[i])/projectStops.length
  const padGroup=new T.Group()
  padGroup.position.copy(polar(a,R_atom,Y_atom))
  const disc=mesh(new T.CylinderGeometry(2.15,2.35,.22,36),new T.MeshStandardMaterial({color:0x0b2540,metalness:.55,roughness:.32}),padGroup)
  disc.position.y=-.12
  const ringPad=mesh(new T.TorusGeometry(2.2,.055,8,48),cyan,padGroup)
  ringPad.rotation.x=Math.PI/2;ringPad.position.y=.02
  const outerRing=mesh(new T.TorusGeometry(2.75,.025,8,48),new T.MeshBasicMaterial({color:0x78faff,transparent:true,opacity:.45}),padGroup)
  outerRing.rotation.x=Math.PI/2;outerRing.position.y=.04
  atomStations.add(padGroup)
  const group=new T.Group();atomStations.add(group)
  group.position.copy(polar(a,R_atom,Y_atom+.02))
  atomActors.push({group,walk:()=>{}})
 }
 // Awards & Events layer: 3D Space System (starfield, planetary orbits, 12 planet photo stations & comet)
 const spaceGroup=new T.Group()
 scene.add(spaceGroup)
 const starCount=1200,starPos=new Float32Array(starCount*3),starCol=new Float32Array(starCount*3)
 const starPalette=[new T.Color(0xffffff),new T.Color(0xffe6b3),new T.Color(0x9fd8ff),new T.Color(0xd8b8ff)]
 for(let i=0;i<starCount;i++){
  const a=rand()*tau,r=58+rand()*220,y=4+rand()*125
  starPos[i*3]=Math.sin(a)*r;starPos[i*3+1]=y;starPos[i*3+2]=Math.cos(a)*r
  const col=starPalette[Math.floor(rand()*starPalette.length)]
  starCol[i*3]=col.r;starCol[i*3+1]=col.g;starCol[i*3+2]=col.b
 }
 const starGeo=new T.BufferGeometry()
 starGeo.setAttribute('position',new T.BufferAttribute(starPos,3))
 starGeo.setAttribute('color',new T.BufferAttribute(starCol,3))
 const stars=new T.Points(starGeo,new T.PointsMaterial({size:2.2,map:starSprite,vertexColors:true,transparent:true,opacity:.92,blending:T.AdditiveBlending,depthWrite:false}))
 spaceGroup.add(stars)
 // Stardust / asteroid belt around the Space System ring (R_space ≈ 69.3)
 const dustCount=380,dustPos=new Float32Array(dustCount*3)
 for(let i=0;i<dustCount;i++){
  const a=rand()*tau,r=63+rand()*13
  dustPos[i*3]=Math.sin(a)*r;dustPos[i*3+1]=Y_space+(rand()-.5)*4.5;dustPos[i*3+2]=Math.cos(a)*r
 }
 const dustGeo=new T.BufferGeometry()
 dustGeo.setAttribute('position',new T.BufferAttribute(dustPos,3))
 const stardust=new T.Points(dustGeo,new T.PointsMaterial({size:1.35,map:starSprite,color:0xffdf99,transparent:true,opacity:.72,blending:T.AdditiveBlending,depthWrite:false}))
 spaceGroup.add(stardust)
 // Concentric planetary orbital tracks
 for(const [r,y,col,op] of [[63.5,5.2,0x9dc8ff,.24],[69.3,5.8,0xffd782,.38],[75.5,6.4,0xd6a6ff,.24]]){
  const track=mesh(new T.TorusGeometry(r,.11,8,192),new T.MeshBasicMaterial({color:col,transparent:true,opacity:op}),spaceGroup)
  track.rotation.x=Math.PI/2;track.position.y=y
 }
 // Procedurally textured photorealistic planet maps + Fresnel atmospheric rim shader
 function makePlanetTex(pal){
  const c=document.createElement('canvas');c.width=256;c.height=128
  const g=c.getContext('2d')
  const gr=g.createLinearGradient(0,0,0,128)
  pal.forEach((col,idx)=>gr.addColorStop(idx/(pal.length-1),col))
  g.fillStyle=gr;g.fillRect(0,0,256,128)
  for(let k=0;k<48;k++){
   g.fillStyle=`rgba(255,255,255,${.03+rand()*.07})`
   g.beginPath();g.ellipse(rand()*256,rand()*128,8+rand()*34,2+rand()*8,0,0,tau);g.fill()
  }
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t
 }
 const planetTexList=[
  makePlanetTex(['#2c241d','#a67c52','#d8b78a','#7a5638','#3c2e24']),
  makePlanetTex(['#0b223d','#1b5583','#4c9bc9','#e2f2ff','#143b63']),
  makePlanetTex(['#2a110c','#8e361c','#cf6435','#5a2114','#240e0a']),
  makePlanetTex(['#1f2332','#5b657e','#9aa5bd','#434b60','#1a1e2b'])
 ]
 const makeAtmoMat=hex=>new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.BackSide,
  uniforms:{uCol:{value:new T.Color(hex)}},
  vertexShader:'varying vec3 vN;varying vec3 vV;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
  fragmentShader:'varying vec3 vN;varying vec3 vV;uniform vec3 uCol;void main(){float f=pow(clamp(1.-abs(dot(vN,vV)),0.,1.),3.0);gl_FragColor=vec4(uCol*1.4,f*.85);}'
 })
 const atmoColors=[0xffb86b,0x5cc8ff,0xff7442,0xa2b8ff]
 const spaceStations=new T.Group();scene.add(spaceStations)
 const spacePlanets=[]
 eventStops.forEach((s,i)=>{
  const a=tau*i/eventStops.length+Math.PI/eventStops.length
  const stGroup=new T.Group()
  stGroup.position.copy(polar(a,R_space,Y_space))
  stGroup.rotation.y=a
  const pGroup=new T.Group()
  pGroup.position.set(3.2,1.1,-4.2)
  const pRad=1.45+(i%3)*.22
  mesh(sphere,new T.MeshStandardMaterial({map:planetTexList[i%planetTexList.length],roughness:.76,metalness:.06}),pGroup).scale.setScalar(pRad)
  mesh(sphere,makeAtmoMat(atmoColors[i%atmoColors.length]),pGroup).scale.setScalar(pRad*1.16)
  if(i%2===0){
   const pRing=mesh(new T.RingGeometry(2.05,3.1,48),new T.MeshBasicMaterial({color:0xffe4a8,side:T.DoubleSide,transparent:true,opacity:.68}),pGroup)
   pRing.rotation.x=Math.PI/2.4;pRing.rotation.y=.35
  }else{
   const pMoon=mesh(sphere,glow(0xeef6ff),pGroup);pMoon.scale.setScalar(.3);pMoon.position.set(2.3,.4,0)
   pGroup.userData.moon=pMoon
  }
  stGroup.add(pGroup)
  spacePlanets.push(pGroup)
  // Subtle golden orbital beacon ring
  const beacon=mesh(new T.TorusGeometry(1.75,.045,8,48),new T.MeshBasicMaterial({color:0xffd284,transparent:true,opacity:.65}),stGroup)
  beacon.rotation.x=Math.PI/2;beacon.position.y=-1.15
  spaceStations.add(stGroup)
 })
 // Roaming decorative planets & comet in the Space System
 const saturn=new T.Group()
 mesh(sphere,mat(0xf5c469,.15),saturn).scale.setScalar(2.1)
 const saturnRing=mesh(new T.RingGeometry(2.75,4.2,48),new T.MeshBasicMaterial({color:0xffe4a8,side:T.DoubleSide,transparent:true,opacity:.72}),saturn)
 saturnRing.rotation.x=Math.PI/2.5;saturnRing.rotation.y=.35
 spaceGroup.add(saturn)
 const icePlanet=mesh(sphere,mat(0x63d2ff,.2),spaceGroup);icePlanet.scale.setScalar(1.65)
 const marsPlanet=new T.Group()
 mesh(sphere,mat(0xff8c5a,.12),marsPlanet).scale.setScalar(1.35)
 const moon=mesh(sphere,glow(0xeef6ff),marsPlanet);moon.scale.setScalar(.36)
 spaceGroup.add(marsPlanet)
 const cometTail=Array.from({length:16},(_,i)=>{
  const o=mesh(sphere,new T.MeshBasicMaterial({color:i<3?0xffffff:0xffe19c,transparent:true,opacity:Math.max(.08,1-i/16)}),spaceGroup)
  o.scale.setScalar(.72*(1-i/18))
  return o
 })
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
  else if(id==='engg1101arm')robot.rotation.y=-.65
  else if(id==='yolotracker')robot.rotation.y=0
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
  const shArm=id==='engg1101arm'?joint('shoulder'):null,uaArm=id==='engg1101arm'?joint('upper_arm'):null,laArm=id==='engg1101arm'?joint('lower_arm'):null,wrArm=id==='engg1101arm'?joint('wrist'):null
  const rShA=shArm?shArm.rotation.y:0,rUaA=uaArm?uaArm.rotation.x:0,rLaA=laArm?laArm.rotation.x:0,rWrA=wrArm?wrArm.rotation.x:0
  const ytCam=id==='yolotracker'?joint('yaw_turret'):null,pcCam=id==='yolotracker'?joint('pitch_camera'):null
  const rYtC=ytCam?ytCam.rotation.y:0,rPcC=pcCam?pcCam.rotation.x:0
  actor.walk=(time,stride,phase)=>{
   for(const {j,axis,amp,phase:p,knee,rest} of joints)
    j.rotation[axis]=rest+stride*amp*(knee?Math.max(0,Math.sin(phase+p)):Math.cos(phase+p))
   gait.value=stride;swingPhase.value=phase
   if(id==='engg1101arm'){
    if(shArm)shArm.rotation.y=rShA+.55*Math.sin(time*.9)
    if(uaArm)uaArm.rotation.x=rUaA+.22*Math.sin(time*1.2)
    if(laArm)laArm.rotation.x=rLaA+.24*Math.cos(time*1.2)
    if(wrArm)wrArm.rotation.x=rWrA+.26*Math.sin(time*1.5)
    return
   }
   if(id==='yolotracker'){
    if(ytCam)ytCam.rotation.y=rYtC+.68*Math.sin(time*1.1)
    if(pcCam)pcCam.rotation.x=rPcC+.32*Math.sin(time*1.5)
    return
   }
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
  else if(id==='engg1101arm'){
   model.rotation.y=-.65
   const sh=model.getObjectByName('shoulder'),ua=model.getObjectByName('upper_arm'),la=model.getObjectByName('lower_arm'),wr=model.getObjectByName('wrist')
   const rSH=sh?sh.rotation.y:0,rUA=ua?ua.rotation.x:0,rLA=la?la.rotation.x:0,rWR=wr?wr.rotation.x:0
   entry.pose=(y,p)=>{if(sh)sh.rotation.y=rSH+y*.95;if(ua)ua.rotation.x=rUA+p*.42;if(la)la.rotation.x=rLA+p*.38;if(wr)wr.rotation.x=rWR+p*.35}
  }else if(id==='yolotracker'){
   const yt=model.getObjectByName('yaw_turret'),pc=model.getObjectByName('pitch_camera')
   const rYT=yt?yt.rotation.y:0,rPC=pc?pc.rotation.x:0
   entry.pose=(y,p)=>{if(yt)yt.rotation.y=rYT+y*.92;if(pc)pc.rotation.x=rPC+p*.85}
  }else entry.pose=bindFleet(model,id).pose
  entry.pose(0,0)
  const bounds=new T.Box3().setFromObject(model,true)
  model.position.sub(bounds.getCenter(new T.Vector3()))
  entry.fit=id==='so101'||id==='engg1101arm'?.72:.82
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
  rig(g.scene,id,atomActors[k])
  actors.forEach((actor,i)=>{if(order[i]===k)rig(g.scene,id,actor)})
 }))
 // 3D arrival photo frames at each Journey station (appear on arrival to cover the traveling particle)
 const stationPhotos=[]
 for(let i=0;i<N;i++){
  const a=i*step
  const fGroup=new T.Group()
  fGroup.position.copy(polar(a,R+.14,1.35))
  fGroup.rotation.y=a
  mesh(new T.BoxGeometry(3.25,2.22,.1),new T.MeshStandardMaterial({color:0x0a1a30,metalness:.55,roughness:.32}),fGroup)
  const rimBot=mesh(new T.BoxGeometry(3.32,.06,.13),cyan,fGroup);rimBot.position.y=-1.13
  const rimTop=mesh(new T.BoxGeometry(3.32,.05,.13),cyan,fGroup);rimTop.position.y=1.13
  const pPlane=mesh(new T.PlaneGeometry(3.08,2.05),new T.MeshBasicMaterial({transparent:true}),fGroup)
  pPlane.position.z=.06
  const jt=new T.TextureLoader().load('assets/'+journeyPhotos[i],tex=>{
   const ratio=tex.image.width/tex.image.height,boxR=3.08/2.05
   if(ratio>boxR){tex.repeat.set(boxR/ratio,1);tex.offset.set((1-boxR/ratio)/2,0)}
   else{tex.repeat.set(1,ratio/boxR);tex.offset.set(0,(1-ratio/boxR)/2)}
   pPlane.material.map=tex;pPlane.material.needsUpdate=true
  })
  jt.colorSpace=T.SRGBColorSpace
  fGroup.visible=false
  scene.add(fGroup)
  stationPhotos.push(fGroup)
 }
 // High-energy LHC particle runner (travels along the CERN accelerator tunnel in My Journey)
 const lhcParticle=new T.Group();scene.add(lhcParticle)
 mesh(sphere,glow(0xffffff),lhcParticle).scale.setScalar(.34)
 mesh(sphere,new T.MeshBasicMaterial({color:0x5ef8ff,transparent:true,opacity:.55,blending:T.AdditiveBlending}),lhcParticle).scale.setScalar(.72)
 const pRing1=mesh(new T.TorusGeometry(.92,.045,10,48),glow(0x78faff),lhcParticle)
 const pRing2=mesh(new T.TorusGeometry(1.18,.035,10,48),glow(0xffd24d),lhcParticle);pRing2.rotation.x=Math.PI/2
 const pTrail=Array.from({length:22},(_,i)=>{
  const o=mesh(sphere,new T.MeshBasicMaterial({color:i<4?0xffffff:0x52f2ff,transparent:true,opacity:.85*(1-i/22),blending:T.AdditiveBlending}),scene)
  o.scale.setScalar(.26*(1-i/24))
  return o
 })
 const ball=mesh(sphere,glow(0xfff6a3));ball.scale.setScalar(.145)
 const halo=mesh(sphere,new T.MeshBasicMaterial({color:0xff9b1a,transparent:true,opacity:.23}));halo.scale.setScalar(.29)
 const lamp=new T.PointLight(0xffb037,6,3);scene.add(lamp)
 const energy=Array.from({length:25},(_,i)=>{
  const o=mesh(sphere,cyan);o.scale.setScalar(.075*(1-i/27));return o
 })
 // Periodic high-energy LHC proton beam bursts shooting around the CERN accelerator ring
 const beamLight=new T.PointLight(0x5ef8ff,0,18);scene.add(beamLight)
 const beamA=Array.from({length:28},(_,i)=>{
  const o=mesh(sphere,new T.MeshBasicMaterial({color:i<4?0xffffff:0x4ff8ff,transparent:true,opacity:0}),scene)
  o.scale.setScalar(.22*(1-i/30))
  return o
 })
 const beamB=Array.from({length:28},(_,i)=>{
  const o=mesh(sphere,new T.MeshBasicMaterial({color:i<4?0xffffff:0xffc845,transparent:true,opacity:0}),scene)
  o.scale.setScalar(.2*(1-i/30))
  return o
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
  if(auto&&!trip&&ms>=nextAt)go(index+pairStep())
  const count=curN(),st=curStep(),off=curOffset(),meta=modeMeta[mode]
  const t=trip?clamp((ms-trip.start)/trip.duration):0
  if(t===1){arrival=ms;index=trip.to;modeIndex[mode]=modM(index,count);trip=null;angle=index*st+off;paint()}

  const from=modM(index,count),to=trip?modM(trip.to,count):from,dir=trip?Math.sign(trip.to-index):1
  const move=trip?ease(clamp(t/.76)):0,hand=trip?ease(clamp((t-.75)/.25)):0
  const baseA=index*st+off,end=trip?trip.to*st+off:angle
  const distance=trip?end-baseA-(mode==='journey'?dir*.078:0):0
  const runner=baseA+distance*move
  angle=runner+(mode==='journey'?dir*.078*hand:0)
  const stride=trip?Math.sin(Math.PI*Math.pow(move,.85))**.45:0
  const lift=Math.sin(Math.PI*move)
  zoom=reduced.matches?Number(map):zoom+(Number(map)-zoom)*(1-Math.exp(-dt*3.3))
  zoomLevel+= (detailZoom-zoomLevel)*(1-Math.exp(-dt*6))
  const isRobotRun=mode==='projects'&&from>=2
  const exchange=isRobotRun?ease(clamp((t-.63)/.13))*(1-hand):0
  const curR=meta.r,curY=meta.y
  const camDist=mode==='projects'?(narrow?10.4:8.6):mode==='awards'?(narrow?10.6:8.8):(narrow?11.8:9.8)
  const look=polar(angle,curR,curY+(narrow?1.12:1.34))
  const tangent=polar(angle+Math.PI/2,1)
  const cameraPos=polar(angle,curR+camDist*zoomLevel+lift*2+exchange*(narrow?9:2.5),curY+1.4+2.65*zoomLevel+lift*2)
  cameraPos.addScaledVector(tangent,(isRobotRun?2.8:2.1)-dir*lift*(isRobotRun?7:4.5))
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
  nebulaUniforms.uTime.value=time
  waterUniforms.uTime.value=time
  bhLensedHalo.lookAt(camera.position)
  galaxyGroup.rotation.y=time*.035
  pulsar.rotation.z=Math.sin(time*.7)*.35;pulsar.rotation.y=time*.9
  gasGiant.rotation.y=time*.08
  meteors.forEach(mt=>{
   const cycle=(time*mt.speed+mt.phase)%4.5
   if(cycle<.85){
    const u=cycle/.85
    const a=mt.ang+u*.32
    mt.mesh.position.set(Math.sin(a)*mt.rad,-12+u*14,Math.cos(a)*mt.rad)
    mt.mesh.rotation.z=-a
    mt.mesh.material.opacity=Math.sin(u*Math.PI)*.85
   }else mt.mesh.material.opacity=0
  })
  bgStars.rotation.y=time*.006
  tunnelRoof.visible=mode==='journey'&&zoom<.55
  tunnelGroup.visible=mode==='journey'&&zoom<.78
  // Animate Projects 3D Atom shells, nucleus & 6 robot stations
  atomGroup.visible=(zoom>.08&&(!hoverTrack||hoverTrack==='projects'))||mode==='projects'
  atomStations.visible=mode==='projects'&&zoom<.88
  nucleusMesh.rotation.y=-time*.45;nucleusMesh.rotation.x=time*.22
  atomGroup.rotation.y=time*.08
  atomElectrons.forEach(e=>{
   const a=time*e.speed+e.phase
   const x=Math.cos(a)*atomRadius,z=Math.sin(a)*atomRadius*.72
   e.head.position.set(x,0,z)
   e.halo.position.set(x,0,z)
  })
  if(atomStations.visible){
   atomActors.forEach(({group,walk},j)=>{
    const stopIdx=botStopIdx(bots[j])
    const active=stopIdx===from
    const a=active&&trip?runner:tau*stopIdx/projectStops.length
    group.position.copy(polar(a,R_atom,Y_atom+.02))
    const passing=trip&&!active&&stopIdx!==to?ease(clamp((1-Math.cos(a-angle))/.004)):1
    const shrink=active&&trip?1-ease(clamp((hand-.65)/.35)):1
    group.scale.setScalar(Math.max(.001,shrink*passing))
    const facing=dir===1?0:-Math.PI
    group.rotation.y=a+(active&&trip?-.74+(facing+.74)*ease(clamp(t*7)):trip&&stopIdx===to?(dir===1?-Math.PI:0)*(1-hand)-.74*hand:-.55+.18*Math.sin(time*.8+j))
    walk(time+j,active&&trip?stride:active?.25:0,active&&trip?move*Math.abs(distance)*R_atom*3.6:time*2.4+j)
   })
  }
  // Animate Awards & Events 3D Space System & 12 planet photo stations
  spaceGroup.visible=(zoom>.12&&(!hoverTrack||hoverTrack==='awards'))||mode==='awards'
  spaceStations.visible=mode==='awards'&&zoom<.88
  stars.rotation.y=time*.012
  stardust.rotation.y=-time*.025
  if(spaceStations.visible){
   spacePlanets.forEach((p,j)=>{
    p.rotation.y=time*.32+j
    if(p.userData.moon){
     const ma2=time*1.1+j
     p.userData.moon.position.set(Math.cos(ma2)*2.1,.35*Math.sin(ma2),Math.sin(ma2)*2.1)
    }
   })
  }
  const sa=time*.11+.6
  const spaceBgBoost=mode==='awards'&&!map?18:0
  saturn.position.set(Math.sin(sa)*(69.3+spaceBgBoost),6.2+(spaceBgBoost?9:0),Math.cos(sa)*(69.3+spaceBgBoost))
  saturn.rotation.y=time*.3
  const ia=-time*.08+2.6
  icePlanet.position.set(Math.sin(ia)*(75.5+spaceBgBoost),6.8+(spaceBgBoost?11:0),Math.cos(ia)*(75.5+spaceBgBoost))
  const ma=time*.15+4.4
  marsPlanet.position.set(Math.sin(ma)*(63.5-spaceBgBoost*.6),5.5+(spaceBgBoost?8:0),Math.cos(ma)*(63.5-spaceBgBoost*.6))
  moon.position.set(Math.cos(time*1.3)*2.7,.35*Math.sin(time*1.3),Math.sin(time*1.3)*2.7)
  cometTail.forEach((o,j)=>{
   const ca=time*.28-j*.024
   const cr=72.4+3.2*Math.sin(ca*2)
   o.position.set(Math.sin(ca)*cr,7.6+.8*Math.cos(ca*3),Math.cos(ca)*cr)
  })
  // Deep-space atmosphere across all modes (no cartoon daytime fog)
  const fogTarget=mode==='projects'&&!map?0x061428:0x030816
  scene.fog.color.lerp(new T.Color(fogTarget),1-Math.exp(-dt*4))
  scene.fog.density=(map?.0004:mode==='journey'?.0012:.0011)
  light.target.position.copy(look)
  light.position.copy(look).add(new T.Vector3(24,32,16))
  // Hide robots on the CERN accelerator track (robots now run on My Projects Atom ring!)
  actors.forEach(({group})=>{group.visible=false})
  // Show glowing subatomic particle while traveling; on arrival, cover it with the stop's related 3D photo
  const inJourney=mode==='journey'&&zoom<.88
  const showParticle=inJourney&&Boolean(trip)
  lhcParticle.visible=showParticle
  if(showParticle){
   const py=1.18+.14*Math.sin(time*4)+lift*.45
   lhcParticle.position.copy(polar(angle,R+.14,py))
   pRing1.rotation.x=time*3.4;pRing1.rotation.y=time*2.1
   pRing2.rotation.y=-time*3.1;pRing2.rotation.z=time*1.9
  }
  pTrail.forEach((o,j)=>{
   o.visible=showParticle
   if(!showParticle)return
   const lag=.026*dir
   const ta=angle-j*lag
   o.position.copy(polar(ta,R+.14,1.18+.12*Math.sin(time*4-j*.25)))
  })
  stationPhotos.forEach((fg,j)=>{
   const arrived=inJourney&&!trip&&j===from
   fg.visible=arrived
   if(arrived)fg.position.y=1.35+.06*Math.sin(time*2)
  })
  ball.visible=!inJourney
  halo.visible=!inJourney
  ball.position.copy(polar(angle,curR,curY+2.68+.115*Math.sin(time*3)+Math.sin(hand*Math.PI)*1.25))
  halo.position.copy(ball.position)
  lamp.position.copy(showParticle?lhcParticle.position:inJourney?polar(angle,R+.14,2.2):ball.position)
  energy.forEach((o,j)=>o.position.copy(polar(time*.75-j*.02,R+1.73,.11)))
  // Periodic counter-rotating proton beam shots along the CERN LHC accelerator ring (fires every 4.2s)
  const beamCycle=time%4.2
  const beamActive=beamCycle<1.85
  const beamP=beamActive?beamCycle/1.85:0
  const beamFade=beamActive?Math.sin(Math.PI*beamP):0
  const beamHeadA=beamP*tau*1.15
  const beamHeadB=-beamP*tau*1.15+Math.PI
  beamA.forEach((o,j)=>{
   o.visible=beamActive
   if(!beamActive)return
   const a=beamHeadA-j*.028
   o.position.copy(polar(a,R-1.14,1.24))
   o.material.opacity=beamFade*(1-j/29)
  })
  beamB.forEach((o,j)=>{
   o.visible=beamActive
   if(!beamActive)return
   const a=beamHeadB+j*.028
   o.position.copy(polar(a,R+.14,.16))
   o.material.opacity=beamFade*(1-j/29)
  })
  beamLight.intensity=beamActive&&mode==='journey'?beamFade*18:0
  if(beamActive)beamLight.position.copy(polar(beamHeadA,R-1.14,1.35))
  if(trip){
   chapter.inert=true;chapter.style.opacity=String(1-ease(clamp(t*5)))
   if(chapterPair){chapterPair.inert=true;chapterPair.style.opacity=chapter.style.opacity}
   nav.style.setProperty('--percent',((from+.5+(to-from)*move)/count*100)+'%')
   const pl=document.querySelector('#track-path .path-list')
   if(pl)pl.style.setProperty('--percent',((from+.5+(to-from)*move)/count*100)+'%')
  }else {
   chapter.inert=zoom>.25;chapter.style.opacity=String((1-zoom)*ease(clamp((ms-arrival)/460)))
   if(chapterPair){chapterPair.inert=chapter.inert;chapterPair.style.opacity=chapter.style.opacity}
  }
  renderer.render(scene,camera)
  if(map&&level>0&&zoom>.94&&(!hoverTrack||hoverTrack==='projects'))renderGallery(dt)
 }
 renderer.setAnimationLoop(draw)
 return scene
}
try{world=build()}catch(error){console.error(error);host.classList.add('fallback');go(0)}
if(location.hash)routeTo(location.hash.slice(1))

