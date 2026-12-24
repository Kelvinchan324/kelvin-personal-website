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
setTimeout(()=>$('#intro')?.remove(),2450)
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
lang.onchange=()=>{html.lang=lang.value==='zh'?'zh-Hant':'en';localStorage.setItem('language',lang.value);translate(document.body)}
lang.onchange()
new MutationObserver(records=>{for(const r of records)if(r.type==='childList')translate(r.target)}).observe(document.body,{childList:true,subtree:true})

