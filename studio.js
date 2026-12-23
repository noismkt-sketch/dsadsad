;(()=>{
const root=document.documentElement, reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
const read=(key,fallback)=>{try{return JSON.parse(localStorage['well-'+key]||'null')??fallback}catch{return fallback}}
function save(key,value){try{localStorage['well-'+key]=JSON.stringify(value)}catch{note('บันทึกได้เฉพาะหน้านี้')}}
const awards=read('awards',{}),favorites=read('favorites',[])
const activities=['จัดจานอาหาร','จับคู่สุขภาพ','วงล้อสุขภาพ','ฝึกหายใจ','ความก้าวหน้า','ค้นหา','น้องสุขใจ','เครื่องมือ','แบบทดสอบ','ภารกิจ 7 วัน']
const marks=['🥗','🧩','🎡','🫧','🏅','🔍','💚','⚙️']
const button=(n)=>`<button data-open="${n}">${marks[n]} ${activities[n]}</button>`
document.body.insertAdjacentHTML('beforeend',`<dialog id="studio" aria-labelledby="studio-title"><div class="cap"><button id="back" aria-label="กลับไปเมนู">‹</button><h3 id="studio-title"></h3><button id="quit" aria-label="ปิด">×</button></div><div id="stage"></div></dialog><button id="buddy" data-open="6" aria-label="คุยกับน้องสุขใจ"><svg viewBox="0 0 64 64"><path fill="#18cda0" d="M32 57C-25 23 13 -7 32 14C51 -7 89 23 32 57"/><path d="M21 26v4m22-4v4M26 36q6 7 12 0" stroke="#08354b" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M10 19l6-6" stroke="white" stroke-width="4" stroke-linecap="round"/></svg>น้องสุขใจ</button><div id="notice" role="status"></div>`)
$('header').insertAdjacentHTML('beforeend','<div id="meter"></div>')
$('header>div').insertAdjacentHTML('beforeend','<div class="controls"><button data-open="5" aria-label="ค้นหา">⚲</button><button id="night" aria-label="สลับโหมดกลางคืน">☾</button><button data-open="7" aria-label="เครื่องมือ">Aa</button></div>')
$('.controls button').innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="10" cy="10" r="7"/><path d="M15 15l7 7"/></svg>'
panel.insertAdjacentHTML('afterbegin','<button class="hub" data-open="-1">✦ เกมและเหรียญรางวัล →</button>')
const today=new Date(), day=Math.floor(Date.UTC(today.getFullYear(),today.getMonth(),today.getDate())/86400000), tip=topics[day%4]
const quick='<div class="studio-links">'+[0,1,2,3,4].map(button).join('')+'</div>'
if(!i)$('.quick-menu').insertAdjacentHTML('afterend',`<div class="playzone"><h2>เล่นสนุก เรียนรู้สุขภาพ</h2>${quick}<a href="${url(tip)}">💡 เกร็ดวันนี้ · ${data[tip][4+Math.floor(day/4)%3].split('|')[1]} ↗</a></div>`)
const dialog=$('#studio'),stage=$('#stage'),notice=$('#notice')
let timer,hide,level=read('size',0)
function note(text){notice.textContent=text;clearTimeout(hide);hide=setTimeout(()=>notice.textContent='',3200)}
function theme(dark){root.classList.toggle('dark',dark);$('#night').textContent=dark?'☀':'☾';$('#night').setAttribute('aria-pressed',dark)}
theme(read('dark',false))
$('#night').onclick=()=>{theme(!root.classList.contains('dark'));save('dark',root.classList.contains('dark'))}
function resize(){document.body.style.setProperty('--scale',1+level*.1);root.classList.toggle('scaled',level!==0)}
resize()
function award(k){
 awards[k]=true;save('awards',awards)
 if(!reduced)for(let j=0;j<36;j++){
 const c=document.createElement('i');c.className='sprinkle';c.style.background=['#ffaa24','#00cb97','#ff6581','#9c81ff'][j%4]
 ;(dialog.open?dialog:document.body).append(c)
 c.animate([{transform:'translate(0,0)'},{transform:`translate(${Math.random()*540-270}px,${-60-Math.random()*180}px) rotate(280deg)`},{transform:`translate(${Math.random()*660-330}px,370px) rotate(630deg)`,opacity:0}],{duration:1300+Math.random()*500}).onfinish=()=>c.remove()
 }}
window.earn=award
if(topics.includes(i))$('.reading').insertAdjacentHTML('beforeend','<button id="finished">✓ เรียนจบแล้ว · รับเหรียญ</button>')
if($('#finished'))$('#finished').onclick=()=>{award('lesson'+i);$('#finished').textContent='🏅 เรียนจบแล้ว · ดูความก้าวหน้า';$('#finished').onclick=()=>open(4)}
let speaking=false
function narrate(){
 if(!window.speechSynthesis)return note('เบราว์เซอร์นี้ไม่รองรับเสียงอ่าน')
 if(speaking){speechSynthesis.cancel();speaking=false;return note('หยุดอ่านแล้ว')}
 const voices=speechSynthesis.getVoices(),voice=voices.find(v=>/^th/i.test(v.lang))
 if(voices.length&&!voice)return note('โปรดเพิ่มเสียงภาษาไทยในอุปกรณ์')
 const lines=$('main').innerText.split(/\n+/).flatMap(x=>x.match(/.{1,140}/gu)||[])
 speaking=true
 function next(){if(!speaking||!lines.length){speaking=false;return}
 const u=new SpeechSynthesisUtterance(lines.shift());u.lang='th-TH';if(voice)u.voice=voice
 u.onend=next;u.onerror=()=>{if(speaking)note('อ่านไม่ได้ โปรดตรวจสอบเสียงภาษาไทย');speaking=false};speechSynthesis.speak(u)}
 next()
}
window.speechSynthesis?.getVoices()
window.addEventListener('pagehide',()=>{speaking=false;window.speechSynthesis?.cancel()})
dialog.onclose=()=>clearInterval(timer)
$('#quit').onclick=()=>dialog.close()
$('#back').onclick=()=>open(-1)
document.addEventListener('click',e=>{const el=e.target.closest('[data-open]');if(el){e.preventDefault();open(+el.dataset.open)}})
function open(n){
 clearInterval(timer);showTools(false);$('nav').classList.remove('open');$('header button').setAttribute('aria-expanded',false)
 $('#studio-title').textContent=n<0?'ศูนย์กิจกรรม':marks[n]+' '+activities[n]
 $('#back').hidden=n<0
 stage.innerHTML='';if(!dialog.open)dialog.showModal();dialog.scrollTop=0
 if(n<0)stage.innerHTML=quick+'<div class="studio-links">'+[5,6,7].map(button).join('')+'</div>'
 else [plate,pairs,wheel,breathe,dashboard,search,chat,settings][n]()
}
function settings(){
 stage.innerHTML=`<div class="studio-links"><button id="smaller">ก−</button><output>${100+level*10}%</output><button id="larger">ก+</button><button id="sound">${speaking?'หยุดอ่าน':'🔊 อ่านหน้านี้'}</button><button id="fav">${favorites.includes(i)?'♥ เลิกบันทึก':'♡ บันทึกหน้านี้'}</button>${button(4)}</div><h3>แชร์หน้านี้</h3><div id="code"></div>`
 for(const [id,step] of [['#smaller',-1],['#larger',1]])$(id).onclick=()=>{level=Math.max(-1,Math.min(4,level+step));save('size',level);resize();settings()}
 $('#sound').onclick=()=>{dialog.close();narrate()}
 $('#fav').onclick=()=>{if(favorites.includes(i))favorites.splice(favorites.indexOf(i),1);else favorites.push(i);save('favorites',favorites);settings()}
 if(/^https?:$/.test(location.protocol)){
 const qr=qrcode(0,'M');qr.addData(location.origin+location.pathname);qr.make();$('#code').innerHTML=qr.createSvgTag(4,16)
 }else $('#code').textContent='QR Code จะแสดงเมื่อเปิดเว็บผ่านลิงก์ออนไลน์'
}
function dashboard(){
 const total=topics.filter(t=>awards['lesson'+t]).length
 stage.innerHTML=`<h3>เรียนจบ ${total} / 4 บท</h3><progress max="4" value="${total}"></progress>${topics.map(t=>`<a href="${url(t)}">${awards['lesson'+t]?'🏅':'▫️'} ${labels[t]}</a>`).join('')}<h3>เหรียญกิจกรรม · ${[0,1,2,3,8,9].filter(n=>awards[n]).length}/6</h3>${[0,1,2,3,8,9].map(t=>`<a ${t<4?'data-open="'+t+'" href="#studio"':'href="'+url(t===9?7:8)+'"'}>${awards[t]?'🏅':'▫️'} ${activities[t]}</a>`).join('')}<h3>♥ หน้าที่บันทึก</h3>${favorites.map(t=>`<a href="${url(t)}">${labels[t]} ↗</a>`).join('')||'กด Aa เพื่อบันทึกหน้าที่ชอบ'}<br><small>ข้อมูลเก็บในเบราว์เซอร์นี้</small>`
}
function search(){
 stage.innerHTML='<input aria-label="ค้นหา" placeholder="ค้นหาบทเรียน เกม หรือกิจกรรม"><div id="hits"></div>'
 const input=$('#stage input');input.focus()
 input.oninput=()=>{
 const q=input.value.trim().toLowerCase()
 $('#hits').innerHTML=activities.slice(0,8).map((a,j)=>a.includes(q)?button(j):'').join('')+names.map((v,j)=>{
 const text=(labels[j]+' '+catalogue[url(j)]+' '+(j===8?review.flat().join(' '):'')).replace(/\s+/g,' ')
 const at=text.toLowerCase().indexOf(q)
 return at<0?'':`<a href="${url(j)}"><strong>${labels[j]} ↗</strong><br>${text.slice(Math.max(0,at-16),at+60)}…</a>`
 }).join('')||'ไม่พบผลลัพธ์ ลองใช้คำสั้น ๆ เช่น นอน'
 };input.oninput()
}
function chat(){
 stage.innerHTML='<div id="reply" aria-live="polite">สวัสดี เราชื่อสุขใจ 💚 ถามเราได้จาก 4 บทเรียน ลองพิมพ์ว่า “นอนกี่ชั่วโมง”</div>'+topics.map(t=>`<button>${labels[t]}</button>`).join('')+'<form><input placeholder="ถามเรื่องสุขภาพ" aria-label="ถามน้องสุขใจ" required><button>ส่ง</button></form>'
 function reply(q){
 const t=[/อาหาร|กิน|ผัก|หวาน|ข้าว|ผลไม้|น้ำตาล/,/กีฬา|ขยับ|ออกกำลัง|วิ่ง|เดิน/,/นอน|ง่วง|หลับ|ตื่น/,/ใจ|เครียด|กังวล|เศร้า|เพื่อน/].findIndex(r=>r.test(q))+1
 const detail=lessons[t]?.find(([title])=>title.includes(q))
 $('#reply').innerHTML=t?(detail?.[1]||data[t][2])+`<br><a href="${url(t)}">อ่านต่อเรื่อง${labels[t]} ↗</a>`:'เราตอบได้จากบทเรียนเท่านั้น ลองเลือกหัวข้อด้านล่างนะ'
 }
 stage.querySelectorAll(':scope > button').forEach(b=>b.onclick=()=>reply(b.textContent))
 $('#stage form').onsubmit=e=>{e.preventDefault();reply($('#stage input').value.trim())}
}
function finish(n,msg){
 clearInterval(timer);stage.innerHTML=`<div class="prize">🏅</div><h3>${msg}</h3><button data-open="${n}">เล่นอีกครั้ง</button>${button(4)}`;award(n)
}
function shuffle(arr){for(let j=arr.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[arr[k],arr[j]]=[arr[j],arr[k]]}return arr}
function plate(){
 const items=shuffle(['🥕 แครอต','🍳 ไข่','🍚 ข้าว','🍌 กล้วย','🍞 ขนมปัง','🐟 ปลา','🥦 บรอกโคลี'])
 const groups=['ผักหรือผลไม้','โปรตีน','ข้าวหรือแป้ง']
 const used=new Set()
 stage.innerHTML='<div>ลากหรือแตะอาหารให้ครบ 3 กลุ่ม กลุ่มละหนึ่งอย่าง</div><div id="dish">🍽️</div><output aria-live="polite">เลือกอาหารได้เลย</output><div id="foods">'+items.map(x=>`<button draggable="true">${x}</button>`).join('')+'</div><button id="check" disabled>ตรวจจานของฉัน</button>'
 function add(j){
 if(!Number.isInteger(j)||!items[j])return
 const g=/ไข่|ปลา/.test(items[j])?1:/ข้าว|ขนม/.test(items[j])?2:0
 if(used.has(g)){$('#stage output').textContent='มี'+groups[g]+'แล้ว ลองเลือกกลุ่มอื่น';return}
 used.add(g)
 $('#dish').textContent=(used.size===1?'':$('#dish').textContent)+items[j].split(' ')[0]
 $('#stage output').textContent=used.size===3?'ครบแล้ว! กดตรวจจานเลย':'ยังขาด '+groups.filter((_,k)=>!used.has(k)).join(' และ ')
 $('#check').disabled=used.size!==3
 }
 stage.querySelectorAll('#foods button').forEach((b,j)=>{b.onclick=()=>add(j);b.ondragstart=e=>e.dataTransfer.setData('text/plain',String(j))})
 $('#dish').ondragover=e=>e.preventDefault()
 $('#dish').ondrop=e=>{e.preventDefault();add(parseInt(e.dataTransfer.getData('text/plain'),10))}
 $('#check').onclick=()=>finish(0,'ครบทั้งผักหรือผลไม้ โปรตีน และข้าวหรือแป้ง')
}
function pairs(){
 const cards=shuffle(Array.from('🍉🥬⚽🌙🍎💚'.repeat(2)))
 stage.innerHTML='<output>จับคู่ภาพที่เหมือนกัน 6 คู่</output><div id="deck">'+cards.map((_,j)=>`<button aria-label="ไพ่ใบที่ ${j+1}">✦</button>`).join('')+'</div>'
 let first,locked=false,found=0,start=Date.now()
 const time=()=>Math.floor((Date.now()-start)/1000)
 timer=setInterval(()=>$('#stage output').textContent=found+' / 6 คู่ · '+time()+' วินาที',1000)
 stage.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{
 if(locked||b.disabled)return
 b.textContent=cards[j];b.disabled=true;b.setAttribute('aria-label',cards[j])
 if(!first){first=b;return}
 if(first.textContent===b.textContent){found++;first=null;if(found===6)finish(1,'ครบ 6 คู่ใน '+time()+' วินาที')}
 else{locked=true;setTimeout(()=>{for(const el of [first,b]){el.disabled=false;el.textContent='✦';el.setAttribute('aria-label','เปิดไพ่')}locked=false;first=null},750)}
 })
}
function wheel(){
 const jobs=['เตรียมน้ำเปล่าไว้ดื่ม','เดินเล่นสัก 5 นาที','เลือกผลไม้สำหรับมื้อถัดไป','เขียนคำชมให้ตัวเอง','เต้นเพลงโปรดหนึ่งเพลง','ตั้งเวลาพักหน้าจอก่อนนอน']
 stage.innerHTML='<div class="pointer">▼</div><div id="wheel">'+['💧','👟','🍎','💚','🎵','🌙'].map((v,j)=>`<div style="transform:rotate(${j*60}deg) translateY(-80px)">${v}</div>`).join('')+'</div><output aria-live="polite"></output><button id="spin">หมุนวงล้อ</button>'
 $('#spin').onclick=()=>{
 const j=Math.floor(Math.random()*6);$('#spin').disabled=true
 $('#wheel').style.transform='rotate('+(1800-j*60)+'deg)'
 timer=setTimeout(()=>{$('#stage output').textContent=jobs[j];$('#spin').disabled=false;$('#spin').textContent='ทำสำเร็จแล้ว';$('#spin').onclick=()=>finish(2,'ภารกิจสำเร็จ!')},reduced?0:2600)
 }
}
function breathe(){
 stage.innerHTML='<div>หายใจตามจังหวะที่สบาย ไม่ต้องกลั้นหายใจ หากรู้สึกไม่สบายให้หยุดได้เลย</div><div id="breath">3 รอบ</div><button id="start">เริ่มฝึก</button>'
 $('#start').onclick=()=>{
 let k=0
 $('#start').textContent='หยุด';$('#start').onclick=()=>open(3)
 function tick(){if(k===6)return finish(3,'ฝึกครบ 3 รอบแล้ว')
 $('#breath').textContent=(k%2?'หายใจออก':'หายใจเข้า')+' · '+(1+Math.floor(k/2))
 $('#breath').classList.toggle('expand',k%2===0);k++}
 tick();timer=setInterval(tick,4000)
 }
}
function progress(){
 const max=document.documentElement.scrollHeight-innerHeight
 $('#meter').style.transform='scaleX('+Math.min(1,scrollY/Math.max(max,1))+')'
}
addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);progress()
if(!reduced){
 const sky=document.createElement('div');sky.className='sky';sky.ariaHidden='true'
 sky.innerHTML=['♡','◯','✦','◯','♡','✦','◯'].map((x,j)=>`<i style="left:${j*15+3}%;animation-delay:-${j*2}s">${x}</i>`).join('')
 $('main section').prepend(sky)
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}))
 document.querySelectorAll('main aside,.reading p,.tiles,.shelves a,.cards>*').forEach(el=>{el.classList.add('reveal');io.observe(el)})
 document.querySelectorAll('.cards>*,.tiles a,.shelves a').forEach(el=>{
 el.classList.add('tilt')
 el.onpointermove=e=>{if(e.pointerType!=='mouse')return
 const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
 el.style.transform=`perspective(750px) rotateX(${(0.5-y)*12}deg) rotateY(${(x-.5)*14}deg) translateY(-4px)`
 el.style.setProperty('--shine',x*100+'% '+y*100+'%')}
 el.onpointerleave=()=>el.style.transform=''
 })
}
})()


if(i===0){
 const fmt=n=>n.toLocaleString('th-TH')
 const week=Array.from({length:7},(_,j)=>historyDays[visitDay-6+j]||0)
 const peak=Math.max(...week),sum=week.reduce((a,b)=>a+b,0)
 const chart=week.map((v,j)=>{
 const date=new Date(Date.UTC(1970,0,visitDay-5+j))
 const label=date.toLocaleDateString('th-TH',{day:'numeric',month:'short',timeZone:'UTC'})
 return `<div class="v-day" title="${label} · ${v?fmt(v)+' ครั้ง':'ไม่มีข้อมูล'}"><div><i style="height:${v*100/peak}%"></i></div><small>${v?fmt(v):'–'}</small><small>${j===6?'วันนี้':['อา.','จ.','อ.','พ.','พฤ.','ศ.','ส.'][date.getUTCDay()]}</small></div>`
 }).join('')
 const visitBox=document.createElement('div')
 visitBox.className='visit-box'
 visitBox.innerHTML=`<a href="library.html" class="v-resource">แหล่งเรียนรู้ออนไลน์　↗</a>
 <div class="v-panel" role="region" aria-label="สถิติการเข้าชมเว็บไซต์">
 <div class="v-summary">
 <h2><svg viewBox="0 0 36 36" aria-hidden="true"><path d="M3 18Q18 -4 33 18Q18 40 3 18Z"/><circle cx="18" cy="18" r="5"/></svg>สถิติการเข้าชมเว็บไซต์</h2>
 <div class="v-total"><strong>${fmt(count)}</strong> ครั้งสะสม</div>
 <div class="v-numbers"><div>วันนี้ <strong>${fmt(week[6])}</strong></div><div>7 วันล่าสุด <strong>${fmt(sum)}</strong></div></div>
 </div>
 <div class="v-chart"><div class="v-head">ยอดเปิดหน้าเว็บรายวัน <small>7 วันล่าสุด</small></div><div class="v-bars">${chart}</div></div>
 <div class="v-note">${visitsSaved?'นับทุกครั้งที่เปิดหรือรีโหลดหน้าใดก็ได้ในเบราว์เซอร์นี้ · เริ่มเก็บยอดรายวันตั้งแต่เพิ่มกราฟ · – ไม่มีข้อมูล':'เบราว์เซอร์ปิดการจัดเก็บข้อมูล แสดงเฉพาะการเปิดหน้านี้'}</div>
 </div>`
 visitBox.querySelector('.v-panel').before(document.querySelector('.quick-menu'))
 document.querySelector('main').append(visitBox)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(([entry])=>{
 if(!entry.isIntersecting)return
 observer.disconnect()
 visitBox.classList.add('v-visible')
 const number=visitBox.querySelector('.v-total strong'),start=performance.now()
 function tick(now){const p=Math.max(0,Math.min(1,(now-start)/950));number.textContent=fmt(Math.round(count*(1-(1-p)**3)));if(p<1)requestAnimationFrame(tick)}
 requestAnimationFrame(tick)
 })
 observer.observe(visitBox)
 }
}


if(i===0){
 const refs=document.createElement('div')
 refs.className='home-refs'
 refs.append(...document.querySelectorAll('#learn > .ref'))
 document.querySelector('#learn').append(refs)
}

