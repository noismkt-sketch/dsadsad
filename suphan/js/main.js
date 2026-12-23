const page = document.body.dataset.page || "";

document.querySelectorAll(".drop > button").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const drop = btn.parentElement;
    document.querySelectorAll(".drop").forEach((d) => { if (d !== drop) d.classList.remove("open"); });
    drop.classList.toggle("open");
    btn.setAttribute("aria-expanded", drop.classList.contains("open"));
  });
});
document.addEventListener("click", () => document.querySelectorAll(".drop").forEach((d) => d.classList.remove("open")));

const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".main-nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
}

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add("show"); });
}, { threshold: 0.16 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

const visitKey = "suphanLocalVisits";
const weekKey = "suphanLocalWeek";
const today = new Date();
const dayId = Math.floor(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000);
let total = 1;
let week = {};
try {
  const old = Number(localStorage.getItem(visitKey));
  total = Number.isSafeInteger(old) && old >= 0 ? old + 1 : 1;
  try { week = JSON.parse(localStorage.getItem(weekKey) || "{}") || {}; } catch { week = {}; }
  week = Object.fromEntries(Object.entries(week).filter(([k, v]) => +k > dayId - 7 && +k <= dayId && Number.isSafeInteger(v) && v > 0));
  week[dayId] = (week[dayId] || 0) + 1;
  localStorage.setItem(visitKey, String(total));
  localStorage.setItem(weekKey, JSON.stringify(week));
} catch {
  week = { [dayId]: 1 };
}

const totalEl = document.querySelector("[data-visit-total]");
const todayEl = document.querySelector("[data-visit-today]");
const weekEl = document.querySelector("[data-visit-week]");
const bars = document.querySelector("[data-visit-bars]");
if (totalEl) totalEl.textContent = total.toLocaleString("th-TH");
if (todayEl) todayEl.textContent = (week[dayId] || 1).toLocaleString("th-TH");
if (weekEl) weekEl.textContent = Object.values(week).reduce((a, b) => a + b, 0).toLocaleString("th-TH");
if (bars) {
  const days = [...Array(7)].map((_, i) => dayId - 6 + i);
  const peak = Math.max(1, ...days.map((d) => week[d] || 0));
  bars.innerHTML = days.map((d) => {
    const v = week[d] || 0;
    const date = new Date(d * 86400000);
    const label = date.toLocaleDateString("th-TH", { weekday: "short", timeZone: "UTC" });
    return `<span title="${label} ${v} ครั้ง"><i style="height:${Math.max(8, v * 100 / peak)}%"></i></span>`;
  }).join("");
}

const knowledge = [
  { keys: ["สุพรรณ", "จังหวัด", "คำขวัญ", "ที่ตั้ง"], answer: "สุพรรณบุรีเป็นจังหวัดภาคกลาง ห่างกรุงเทพฯ ประมาณ 107 กิโลเมตร มีแม่น้ำท่าจีนไหลผ่าน คำขวัญคือ เมืองยุทธหัตถี วรรณคดีขึ้นชื่อ เลื่องลือพระเครื่อง รุ่งเรืองเกษตรกรรม สูงล้ำประวัติศาสตร์ แหล่งปราชญ์ศิลปิน ภาษาถิ่นชวนฟัง" },
  { keys: ["หลวงพ่อโต", "วัดป่า", "เลไลยก์", "ป่าเลไลยก์"], answer: "วัดป่าเลไลยก์วรวิหารอยู่ตำบลรั้วใหญ่ อำเภอเมืองสุพรรณบุรี มีหลวงพ่อโต พระพุทธรูปปางป่าเลไลยก์นั่งห้อยพระบาท สูงราว 23 เมตร และเกี่ยวข้องกับวรรณคดีขุนช้างขุนแผน" },
  { keys: ["ดอนเจดีย์", "ยุทธหัตถี", "นเรศวร"], answer: "พระบรมราชานุสรณ์ดอนเจดีย์อยู่ที่อำเภอดอนเจดีย์ สร้างเพื่อรำลึกสงครามยุทธหัตถีของสมเด็จพระนเรศวรมหาราช มีพระบรมราชานุสาวรีย์ทรงช้างและเจดีย์ทรงลังกาสูงประมาณ 66 เมตร" },
  { keys: ["สามชุก", "ตลาดร้อยปี", "ตลาด"], answer: "ตลาดสามชุกเป็นตลาดเก่าริมแม่น้ำท่าจีน อายุราวร้อยปี เคยเป็นย่านค้าทางน้ำ ปัจจุบันเป็นแหล่งเรียนรู้วิถีชุมชน มีเรือนไม้ ร้านของฝาก และพิพิธภัณฑ์บ้านขุนจำนง จีนารักษ์" },
  { keys: ["อู่ทอง", "ทวารวดี", "พิพิธภัณฑ์อู่ทอง"], answer: "พิพิธภัณฑสถานแห่งชาติอู่ทองอยู่ถนนมาลัยแมน อำเภออู่ทอง จัดแสดงโบราณวัตถุสมัยทวารวดีจากเมืองโบราณอู่ทอง และมีเรือนลาวโซ่ง เปิดวันพุธถึงอาทิตย์ เวลา 09.00-16.00 น." },
  { keys: ["ชาวนา", "พิพิธภัณฑ์ชาวนา", "ทำนา"], answer: "พิพิธภัณฑสถานแห่งชาติชาวนาไทยอยู่ถนนสุพรรณบุรี-ชัยนาท ตำบลสนามชัย จัดแสดงวิถีการทำนา เครื่องมือชาวนา และเรื่องราวข้าวของจังหวัดที่เป็นอู่ข้าวอู่น้ำ" },
  { keys: ["มังกร", "ลูกหลาน", "ศาลหลักเมือง"], answer: "พิพิธภัณฑ์ลูกหลานพันธุ์มังกรเป็นอาคารรูปมังกรทอง เล่าประวัติศาสตร์จีนและความสัมพันธ์ไทย-จีน อยู่ใกล้ศาลหลักเมืองสุพรรณบุรี ถนนมาลัยแมน" },
  { keys: ["หอคอย", "บรรหาร"], answer: "หอคอยบรรหาร-แจ่มใสอยู่ในสวนเฉลิมภัทรราชินี กลางเมืองสุพรรณบุรี สูงประมาณ 123.25 เมตร เป็นจุดชมวิวเมืองและทุ่งนาโดยรอบ" },
  { keys: ["แห้ว", "ศรีประจันต์", "gi"], answer: "แห้วสุพรรณเป็นสินค้าสิ่งบ่งชี้ทางภูมิศาสตร์ ทะเบียน สช 60100098 เป็นแห้วพันธุ์จีน เนื้อแน่น กรอบ หวาน ปลูกมากที่อำเภอศรีประจันต์และอำเภอเมือง" },
  { keys: ["ปลาสลิด", "ดอนกำยาน", "ปลาแดดเดียว"], answer: "ปลาสลิดดอนกำยานเป็นของดีอำเภอเมืองสุพรรณบุรี นิยมทำปลาแดดเดียว หาซื้อได้ที่ตลาดใกล้วัดป่าเลไลยก์และตลาดสามชุก" },
  { keys: ["สาลี่", "ขนมสาลี่", "แม่บ๊วย"], answer: "ขนมสาลี่เป็นของฝากขึ้นชื่อของสุพรรณบุรี เนื้อนุ่ม หอม หวานกำลังดี แหล่งที่คนพูดถึงบ่อยคือสาลี่แม่บ๊วย อำเภอบางปลาม้า และร้านสาลี่ในตัวเมืองกับตลาดสามชุก" },
  { keys: ["ข้าว", "หอมมะลิ", "ไรซ์เบอร์รี่"], answer: "สุพรรณบุรีเป็นแหล่งปลูกข้าวสำคัญของภาคกลาง มีทั้งข้าวหอมและข้าวไรซ์เบอร์รี่ วิถีชาวนาเรียนรู้ได้ที่พิพิธภัณฑสถานแห่งชาติชาวนาไทย" },
  { keys: ["ซีอิ๊ว", "ดาวทอง"], answer: "ซีอิ๊วตรากวางดาวทองเป็นของดีเมืองสุพรรณ หมักจากถั่วเหลืองและแป้งสาลีด้วยวิธีธรรมชาติ จำหน่ายที่ย่านถนนมาลัยแมน อำเภอเมือง" },
  { keys: ["ไม้กวาด", "บางแม่หม้าย"], answer: "ไม้กวาดใยมะพร้าวของชุมชนบางแม่หม้าย อำเภอบางปลาม้า เป็นภูมิปัญญาท้องถิ่นที่สืบทอดมานาน จนได้ชื่อว่าไม้กวาดร้อยปีเพราะใช้ได้นาน" },
  { keys: ["อีแซว", "เพลงพื้นบ้าน", "ลูกทุ่ง"], answer: "สุพรรณบุรีเป็นเมืองเพลงพื้นบ้าน มีเพลงอีแซวเป็นเอกลักษณ์ และเป็นแหล่งศิลปินลูกทุ่งสำคัญ จึงได้รับยกย่องเป็นเมืองสร้างสรรค์ด้านดนตรี" },
  { keys: ["ขุนช้าง", "ขุนแผน", "วรรณคดี"], answer: "สุพรรณบุรีเป็นเมืองในวรรณคดีขุนช้างขุนแผน สถานที่ในเรื่องยังตามรอยได้ เช่น วัดป่าเลไลยก์ บ้านรั้วใหญ่ และเรือนขุนช้างในบริเวณวัด" },
  { keys: ["ผู้จัดทำ", "ชื่อ", "โรงเรียน", "ครู"], answer: "เว็บไซต์นี้จัดทำโดยเด็กชายฐิติโชติ ชาวนา และเด็กหญิงขวัญตา ใจหลัก โรงเรียนวัดสามัคคีธรรม ครูผู้สอนคือครูสุรีรัตน์ พึ่งชอุ่ม" },
  { keys: ["จุดประสงค์", "ทำไม", "เป้าหมาย"], answer: "เว็บไซต์นี้สร้างเพื่อเป็นแหล่งเรียนรู้เรื่องแหล่งเรียนรู้และของดีท้องถิ่นสุพรรณ ให้นักเรียนค้นคว้า อ่านอย่างมีที่มา และเห็นคุณค่าของบ้านเกิด" },
  { keys: ["อ้างอิง", "แหล่งที่มา", "ข้อมูล"], answer: "ข้อมูลในเว็บอ้างอิงจากหน่วยงาน เช่น สำนักงานจังหวัดสุพรรณบุรี สำนักงานการท่องเที่ยวและกีฬาจังหวัด กรมศิลปากร กรมทรัพย์สินทางปัญญา และวิกิพีเดีย โดยระบุไว้ท้ายหน้าที่ใช้ข้อมูลนั้น" }
];

function reply(text) {
  const q = text.trim().toLowerCase();
  if (!q) return "พิมพ์คำถามเกี่ยวกับแหล่งเรียนรู้หรือของดีสุพรรณได้เลย เช่น หลวงพ่อโต แห้วศรีประจันต์ หรือตลาดสามชุก";
  const hit = knowledge.find((item) => item.keys.some((k) => q.includes(k)));
  if (hit) return hit.answer;
  return "ยังไม่พบคำตอบตรงคำถามนี้ ลองถามเรื่องวัดป่าเลไลยก์ ดอนเจดีย์ ตลาดสามชุก อู่ทอง ชาวนาไทย แห้วสุพรรณ ปลาสลิด ขนมสาลี่ หรือเพลงอีแซว";
}

const fab = document.querySelector(".ai-fab");
const panel = document.querySelector(".ai-panel");
const log = document.querySelector(".ai-log");
const form = document.querySelector(".ai-form");
function addBubble(text, who) {
  const div = document.createElement("div");
  div.className = `bubble ${who}`;
  div.textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}
if (fab && panel && log && form) {
  addBubble("สวัสดี ฉันคือผู้ช่วย AI ของเว็บแหล่งเรียนรู้สุพรรณ ถามเรื่องสถานที่ ของดีท้องถิ่น หรือผู้จัดทำได้เลย", "bot");
  fab.addEventListener("click", () => panel.classList.toggle("open"));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector("input");
    const text = input.value;
    addBubble(text, "me");
    addBubble(reply(text), "bot");
    input.value = "";
  });
  document.querySelectorAll(".quick button").forEach((btn) => {
    btn.addEventListener("click", () => {
      addBubble(btn.dataset.q, "me");
      addBubble(reply(btn.dataset.q), "bot");
    });
  });
}

document.querySelectorAll("[data-page-link]").forEach((a) => {
  if (a.getAttribute("href") === `${page}.html` || (page === "index" && a.getAttribute("href") === "index.html")) {
    a.classList.add("on");
  }
});
