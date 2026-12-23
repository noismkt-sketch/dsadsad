const names=['index','food','move','sleep','mind','team'],i=+document.body.dataset.page
const labels=['หน้าแรก','กินดี','ขยับกาย','นอนหลับ','สุขภาพใจ','ผู้จัดทำ']
const data=[
['สุขภาพดี','เริ่มที่ตัวเรา','เรียนรู้วิธีดูแลตัวเองง่าย ๆ สำหรับวัยเรียน<br>กินดี ขยับกาย นอนเต็มอิ่ม และดูแลใจให้สดใส','4 เรื่องน่ารู้ เพื่อสุขภาพดี'],
['กินให้หลากหลาย','อร่อยได้ทุกวัน','เริ่มที่จานข้าวของเรา ลองเพิ่มสีสันจากผักและผลไม้ แล้วเลือกน้ำเปล่าแทนน้ำหวาน','จัดมื้ออร่อยที่โรงเรียน','เติมสีให้จาน|ลองเลือกผักสองสี เช่น แตงกวากับแครอต กินคู่กับข้าวและไข่หรือปลา','เลือกธัญพืชเต็มเมล็ด|ลองผสมข้าวกล้องกับข้าวขาว หรือเลือกขนมปังโฮลวีตทำแซนด์วิช','เปลี่ยนของว่าง|ลองกินผลไม้สดทั้งชิ้นแทนขนมหวาน และพกขวดน้ำไปเติมระหว่างวัน'],
['ขยับวันละนิด','สนุกได้ทุกที่','เด็กและวัยรุ่นอายุ 5–17 ปี ควรทำกิจกรรมระดับปานกลางถึงหนักเฉลี่ยอย่างน้อยวันละ 60 นาทีตลอดสัปดาห์','ลองแบ่งเวลาในหนึ่งวัน','เช้า 15 นาที|เดินเร็วกับเพื่อนหรือผู้ปกครองในเส้นทางที่ปลอดภัย','พักกลางวัน 15 นาที|ชวนเพื่อนเล่นวิ่งไล่จับหรือกระโดดเชือกในสนาม','หลังเรียน 30 นาที|เตะบอล เต้น หรือปั่นจักรยาน เลือกสิ่งที่ชอบ หากเพิ่งเริ่มให้ค่อย ๆ เพิ่มเวลา'],
['หลับเต็มอิ่ม','ตื่นมาสดใส','เด็กอายุ 6–12 ปี ควรนอน 9–12 ชั่วโมงต่อวัน ส่วนวัยรุ่นอายุ 13–17 ปี ควรนอน 8–10 ชั่วโมง','เตรียมตัวก่อนเข้านอน','นับถอยหลังจากเวลาตื่น|ถ้าอายุ 11 ปี ต้องตื่นหกโมงเช้าและอยากหลับ 10 ชั่วโมง ให้ตั้งเป้าหลับสองทุ่ม','พักหน้าจอ|ปิดอุปกรณ์อิเล็กทรอนิกส์อย่างน้อย 30 นาทีก่อนนอน ลองอ่านนิทานแทน','ทำให้เป็นกิจวัตร|เข้านอนและตื่นเวลาเดิมทุกวัน จัดห้องให้เงียบ มืด และเย็นสบาย'],
['ฟังเสียงใจ','ใจดีกับตัวเอง','วันที่เหนื่อยหรือกังวล ลองหยุดฟังความรู้สึกของเรา และให้คนที่ไว้ใจช่วยรับฟัง','เมื่อเจอวันที่ไม่เป็นใจ','เรียกชื่อความรู้สึก|ลองเติมคำว่า “วันนี้ฉันรู้สึก… เพราะ…” เขียนไว้ในสมุดหรือวาดเป็นภาพก็ได้','แบ่งปัญหาเป็นขั้นเล็ก ๆ|ถ้ากังวลเรื่องการบ้าน ลองจดสิ่งที่ต้องทำ แล้วเลือกเริ่มทีละข้อ','ขอให้คนใกล้ตัวช่วย|ลองบอกครูหรือผู้ปกครองว่า “ช่วงนี้หนูไม่สบายใจ ขอคุยด้วยได้ไหม” โดยเฉพาะเมื่อกระทบการเรียนหรือการนอน'],
['รู้จักเรา','ทีมผู้จัดทำ','โรงเรียนวัดสามัคคีธรรม','ผู้จัดทำเว็บไซต์','ผู้จัดทำ|เด็กชายฐิติโชติ ชาวนา','ผู้จัดทำ|เด็กหญิงขวัญตา ใจหลัก','ครูผู้สอน|ครูสุรีรัตน์ พึ่งชอุ่ม']]
data.push(
['คืนนี้ควร','นอนกี่โมงดี','เลือกช่วงอายุและเวลาตื่น เพื่อดูช่วงเวลาที่ควรหลับและวางแผนพักหน้าจอ','วางแผนคืนนี้'],
['ทีละนิด','พิชิต 7 วัน','ทำวันละหนึ่งภารกิจ เลือกวันเริ่มต้นได้เอง แล้วกลับมาติ๊กสิ่งที่ทำสำเร็จ','บันทึกภารกิจของฉัน'],
['รู้จริงแค่ไหน','เรื่องสุขภาพ','ลองตอบ 5 คำถามจากทั้ง 4 บทเรียน พร้อมเฉลยและคำอธิบายทีละข้อ','ท้าทายความรู้'])
names.push('planner','challenge','quiz')
labels.push('เวลานอนของฉัน','ภารกิจ 7 วัน','แบบทดสอบ')
const gameLinks=[6,7,8].map(n=>`<a href="${names[n]}.html" ${i===n?'aria-current="page"':''}><em>${['⏰','📅','🏆'][n-6]}</em><div>${labels[n]}<small>${['คำนวณเวลาเข้านอน','สะสมดาวประจำสัปดาห์','ตอบคำถามเก็บคะแนน'][n-6]}</small></div>↗</a>`).join('')
const art=[
'<circle cx="120" cy="123" r="85" fill="#7764dc"/><circle cx="120" cy="115" r="85" fill="#ada5ff"/><circle cx="120" cy="115" r="71" fill="#293373"/><path d="M120 60v55l39 23" stroke="white" stroke-width="11" stroke-linecap="round" fill="none"/><circle cx="120" cy="115" r="10" fill="#ffce48"/><path d="M190 14a46 46 0 1 0 39 66Q178 80 190 14" fill="#ffda64"/>',
'<rect x="34" y="50" width="172" height="151" rx="25" fill="#008978"/><rect x="34" y="42" width="172" height="150" rx="25" fill="white"/><path d="M34 84V64Q34 42 58 42H182Q206 42 206 64V84" fill="#ff7869"/><path d="M77 29v27m86-27v27" stroke="#154764" stroke-width="14" stroke-linecap="round"/><path d="M83 133l24 23 49-48" stroke="#00b890" stroke-width="17" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
'<path d="M72 62H22Q22 122 95 122M168 62h50Q218 122 145 122" stroke="#ed9325" stroke-width="13" fill="none"/><path d="M110 124h20v54h-20z" fill="#e29424"/><path d="M54 37H186Q183 148 120 148Q57 148 54 37M73 192Q73 166 120 166T167 192" fill="#ffcb40"/><rect x="46" y="29" width="148" height="18" rx="9" fill="#ffe790"/><path d="M120 57l10 21 23 3-17 16 4 23-20-11-20 11 4-23-17-16 23-3Z" fill="#fffbea"/><rect x="58" y="188" width="124" height="22" rx="10" fill="#174968"/>']
names.push('library')
labels.push('แหล่งเรียนรู้')
data.push(['เปิดโลก','ความรู้สุขภาพ','เลือกหัวข้อที่สนใจ แล้วอ่านต่อจากหน่วยงานไทยและองค์กรระหว่างประเทศ','ค้นคว้าตามหัวข้อ'])
art.push('<circle cx="120" cy="94" r="72" fill="#4587ef"/><path fill="#76efb5" d="M54 76Q67 35 110 24L98 52 77 61 90 80 72 96ZM137 24Q180 34 190 78L173 93 148 74 126 87 116 58Z"/><path d="M25 99Q77 87 120 118Q163 87 215 99V190Q166 177 120 207Q74 177 25 190Z" fill="#fff8dc" stroke="#008c82" stroke-width="9" stroke-linejoin="round"/><path d="M120 118V203M44 126L95 135M44 149L95 158M145 135L193 126M145 158L193 149" stroke="#ffac37" stroke-width="8" stroke-linecap="round"/>')
const d=data[i],url=n=>names[n]+'.html',who='https://www.who.int/',sources=['',who+'health-topics/healthy-diet',who+'europe/news-room/fact-sheets/item/physical-activity','https://www.cdc.gov/sleep/about/',who+'news-room/fact-sheets/detail/adolescent-mental-health']
const icons=['🏡','🥗','⚽','🌙','💗','👥']
const logo='<a class="logo" href="index.html"><svg width="45" height="44" viewBox="0 0 48 44"><path fill="#00ae89" d="M24 42C-24 12 14 -11 24 8C35 -11 72 12 24 42"/><path d="M5 21H16L20 13L26 29L31 21H43" fill="none" stroke="white" stroke-width="3.4" stroke-linejoin="round"/></svg>สุขภาพดี</a>'

const visitDate=new Date()
const visitDay=Math.floor(Date.UTC(visitDate.getFullYear(),visitDate.getMonth(),visitDate.getDate())/86400000)
let count=1,historyDays={},visitsSaved=false
try{
 const old=Number(localStorage.healthVisits)
 count=Number.isSafeInteger(old)&&old>=0?old+1:1
 try{historyDays=JSON.parse(localStorage.healthWeek||'{}')||{}}catch{}
 historyDays=Object.fromEntries(Object.entries(historyDays).filter(([k,v])=>+k>visitDay-7&&+k<=visitDay&&Number.isSafeInteger(v)&&v>0))
 historyDays[visitDay]=(historyDays[visitDay]||0)+1
 localStorage.healthVisits=count
 localStorage.healthWeek=JSON.stringify(historyDays)
 visitsSaved=true
}catch{historyDays={[visitDay]:1};count=1}
const topics=[1,2,3,4],purpose='<aside><h2>จุดประสงค์ของเว็บไซต์</h2>เพื่อให้นักเรียนเข้าใจการดูแลสุขภาพกายและใจ เลือกพฤติกรรมที่เหมาะกับวัย และลองทำสิ่งเล็ก ๆ ที่ทำได้จริงทั้งที่บ้านและโรงเรียน</aside>'
;(document.getElementById('home-content') || document.body).innerHTML=`<header id="top"><div>${logo}<button aria-expanded="false" aria-label="เมนู">☰</button><nav>${labels.slice(0,6).map((l,n)=>`${n===5?'<div class="menu-tools"><button aria-expanded="false" aria-controls="tools">กิจกรรม ✦ ▾</button><div id="tools" hidden>'+gameLinks+'</div></div><a href="library.html">แหล่งเรียนรู้</a>':''}<a href="${url(n)}" class="${i===n?'on':''}">${l}</a>`).join('')}</nav></div></header>
<main><section><article><b>✦　สุขภาพดีในวัยเรียน</b><h1>${d[0]}<br><span>${d[1]}</span></h1><p>${d[2]}</p><a class="cta" href="#learn">${i===9?'เลือกแหล่งเรียนรู้':i>=6?'เริ่มกิจกรรม':i?'อ่านเพิ่มเติม':'เริ่มเรียนรู้'}　↓</a>${!i?'<a class="quiz" href="quiz.html">▷　เล่นแบบทดสอบ</a>':''}</article>${i>=6?`<svg class="badge-art" viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="115" fill="#ffffff85"/><g transform="rotate(-7 120 120)">${art[i-6]}</g></svg>`:`<figure role="img" aria-label="${d[0]}" style="background-position:${i%2*100}% ${Math.floor(i/2)*50}%"></figure>`}</section>
<div id="learn"><h2>${d[3]}</h2><div class="cards">${i?d.slice(4).map((s,j)=>`<div><strong>0${j+1}</strong><h3>${s.split('|')[0]}</h3>${s.split('|')[1]}</div>`).join(''):topics.map(n=>`<a href="${url(n)}"><em>${icons[n]}</em><h3>${labels[n]}　↗</h3>${data[n][0]}</a>`).join('')}</div>
${!i?`<h2 class="play-heading">กิจกรรมสุขภาพ</h2><div class="tiles">${gameLinks}</div>`:''}${!i||i===5?purpose:''}
${!i?'<aside id="test"><h2>ลองตอบดูสิ</h2>ควรปิดหน้าจอก่อนนอนอย่างน้อยกี่นาที?<br><button>5 นาที</button> <button>30 นาที</button><p aria-live="polite"></p></aside>':''}
${i===5?'':`<h3>แหล่งข้อมูลอ้างอิง</h3>${(i===6?[3]:i>=7?topics:i?[i]:topics).map(n=>`<a class="ref" href="${sources[n]}">${n===3?'CDC':'WHO'} · ${labels[n]} ↗</a>`).join('')}`}</div></main>
<footer class="site-end">
<svg class="tide" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
<path fill="#b9f5df" d="M0 42Q240 -28 585 38T1100 34Q1300 -5 1440 23V90H0Z"/>
<path fill="#18b59d" d="M0 56Q260 100 570 48T1080 50Q1300 86 1440 30V90H0Z"/>
<path fill="#092d43" d="M0 58Q245 2 610 57T1150 55Q1310 20 1440 47V90H0Z"/>
</svg>
<div class="end-inner"><div class="end-grid">
<div class="end-brand">
<a href="index.html" class="end-title"><span class="end-mark">${logo.slice(logo.indexOf('<svg'),logo.indexOf('</svg>')+6)}</span>สุขภาพดีเริ่มที่ตัวเรา</a>
<div>สื่อการเรียนรู้เพื่อสุขภาพกายและใจของวัยเรียน</div>
<a class="school" href="team.html"><svg viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7"/></svg>โรงเรียนวัดสามัคคีธรรม</a>
</div>
<div class="end-links"><h3>สำรวจเว็บไซต์</h3><div>${labels.map((l,n)=>`<a href="${url(n)}" ${n===i?'aria-current="page"':''}>${l}</a>`).join('')}</div></div>
<div class="end-info"><h3><a href="library.html">แหล่งเรียนรู้ออนไลน์ ↗</a></h3>
<div class="resources">${[['WHO',who],['CDC','https://www.cdc.gov/'],['UNICEF','https://www.unicef.org/']].map(([name,link])=>`<a href="${link}">${name} <small>↗</small></a>`).join('')}</div>
<div class="visits"><svg viewBox="0 0 24 24"><path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/></svg><div>สถิติการเข้าชม<small>ในเบราว์เซอร์นี้</small></div><b>${count.toLocaleString('th-TH')} <small>ครั้ง</small></b></div>
</div></div>
<div class="end-base"><a href="team.html">รู้จักผู้จัดทำ　↗</a>
<svg aria-hidden="true" viewBox="0 0 160 32"><path d="M1 16H53L61 9L69 24L78 2L88 30L96 12L102 16H159"/></svg>
<a href="#top">กลับขึ้นด้านบน <span>↑</span></a></div>
</div></footer>`
document.querySelector('header button').onclick=e=>e.target.setAttribute('aria-expanded',document.querySelector('nav').classList.toggle('open'))
document.querySelectorAll('#test button').forEach((btn,j)=>btn.onclick=()=>document.querySelector('#test p').textContent=j?'ถูกต้อง! พักหน้าจออย่างน้อย 30 นาที':'ลองอีกครั้ง ให้เวลาตัวเองพักมากกว่านี้นะ')

const lessons = [
[
['หนึ่งวันของเรากับสุขภาพทั้งสี่ด้าน','ลองนึกถึงวันที่ต้องนำเสนองานหน้าชั้น ถ้าคืนก่อนมัวแต่ซ้อมจนดึก เช้าวันรุ่งขึ้นเราอาจง่วงและจำสิ่งที่ซ้อมได้ยาก ลองแบ่งเวลาซ้อมให้เร็วขึ้น จัดกระเป๋าก่อนนอน และเผื่อเวลาตอนเช้าไว้กินข้าวกับครอบครัว'],
['เลือกเรื่องที่จะเริ่มจากชีวิตจริง','ถ้าอยากเล่นกับเพื่อนแต่ไม่ชอบแข่งขัน ลองเริ่มจากบทขยับกาย ถ้ามักหยิบโทรศัพท์ขึ้นมาดูจนดึก ลองอ่านบทนอนหลับ แล้วนับย้อนจากเวลาที่ต้องตื่นไปโรงเรียน'],
['ตั้งเป้าที่สังเกตได้','เปลี่ยนคำว่า “จะดูแลตัวเองให้ดีขึ้น” เป็น “หลังเลิกเรียนวันจันทร์ พุธ และศุกร์ ฉันจะเดินกับพี่ 15 นาที” เมื่อถึงวันศุกร์ ลองทบทวนว่าวันไหนทำได้ อะไรช่วยให้ทำได้ และมีอะไรที่อยากปรับ']
],
[
['จานเดียวมีสารอาหารอะไรบ้าง','ลองแยกส่วนประกอบของข้าวผัดไข่ ข้าวให้คาร์โบไฮเดรตที่ร่างกายใช้เป็นพลังงาน ไข่ให้โปรตีนที่ช่วยในการเจริญเติบโต น้ำมันที่ใช้ผัดให้ไขมัน ส่วนแครอตและคะน้าเพิ่มใยอาหาร วิตามิน และแร่ธาตุ ลองดูว่าจานของเรามีส่วนประกอบอะไรบ้าง'],
['ผลไม้ทั้งผลกับน้ำผลไม้ต่างกันอย่างไร','ส้มเป็นกลีบยังมีเนื้อและเยื่อที่ให้ใยอาหาร เมื่อนำไปคั้นแล้วกรองกาก ใยอาหารส่วนหนึ่งจะหายไป แม้น้ำผลไม้ไม่ได้เติมน้ำตาล ก็ยังมีน้ำตาลจากผลไม้อยู่ เวลากระหายน้ำลองเลือกน้ำเปล่า แล้วเก็บส้มไว้เคี้ยวเป็นของว่าง'],
['รสเค็มซ่อนอยู่ตรงไหน','ก๋วยเตี๋ยวหนึ่งชามอาจมีโซเดียมจากน้ำซุป ลูกชิ้น และเครื่องปรุงอยู่แล้ว ลองชิมก่อนเติมน้ำปลา หากอยากได้รสเปรี้ยว ลองบีบมะนาวแทนการเติมเครื่องปรุงทุกอย่างตามความเคยชิน'],
['อ่านฉลากที่ร้านสหกรณ์','สมมติว่านมปรุงแต่งหนึ่งขวดมี 2 หน่วยบริโภค และระบุน้ำตาล 6 กรัมต่อหน่วย ถ้าดื่มหมดขวดจะได้น้ำตาลรวม 12 กรัม เวลาเปรียบเทียบสองยี่ห้อ ให้ดูว่าตัวเลขบนฉลากคิดจากปริมาณเท่ากันหรือยัง']
],
[
['หัวใจเต้นเร็วขึ้นแค่ไหน','ลองสังเกตลมหายใจตอนนั่งอ่านหนังสือ แล้วเทียบกับตอนเดินเร็วรอบสนาม เมื่อขยับระดับปานกลาง หัวใจจะเต้นเร็วขึ้นและหายใจแรงขึ้น ส่วนการวิ่งไล่จับเร็ว ๆ มักทำให้หายใจแรงกว่าเดินเร็ว กิจกรรมเดียวกันอาจเหนื่อยต่างกันในแต่ละคน'],
['เล่นอย่างไรให้ได้ฝึกหลายส่วน','การปั่นจักรยานต่อเนื่องช่วยฝึกหัวใจและปอด การปีนเครื่องเล่นที่เหมาะกับวัยใช้แรงกล้ามเนื้อแขนและลำตัว ส่วนการกระโดดเชือกช่วยเสริมความแข็งแรงของกระดูก กิจกรรมหนึ่งอย่างอาจฝึกได้หลายส่วนพร้อมกัน'],
['วางแผนให้ครบทั้งสัปดาห์','ให้เวลาส่วนใหญ่เป็นกิจกรรมแอโรบิก เช่น เดินเร็วหรือเต้น และรวมกิจกรรมระดับหนัก กิจกรรมเสริมกล้ามเนื้อ และกิจกรรมเสริมกระดูกแต่ละประเภทอย่างน้อย 3 วันต่อสัปดาห์ เช่น วันจันทร์ พุธ และศุกร์ สลับวิ่งเล่น ปีนป่าย และกระโดดเชือก'],
['ถ้าฝนตกหรือไม่มีสนาม','ลองเปิดเพลงที่ชอบแล้วชวนคนในบ้านเต้น เคลียร์พื้นที่ให้พ้นของที่สะดุดได้ หากต้องนั่งบนเก้าอี้ ลองขยับแขนตามจังหวะในช่วงที่สบาย เลือกท่าที่เหมาะกับความสามารถของตัวเอง']
],
[
['ทำไมคืนก่อนสอบจึงสำคัญ','การนอนเพียงพอช่วยเรื่องความจำและสมาธิ ลองจัดเวลาอ่านหนังสือเป็นช่วงตั้งแต่หลังเลิกเรียน ก่อนเข้านอนให้จดหัวข้อที่อยากทบทวนตอนเช้า จะได้รู้ว่าพรุ่งนี้ควรเริ่มตรงไหน'],
['นับเวลาหลับให้ตรงกับชีวิตจริง','สมมติว่าอายุ 12 ปีและต้องตื่นเวลา 06.00 น. ถ้าหลับเวลา 21.00 น. และหลับต่อเนื่อง จะได้นอน 9 ชั่วโมง แต่ถ้าขึ้นเตียงตอนสามทุ่มแล้วยังอ่านการ์ตูนถึงสี่ทุ่ม เวลาหลับจริงจะเหลือเพียง 8 ชั่วโมง'],
['สำรวจสิ่งที่ทำให้นอนยาก','ลองสังเกตว่าช่วงบ่ายดื่มชา กาแฟ หรือน้ำอัดลมที่มีคาเฟอีนหรือเปล่า เลี่ยงคาเฟอีนช่วงบ่ายและเย็น ก่อนนอนลองปิดเสียงแจ้งเตือนและวางโทรศัพท์ให้ห่างจากเตียง'],
['นอนครบแล้วทำไมยังง่วง','คุณภาพการนอนก็สำคัญ หากตื่นบ่อยกลางคืนหรือง่วงมากระหว่างวันแม้มีเวลานอนเพียงพอ ลองบันทึกเวลาเข้านอน เวลาตื่น และช่วงที่ตื่นกลางดึก หากเกิดขึ้นเป็นประจำ ให้บอกผู้ปกครองเพื่อปรึกษาบุคลากรทางการแพทย์']
],
[
['ความเครียดบอกอะไรเรา','ก่อนออกไปพูดหน้าชั้น เราอาจใจเต้นเร็วหรือรู้สึกปั่นป่วนในท้อง ความกังวลเล็กน้อยอาจกระตุ้นให้เราอยากเตรียมตัว ลองถามตัวเองว่า “ตอนนี้ฉันกลัวเรื่องไหนที่สุด” ถ้ากลัวลืมคำพูด ลองจดคำสำคัญสามคำลงในบัตรช่วยจำ'],
['แยกสิ่งที่เกิดขึ้นกับสิ่งที่เราคิด','เพื่อนเดินผ่านแล้วไม่ได้ทักคือสิ่งที่เราสังเกตเห็น ส่วน “เพื่อนคงโกรธเรา” เป็นข้อคาดเดา เพื่อนอาจกำลังรีบหรือมองไม่เห็นเรา เมื่อพร้อม ลองถามว่า “เมื่อเช้าเราเห็นเธอเดินเร็วมาก ทุกอย่างโอเคไหม”'],
['ฟังเพื่อนอย่างไรเมื่อเขาเสียใจ','ถ้าเพื่อนผิดหวังกับคะแนน ลองถามว่า “อยากให้เราฟัง หรืออยากให้ช่วยคิดวิธีทบทวนบทเรียนด้วยกัน” ให้เวลาเพื่อนตอบและฟังจนจบ หลีกเลี่ยงการเปรียบเทียบคะแนนกับคนอื่น'],
['เมื่อปัญหาใหญ่เกินรับมือคนเดียว','ถ้าถูกกลั่นแกล้ง ให้ไปอยู่ใกล้ผู้ใหญ่ที่ไว้ใจได้ เล่าว่าเกิดอะไรขึ้น ที่ไหน และเมื่อไร หากคนแรกยังช่วยไม่ได้ ให้บอกผู้ใหญ่อีกคน หากเพื่อนบอกว่ากำลังตกอยู่ในอันตราย ให้รีบขอความช่วยเหลือจากผู้ใหญ่ทันที']
],
[
['วิธีใช้เว็บไซต์ในห้องเรียน','แบ่งกลุ่มเลือกหัวข้อที่สนใจ อ่านบทเรียนแล้วช่วยกันยกตัวอย่างจากชีวิตที่โรงเรียน เช่น มื้อกลางวันที่โรงอาหาร หรือกิจกรรมช่วงพัก จากนั้นให้แต่ละกลุ่มเสนอสิ่งที่ทำได้หนึ่งอย่างภายในสัปดาห์นี้'],
['วิธีตรวจสอบข้อมูล','เปิดลิงก์อ้างอิงท้ายบท ดูชื่อหน่วยงานและช่วงอายุที่คำแนะนำนั้นกล่าวถึง แล้วลองเปรียบเทียบกับเนื้อหาที่อ่าน ตัวอย่างเช่น เวลาในการนอนของเด็กอายุ 12 ปีและ 13 ปีอยู่คนละช่วงคำแนะนำ'],
['ชวนครอบครัวมีส่วนร่วม','เลือกกิจกรรมที่ทำร่วมกันได้ เช่น เตรียมผลไม้สำหรับวันพรุ่งนี้หรือเดินเล่นหลังเลิกเรียน เมื่อครบสัปดาห์ ลองผลัดกันเล่าว่าชอบกิจกรรมใดและอยากให้คนในบ้านช่วยอะไรเพิ่มเติม']
]]
const practice=[
'วาดช่อง 7 ช่องลงในสมุด เขียนเป้าหมายหนึ่งข้อไว้ด้านบน ทำเครื่องหมายในวันที่ได้ลองทำ แล้ววงวันที่ทำได้ง่ายที่สุด พร้อมเขียนเหตุผลสั้น ๆ',
'วาดจานอาหารมื้อกลางวันของวันนี้ เขียนชื่อวัตถุดิบให้ครบ แล้วลองออกแบบมื้อพรุ่งนี้โดยเปลี่ยนวัตถุดิบหนึ่งอย่าง เช่น เพิ่มถั่วฝักยาวในข้าวผัด',
'จดเวลาเริ่มและหยุดเล่นแต่ละช่วงตลอดสัปดาห์ รวมจำนวนนาทีที่ขยับระดับปานกลางถึงหนักแล้วหารด้วย 7 เพื่อหาค่าเฉลี่ยต่อวัน',
'บันทึกเวลาที่คาดว่าหลับและเวลาตื่น 3 คืนติดกัน พร้อมให้คะแนนความสดชื่นตอนเช้า 1–5 ลองสังเกตว่าคืนที่ตื่นมาสดชื่นมีอะไรต่างจากคืนอื่น',
'เขียนสามประโยคลงในสมุดส่วนตัว “วันนี้เกิดอะไรขึ้น…” “ฉันรู้สึก…” และ “สิ่งที่อยากขอให้ช่วยคือ…” เลือกเองว่าจะเก็บไว้อ่านหรือเล่าให้คนที่ไว้ใจฟัง',
'หลังเรียนจบ ลองอธิบายหนึ่งเรื่องด้วยคำของตัวเอง บอกแหล่งข้อมูลที่ใช้ และยกตัวอย่างว่าจะนำไปใช้ที่บ้านอย่างไร']
const review=[
['ถ้าขนมหนึ่งถุงมี 3 หน่วยบริโภค น้ำตาลหน่วยละ 4 กรัม ทั้งถุงมีน้ำตาลเท่าไร','12 กรัม เพราะ 3 × 4 = 12 ต้องดูจำนวนหน่วยต่อถุงด้วยเสมอ'],
['ถ้าเดินเร็ว 20 นาทีและเต้นระดับปานกลาง 25 นาที จะเพิ่มอีกกี่นาทีจึงครบ 60 นาที','อีก 15 นาที เพราะทำไปแล้ว 45 นาที ลองเลือกกิจกรรมที่ชอบมาเติมช่วงเวลานี้'],
['เด็กอายุ 11 ปี หลับ 22.00 น. ตื่น 06.00 น. นอนพอไหม','หลับต่อเนื่องได้ 8 ชั่วโมง ยังต่ำกว่าช่วงแนะนำ 9–12 ชั่วโมง หากต้องตื่นเวลาเดิม ลองขยับเวลาหลับให้เร็วขึ้นอย่างน้อยหนึ่งชั่วโมง'],
['เพื่อนไม่ตอบข้อความ แปลว่าเพื่อนโกรธแน่ ๆ หรือเปล่า','ยังสรุปไม่ได้ เรารู้แค่ว่าเพื่อนยังไม่ตอบ ลองให้เวลาเพื่อน แล้วค่อยถามเมื่อได้คุยกัน']]
const extra=[null,['WHO · องค์ประกอบของอาหารที่ดี','https://www.who.int/news-room/fact-sheets/detail/healthy-diet'],['CDC · กิจกรรมสำหรับเด็กและวัยรุ่น','https://www.cdc.gov/physical-activity-basics/guidelines/children.html'],null,['UNICEF · เข้าใจความเครียดในเด็ก','https://www.unicef.org/parenting/mental-health/what-is-stress']]
if(i<6){const block=document.createElement('div')
block.className='reading'
block.innerHTML=`<h2>${['เริ่มดูแลตัวเองอย่างไร','รู้ทันอาหารในจาน','รู้จักการออกแรง','สำรวจการนอนของเรา','รับมือวันที่ใจวุ่นวาย','เรียนรู้ร่วมกัน'][i]}</h2>
${lessons[i].map(([title,body])=>`<h3>${title}</h3><p>${body}</p>`).join('')}
<aside><h3>ลองทำดู</h3>${practice[i]}</aside>
${i===5?'':`<h3>คำถามทบทวน · กดเพื่อดูเฉลย</h3>${(i?[review[i-1]]:review).map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}`}`
const anchor=document.querySelector('#test')||document.querySelector('#learn > h3')
if(anchor)anchor.before(block)
else document.querySelector('#learn').append(block)
if(extra[i])document.querySelector('#learn').insertAdjacentHTML('beforeend',`<a class="ref" href="${extra[i][1]}">${extra[i][0]} ↗</a>`)


}
const $=s=>document.querySelector(s),toggle=$('.menu-tools button'),panel=$('#tools')
function showTools(open){toggle.setAttribute('aria-expanded',open);panel.hidden=!open}
toggle.onclick=()=>showTools(panel.hidden)
document.addEventListener('click',e=>{if(!e.target.closest('.menu-tools'))showTools(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){showTools(false);$('nav').classList.remove('open');$('header button').setAttribute('aria-expanded',false)}})
const box=$('.cards')
if(i>=6)box.className='activity'
if(i===6){
box.innerHTML='<label>ช่วงอายุ<select><option>6–12 ปี</option><option>13–17 ปี</option></select></label><label>เวลาตื่น<input type="time" value="06:00"></label><output></output>'
const clock=m=>new Date((m+1440)*60000).toISOString().slice(11,16)
box.oninput=()=>{
const [max,min]=$('select').selectedIndex?[10,8]:[12,9],t=$('input').valueAsNumber/60000
$('output').innerHTML=isNaN(t)?'กรุณาเลือกเวลาตื่น':`ควรหลับในช่วง <h3>${clock(t-max*60)} – ${clock(t-min*60)} น.</h3>เพื่อให้นอน ${min}–${max} ชั่วโมงก่อนตื่น<br>ถ้าตั้งใจหลับ ${clock(t-min*60)} น. ลองปิดหน้าจอตั้งแต่ ${clock(t-min*60-30)} น. หรือเร็วกว่านั้น และเผื่อเวลาที่ใช้กว่าจะหลับ`
}
box.oninput()
}
if(i===7){
let saved=[]
try{saved=JSON.parse(localStorage.weekPlan||'[]')}catch{}
box.innerHTML='<output></output><progress max="7"></progress>'+['เติมผักอีกหนึ่งสีในจานข้าว','ชวนเพื่อนเดินเร็ว 15 นาที','ปิดหน้าจอก่อนนอนครึ่งชั่วโมง','เขียนสิ่งที่ทำให้ยิ้มได้วันนี้','เลือกน้ำเปล่าแทนน้ำหวานหนึ่งมื้อ','เปิดเพลงโปรดแล้วเต้นให้จบเพลง','เล่าให้คนในบ้านฟังว่าอยากทำข้อไหนต่อ'].map((v,k)=>`<label><input type="checkbox" ${saved[k]?'checked':''}> วันที่ ${k+1} · ${v}</label>`).join('')+'<small>บันทึกไว้ในเบราว์เซอร์นี้ แตะซ้ำเพื่อยกเลิก</small>'
box.onchange=e=>{
const plan=[...box.querySelectorAll('input')].map(el=>el.checked),n=plan.filter(Boolean).length
$('progress').value=n
$('output').textContent='⭐ '+n+' / 7 ดาว '+(n===7?'สำเร็จครบสัปดาห์แล้ว!':'')
if(e&&n===7)window.earn(9);try{localStorage.weekPlan=JSON.stringify(plan)}catch{$('main small').textContent='บันทึกได้เฉพาะขณะเปิดหน้านี้'}
}
box.onchange()
}
if(i===8){
const qs=[...review.map(([q,a],k)=>[q,[['4 กรัม','12 กรัม'],['15 นาที','25 นาที'],['พอ','ยังไม่พอ'],['ยังสรุปไม่ได้','ใช่แน่นอน']][k],1-k%2,a]),['ควรพักหน้าจอก่อนนอนอย่างน้อยกี่นาที',['10 นาที','30 นาที'],1,'CDC แนะนำให้ปิดอุปกรณ์อิเล็กทรอนิกส์อย่างน้อย 30 นาทีก่อนนอน']]
let k=0,score=0
function render(){
if(k===qs.length){window.earn(8);
box.innerHTML=`<h3>🏆 ได้ ${score} จาก 5 คะแนน</h3><button>ลองอีกครั้ง</button>`
box.querySelector('button').onclick=()=>{k=score=0;render()}
return}
const [q,choices,right,why]=qs[k]
box.innerHTML=`ข้อ ${k+1} / 5 <progress value="${k+1}" max="5"></progress><h3>${q}</h3>${choices.map(v=>`<button>${v}</button>`).join(' ')}<div aria-live="polite"></div>`
box.querySelectorAll('button').forEach((btn,j)=>btn.onclick=()=>{
box.querySelectorAll('button').forEach(b=>b.disabled=true)
if(j===right)score++
box.querySelector('div').innerHTML=`<output>${j===right?'ถูกต้อง!':'คำตอบคือ '+choices[right]} · ${why}</output><button>${k===4?'ดูคะแนน':'ข้อต่อไป'} →</button>`
box.querySelector('[aria-live] button').onclick=()=>{k++;render()}
})
}
render()
}


if(i===9){
 $('nav a[href="library.html"]').setAttribute('aria-current','page')
 const entries=[
 [0,'สสส.','บทความและสื่อสร้างเสริมสุขภาพสำหรับใช้ในชีวิตประจำวัน','https://www.thaihealth.or.th/'],
 [4,'กรมสุขภาพจิต','ค้นหาความรู้เรื่องอารมณ์ ความเครียด และบริการด้านสุขภาพใจ','https://www.dmh.go.th/'],
 [0,'ยูนิเซฟ ประเทศไทย','สำรวจเรื่องสุขภาวะ การเรียนรู้ และสิทธิเด็ก','https://www.unicef.org/thailand/th'],
 [1,'WHO · อาหารเพื่อสุขภาพ','อ่านเรื่องอาหารที่หลากหลาย ผัก ผลไม้ และการลดหวานเค็ม',sources[1]],
 [2,'CDC · กิจกรรมสำหรับเด็ก','ดูตัวอย่างการออกกำลังกายและการฝึกกล้ามเนื้อสำหรับวัยเรียน',extra[2][1]],
 [3,'CDC · การนอน','ดูตารางชั่วโมงนอนตามอายุและวิธีเตรียมตัวก่อนนอน',sources[3]],
 [4,'UNICEF · ความเครียดในเด็ก','ทำความเข้าใจสัญญาณความเครียดและวิธีช่วยเหลือเด็ก',extra[4][1]],
 [2,'WHO · การเคลื่อนไหว','ศึกษาคำแนะนำเกี่ยวกับการขยับร่างกายในแต่ละช่วงวัย',sources[2]],
 [4,'WHO · สุขภาพใจวัยรุ่น','อ่านเรื่องปัจจัยที่ส่งผลต่อสุขภาพจิตและการดูแลวัยรุ่น',sources[4]]]
 box.className='library'
 box.innerHTML='<div class="filters">'+['ทั้งหมด','ภาษาไทย',...labels.slice(1,5)].map((l,n)=>`<button aria-pressed="${!n}">${l}</button>`).join('')+'</div><div class="results" aria-live="polite"></div><div class="shelves">'+entries.map(([tag,title,desc,href],n)=>`<a href="${href}" target="_blank" rel="noopener noreferrer"><strong>${n<3?'ภาษาไทย':'English'} · ${tag?labels[tag]:'สุขภาพทั่วไป'} ↗</strong><h3>${title}</h3>${desc}</a>`).join('')+'</div>'
 const filters=box.querySelectorAll('button')
 filters.forEach((btn,k)=>btn.onclick=()=>{
  filters.forEach(el=>el.setAttribute('aria-pressed',el===btn))
  let total=0
  box.querySelectorAll('.shelves a').forEach((el,n)=>{
   el.hidden=!(k===0||(k===1?n<3:entries[n][0]===k-1))
   if(!el.hidden)total++
  })
  $('.results').textContent=total+' แหล่งเรียนรู้ · ลิงก์เปิดในแท็บใหม่'
 })
 filters[0].click()
}
if(i===0){
 const shortcuts=[
 [1,'กินดี','#68dc96','#00955d','M32 24C10 12 10 39 23 49Q27 52 32 49Q38 52 42 48C55 29 48 16 32 24ZM32 21Q32 10 44 12Q43 20 32 21Z'],
 [2,'ขยับกาย','#ffb055','#ed5a23','M34 16a4 4 0 1 0 8 0a4 4 0 1 0-8 0M16 29l9-7 10 3 6 8 9-3M34 26l-8 11 12 4 4 10M27 37l-7 8H11'],
 [3,'นอนหลับ','#ab94ff','#6544cc','M31 16A18 18 0 1 0 49 39Q27 42 31 16ZM44 12Q44 21 52 22Q44 23 44 31Q43 23 36 22Q43 21 44 12Z'],
 [4,'สุขภาพใจ','#ff96b1','#e62c63','M32 50C-4 29 20 6 32 23C45 6 67 30 32 50ZM24 31v1m16-1v1m-13 5q5 6 10 0'],
 [6,'วางแผนนอน','#75caff','#2364d9','M32 19a15 15 0 1 0 .1 0M32 26v9l7 4M14 21l7-7m22 0 7 7M22 47l-3 4m23-4 3 4'],
 [7,'ภารกิจ 7 วัน','#44ddd2','#008987','M16 21Q16 18 20 18H44Q48 18 48 22V46Q48 49 44 49H20Q16 49 16 46ZM24 14v8m16-8v8M16 28h32M25 38l5 5 9-10'],
 [8,'แบบทดสอบ','#ffcf4d','#ed8900','M21 16H43Q43 39 32 39Q21 39 21 16ZM21 21H13Q13 32 24 32M43 21H51Q51 32 40 32M32 39v10M23 50h18'],
 [9,'แหล่งเรียนรู้','#83a7ff','#414fc5','M32 23Q23 16 13 19V44Q24 41 32 48Q40 41 51 44V19Q41 16 32 23V48M20 27l5 1m-5 6 5 1m14-7 5-1m-5 8 5-1'],
 [5,'ผู้จัดทำ','#5bd1fa','#007ca1','M25 17a7 7 0 1 0 .1 0M12 47Q12 36 25 36T38 47ZM39 19a6 6 0 0 1 0 12M42 37Q51 37 52 47H45']
 ]
 const dock=document.createElement('div')
 dock.className='quick-menu'
 dock.setAttribute('role','navigation')
 dock.setAttribute('aria-label','เมนูลัด')
 dock.innerHTML=shortcuts.map(([n,label,light,dark,path])=>`<a href="${url(n)}" style="--light:${light};--deep:${dark}"><div><svg viewBox="0 0 64 64" aria-hidden="true"><path d="${path}"/></svg></div>${label}</a>`).join('')
 document.querySelector('main section').after(dock)
}

if(i===0){
 const bar=document.createElement('div')
 bar.className='welcome'
 const greeting='ยินดีต้อนรับทุกท่านที่มาเยี่ยมชมเว็บไซต์ “สุขภาพดีเริ่มที่ตัวเรา”'
 const line=greeting+' <i aria-hidden="true">✦</i> โรงเรียนวัดสามัคคีธรรม <i aria-hidden="true">✦</i> มาค้นพบวิธีดูแลกายและใจให้สดใสไปด้วยกันนะคะ'
 bar.innerHTML=`<div class="welcome-inner"><div class="hello"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3 9h5l10-5v15L8 15H3zM8 9v6m-4 0 2 6h4l-2-6m13-6q2 3 0 6"/></svg>ยินดีต้อนรับ</div><div class="ticker"><div class="track"><div>${line}</div><div aria-hidden="true">${line}</div></div></div><button type="button" aria-label="หยุดข้อความวิ่ง"></button></div>`
 document.querySelector('header').after(bar)
 const control=bar.querySelector('button')
 control.onclick=()=>{
  const paused=bar.classList.toggle('paused')
  control.setAttribute('aria-label',paused?'เล่นข้อความวิ่งต่อ':'หยุดข้อความวิ่ง')
 }
}



