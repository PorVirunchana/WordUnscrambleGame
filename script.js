/* ===== WORD BANK ===== */
const wordBank = {
  genz: {
    name: "คำศัพท์เจนซี",
    icon: "🔥",
    words: [
      { q: "ดติกแมร",    a: "ติดแกรม" },
      { q: "บ้จากูะ",     a: "กูจะบ้า" },
      { q: "วตัม่แ",     a: "ตัวแม่" },
      { q: "ทากเมส",     a: "เทสมาก" },
      { q: "าอจยัะง",    a: "อาจจะยัง" },
      { q: "ม็เเดอยะ",   a: "เม็ดเยอะ" },
      { q: "ชีเฟร์สิ",  a: "ชีเสิร์ฟ" },
      { q: "สค์มบูไ", a: "บูสไมค์" },
      { q: "งจึ้ามก",    a: "จึ้งมาก" },
      { q: "ออ่แมก่",    a: "อ่อมแก่" }
    ]
  },
  fruits: {
    name: "ผลไม้",
    icon: "🍓",
    words: [
      { q: "ะมานว",   a: "มะนาว" },
      { q: "ล้กยว",   a: "กล้วย" },
      { q: "มส้อโ",   a: "ส้มโอ" },
      { q: "บสัะปดร", a: "สับปะรด" },
      { q: "งมัดคุ",  a: "มังคุด" },
      { q: "ะมวม่ง",  a: "มะม่วง" },
      { q: "นลิ้จี่",  a: "ลิ้นจี่" },
      { q: "ตแโงม",   a: "แตงโม" },
      { q: "รั่ฝง",   a: "ฝรั่ง" },
      { q: "เทุยรีน", a: "ทุเรียน" }
    ]
  },
  jobs: {
    name: "อาชีพ",
    icon: "👩‍💼",
    words: [
      { q: "กนัสแงด",        a: "นักแสดง" },
      { q: "ปโแรรกเมอมร์",   a: "โปรแกรมเมอร์" },
      { q: "รตำจว",          a: "ตำรวจ" },
      { q: "ศวิกวร",         a: "วิศวกร" },
      { q: "กนันบิ",         a: "นักบิน" },
      { q: "าช่ไงฟ",         a: "ช่างไฟ" },
      { q: "ยพบาลา",         a: "พยาบาล" },
      { q: "ถสปากนิ",        a: "สถาปนิก" },
      { q: "กนันดรีต",       a: "นักดนตรี" },
      { q: "กำผู้บกั",       a: "ผู้กำกับ" }
    ]
  },
  drinks: {
    name: "Food & Drinks",
    icon: "🥤",
    words: [
      { q: "zziap",        a: "Pizza" },
      { q: "kmli eat",   a: "Milk tea" },
      { q: "godhto",          a: "Hotdog" },
      { q: "lateochoc",         a: "Chocolate" },
      { q: "keapnac",         a: "Pancake" },
      { q: "thoomsie",         a: "Smoothie" },
      { q: "ladas",         a: "Salad" },
      { q: "getspahiet",        a: "Spaghetti" },
      { q: "regurb",       a: "Burger" },
      { q: "ffeeco",       a: "Coffee" }
    ]
  },
  animals: {
    name: "Aniamals",
    icon: "🐾",
    words: [
      { q: "phtanele",   a: "Elephant" },
      { q: "ekynmo",   a: "Monkey" },
      { q: "bibrat",   a: "Rabbit" },
      { q: "phidlon",   a: "Dolphin" },
      { q: "peehs",  a: "Sheep" },
      { q: "reab",  a: "Bear" },
      { q: "flwo",  a: "Wolf" },
      { q: "onli",   a: "Lion" },
      { q: "eshor",   a: "Horse" },
      { q: "adnap",       a: "Panda" }
    ]
  }
};

/* ===== STATE ===== */
let selectedCategory = null;
let activeWords      = [];
let current          = 0;
let score            = 0;
let passed           = 0;
let questionsDone    = 0;
let answerShown      = false;
let currentDotState  = 'done';
const TOTAL          = 10;

/* ===== HELPERS ===== */
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function $(id) { return document.getElementById(id); }

/* ===== CATEGORY SELECTION ===== */
function selectCategory(key) {
  selectedCategory = key;
  document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('selected'));
  document.querySelector(`.cat-card[data-key="${key}"]`).classList.add('selected');
  $('btn-start').disabled = false;
}

/* ===== START GAME ===== */
function startGame() {
  if (!selectedCategory) return;

  const pool = [...wordBank[selectedCategory].words];
  shuffle(pool);
  activeWords   = pool.slice(0, TOTAL);
  current       = 0;
  score         = 0;
  passed        = 0;
  questionsDone = 0;
  answerShown   = false;
  currentDotState = 'done';

  $('screen-select').style.display = 'none';
  $('screen-result').style.display = 'none';
  $('screen-game').style.display   = 'flex';

  const cat = wordBank[selectedCategory];
  $('cat-badge').textContent = cat.icon + ' ' + cat.name;
  $('qtotal').textContent    = TOTAL;

  renderQuestion();
}

/* ===== RENDER QUESTION ===== */
function renderQuestion() {
  const word = activeWords[current];

  // สร้าง letter tiles
  const display = $('word-display');
  display.innerHTML = '';
  [...word.q].forEach((ch, i) => {
    const tile = document.createElement('div');
    tile.className   = 'letter-tile';
    tile.textContent = ch;
    tile.style.animationDelay = (i * 0.07) + 's';
    display.appendChild(tile);
  });

  // ซ่อนเฉลย
  $('answer-box').classList.remove('show');
  $('answer-text').textContent = '';

  // reset state ประจำข้อ
  answerShown     = false;
  currentDotState = 'done';

  // แสดงกลุ่มปุ่มแรก (ดูเฉลย + ผ่าน)
  $('btn-reveal-group').style.display = 'flex';
  $('btn-next-group').style.display   = 'none';

  // อัปเดต UI
  $('score').textContent = score;
  $('passed-count').textContent = passed > 0 ? `⏭ ผ่าน ${passed} ข้อ` : '';
  $('passed-count').className   = 'pass-counter' + (passed > 0 ? ' visible' : '');
  $('qnum').textContent         = current + 1;
  $('progress').style.width     = (questionsDone / TOTAL * 100) + '%';

  buildDots();
}

/* ===== SHOW ANSWER → ได้คะแนน ===== */
function showAnswer() {
  if (answerShown) return;
  answerShown     = true;
  currentDotState = 'done'; // ดูเฉลย = นับคะแนน

  score++;
  $('answer-text').textContent = activeWords[current].a;
  $('answer-box').classList.add('show');
  $('score').textContent = score;

  // สลับปุ่ม
  $('btn-reveal-group').style.display = 'none';
  $('btn-next-group').style.display   = 'flex';
}

/* ===== PASS → ไม่ได้คะแนน แต่นับผ่าน ===== */
function passWord() {
  if (answerShown) return;
  answerShown     = true;
  currentDotState = 'passed'; // ผ่าน = ไม่นับคะแนน

  passed++;
  $('answer-text').textContent = activeWords[current].a;
  $('answer-box').classList.add('show');
  $('passed-count').textContent = `⏭ ผ่าน ${passed} ข้อ`;
  $('passed-count').className   = 'pass-counter visible';

  // สลับปุ่ม
  $('btn-reveal-group').style.display = 'none';
  $('btn-next-group').style.display   = 'flex';
}

/* ===== NEXT WORD ===== */
function nextWord() {
  questionsDone++;
  advanceQuestion(currentDotState);
}

/* ===== ADVANCE ===== */
function advanceQuestion(dotState) {
  // อัปเดตสี dot ของข้อนี้
  const dots = document.querySelectorAll('.dot');
  if (dots[current]) {
    dots[current].classList.remove('active');
    dots[current].classList.add(dotState);
  }

  if (questionsDone >= TOTAL) {
    showResult();
    return;
  }

  current++;
  renderQuestion();
}

/* ===== RESULT ===== */
function showResult() {
  $('screen-game').style.display   = 'none';
  $('screen-result').style.display = 'flex';

  const pct = Math.round((score / TOTAL) * 100);

  $('result-score-num').textContent  = `${score}/${TOTAL}`;
  $('result-pass-detail').textContent = passed > 0 ? `(ผ่าน ${passed} ข้อ)` : '';

  let emoji = '🌸';
  if (pct >= 80)      emoji = '🏆';
  else if (pct >= 60) emoji = '⭐';
  else if (pct >= 40) emoji = '💪';
  $('result-emoji').textContent = emoji;

  $('result-label').textContent =
    pct >= 80 ? 'เก่งมากเลย!' :
    pct >= 60 ? 'ดีมากๆ !'    :
    pct >= 40 ? 'พยายามต่อไปนะ!' :
                'ลองอีกครั้งได้เลย! 💕';
}

/* ===== RESTART ===== */
function restartGame() {
  $('screen-result').style.display = 'none';
  $('screen-select').style.display = 'flex';

  selectedCategory = null;
  document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('selected'));
  $('btn-start').disabled = true;
}

/* ===== BUILD DOTS ===== */
function buildDots() {
  const dotsEl = $('dots');
  dotsEl.innerHTML = '';
  for (let i = 0; i < TOTAL; i++) {
    const d = document.createElement('div');
    if (i < current)      d.className = 'dot done';
    else if (i === current) d.className = 'dot active';
    else                   d.className = 'dot';
    dotsEl.appendChild(d);
  }
}