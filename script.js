const translations = [
  ["Italiano", "Ti amo"], ["English", "I love you"], ["Español", "Te amo"], ["Français", "Je t’aime"],
  ["Português", "Eu te amo"], ["Deutsch", "Ich liebe dich"], ["Nederlands", "Ik hou van jou"],
  ["Svenska", "Jag älskar dig"], ["Norsk", "Jeg elsker deg"], ["Dansk", "Jeg elsker dig"],
  ["Íslenska", "Ég elska þig"], ["Suomi", "Rakastan sinua"], ["Eesti", "Ma armastan sind"],
  ["Latviešu", "Es tevi mīlu"], ["Lietuvių", "Aš tave myliu"], ["Polski", "Kocham cię"],
  ["Čeština", "Miluji tě"], ["Slovenčina", "Ľúbim ťa"], ["Slovenščina", "Ljubim te"],
  ["Hrvatski", "Volim te"], ["Srpski", "Волим те"], ["Bosanski", "Volim te"],
  ["Македонски", "Те сакам"], ["Български", "Обичам те"], ["Română", "Te iubesc"],
  ["Magyar", "Szeretlek"], ["Ελληνικά", "Σε αγαπώ"], ["Türkçe", "Seni seviyorum"],
  ["Русский", "Я тебя люблю"], ["Українська", "Я тебе кохаю"], ["Беларуская", "Я цябе кахаю"],
  ["العربية", "أحبك"], ["עברית", "אני אוהב אותך"], ["فارسی", "دوستت دارم"],
  ["اردو", "میں تم سے محبت کرتا ہوں"], ["हिन्दी", "मैं तुमसे प्यार करता हूँ"],
  ["বাংলা", "আমি তোমাকে ভালোবাসি"], ["ਪੰਜਾਬੀ", "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ"],
  ["ગુજરાતી", "હું તને પ્રેમ કરું છું"], ["मराठी", "मी तुझ्यावर प्रेम करतो"],
  ["नेपाली", "म तिमीलाई माया गर्छु"], ["தமிழ்", "நான் உன்னை காதலிக்கிறேன்"],
  ["తెలుగు", "నేను నిన్ను ప్రేమిస్తున్నాను"], ["ಕನ್ನಡ", "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ"],
  ["മലയാളം", "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു"], ["සිංහල", "මම ඔයාට ආදරෙයි"],
  ["中文", "我爱你"], ["日本語", "愛してる"], ["한국어", "사랑해"],
  ["ไทย", "ฉันรักคุณ"], ["Tiếng Việt", "Anh yêu em"], ["Bahasa Indonesia", "Aku cinta kamu"],
  ["Bahasa Melayu", "Saya cintakan awak"], ["Filipino", "Mahal kita"], ["Kiswahili", "Nakupenda"],
  ["isiZulu", "Ngiyakuthanda"], ["isiXhosa", "Ndiyakuthanda"], ["Afrikaans", "Ek is lief vir jou"],
  ["Yorùbá", "Mo nífẹ̀ẹ́ rẹ"], ["Igbo", "A hụrụ m gị n'anya"], ["Hausa", "Ina son ki"],
  ["አማርኛ", "እወድሻለሁ"], ["Soomaali", "Waan ku jeclahay"], ["Kinyarwanda", "Ndagukunda"],
  ["Malagasy", "Tiako ianao"], ["chiShona", "Ndinokuda"], ["Afaan Oromoo", "Sin jaalladha"],
  ["Gaeilge", "Tá grá agam duit"], ["Cymraeg", "Rwy’n dy garu di"], ["Gàidhlig", "Tha gaol agam ort"],
  ["Euskara", "Maite zaitut"], ["Català", "T’estimo"], ["Galego", "Quérote"],
  ["Esperanto", "Mi amas vin"], ["Latina", "Te amo"], ["Հայերեն", "Ես քեզ սիրում եմ"],
  ["ქართული", "მიყვარხარ"], ["Azərbaycan dili", "Mən səni sevirəm"],
  ["Қазақша", "Мен сені сүйемін"], ["O‘zbekcha", "Men seni sevaman"],
  ["Кыргызча", "Мен сени сүйөм"], ["Монгол", "Би чамд хайртай"], ["ລາວ", "ຂ້ອຍຮັກເຈົ້າ"],
  ["ភាសាខ្មែរ", "ខ្ញុំស្រឡាញ់អ្នក"], ["မြန်မာ", "မင်းကိုချစ်တယ်"],
  ["ʻŌlelo Hawaiʻi", "Aloha wau iā ʻoe"], ["Te Reo Māori", "Aroha ahau ki a koe"],
  ["Gagana Sāmoa", "Ou te alofa ia te oe"], ["Lea faka-Tonga", "ʻOku ou ʻofa atu kiate koe"],
  ["Vosa Vakaviti", "Au domoni iko"], ["Kreyòl ayisyen", "Mwen renmen ou"],
  ["Jamaican Patois", "Mi luv yuh"], ["Quechua", "Kuyayki"], ["Guaraní", "Rohayhu"],
  ["Nahuatl", "Nimitztlazohtla"], ["Kalaallisut", "Asavakkit"], ["Lëtzebuergesch", "Ech hunn dech gär"],
  ["ייִדיש", "איך האָב דיך ליב"]
];

const flowerLayer = document.getElementById("word-flower-layer");
const stemLayer = document.getElementById("stem-word-layer");
const leafLayer = document.getElementById("leaf-word-layer");
const signatureLayer = document.getElementById("bouquet-signature");
const bouquetStage = document.getElementById("bouquet-stage");
const wordStream = document.getElementById("word-stream");
const replayButton = document.getElementById("replay-button");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Each flower is made only from words. Rows of translations form tapered,
// radial petals; there are no illustrated petal shapes behind the lettering.
const flowers = [
  { x: 310, y: 145, scale: 1.02, color: "blue", petals: 10 },
  { x: 220, y: 205, scale: .91, color: "red", petals: 10 },
  { x: 400, y: 205, scale: .91, color: "red", petals: 10 },
  { x: 155, y: 292, scale: .82, color: "blue", petals: 9 },
  { x: 310, y: 285, scale: .94, color: "blue", petals: 10 },
  { x: 465, y: 292, scale: .82, color: "blue", petals: 9 },
  { x: 220, y: 382, scale: .79, color: "red", petals: 9 },
  { x: 400, y: 382, scale: .79, color: "red", petals: 9 },
  { x: 310, y: 430, scale: .73, color: "blue", petals: 9 }
];

const petalRows = [
  { y: -12, width: 23, size: 7.2 },
  { y: -23, width: 38, size: 7.6 },
  { y: -34, width: 48, size: 7.8 },
  { y: -45, width: 43, size: 7.5 },
  { y: -56, width: 30, size: 7.1 },
  { y: -65, width: 16, size: 6.5 }
];

let phraseCursor = 0;
function phrasePair() {
  const first = translations[phraseCursor % translations.length];
  const second = translations[(phraseCursor + 1) % translations.length];
  phraseCursor += 2;
  return `${first[1]} · ${second[1]}`;
}

function svgEl(tag, attrs = {}) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}

function buildWordFlower({ x, y, scale, color, petals }) {
  const group = svgEl("g", {
    class: `word-flower word-flower-${color}`,
    transform: `translate(${x} ${y}) scale(${scale})`
  });

  for (let petalIndex = 0; petalIndex < petals; petalIndex++) {
    const angle = (360 / petals) * petalIndex;
    const petal = svgEl("g", {
      class: "word-petal",
      transform: `rotate(${angle})`
    });

    petalRows.forEach((row, rowIndex) => {
      const line = svgEl("text", {
        x: "0",
        y: String(row.y),
        "text-anchor": "middle",
        "textLength": String(row.width),
        "lengthAdjust": "spacingAndGlyphs",
        "font-size": String(row.size),
        class: "petal-word-line",
        opacity: String(.78 + (rowIndex * .035))
      });
      line.textContent = phrasePair();
      petal.appendChild(line);
    });
    group.appendChild(petal);
  }

  // The flower's heart is another small ring of words, not a drawn disc.
  const heart = svgEl("text", {
    x: "0", y: "3", "text-anchor": "middle",
    class: "flower-heart-word", "font-size": "10",
    "letter-spacing": ".5"
  });
  heart.textContent = translations[phraseCursor++ % translations.length][1].toUpperCase();
  group.appendChild(heart);
  return group;
}

flowers.forEach((flower) => flowerLayer.appendChild(buildWordFlower(flower)));

// Incoming translations do not simply disappear: each one becomes a new
// typographic petal-line inside a flower, so the bouquet grows as words arrive.
const absorbedWords = [];
function absorbWordIntoBouquet(phrase) {
  const flower = flowerLayer.children[Math.floor(Math.random() * flowerLayer.children.length)];
  if (!flower) return;

  const angle = Math.floor(Math.random() * 360);
  const radius = 23 + Math.random() * 28;
  const word = svgEl("text", {
    class: `absorbed-word ${Math.random() > .5 ? "absorbed-word-blue" : "absorbed-word-red"}`,
    x: "0",
    y: "0",
    transform: `rotate(${angle}) translate(0 ${-radius})`,
    "text-anchor": "middle",
    "textLength": String(24 + Math.random() * 25),
    "lengthAdjust": "spacingAndGlyphs",
    "font-size": String(7 + Math.random() * 2.2)
  });
  word.textContent = phrase;
  flower.appendChild(word);
  absorbedWords.push(word);

  // Keep the SVG light even after the page has been open for a long time.
  if (absorbedWords.length > 110) absorbedWords.shift().remove();
  word.animate([{ opacity: 0 }, { opacity: .94 }], {
    duration: 850,
    easing: "ease-out",
    fill: "forwards"
  });
}

function buildWordStems() {
  const stems = [
    "M 155 330 C 190 420 252 520 310 620",
    "M 220 270 C 240 395 275 520 310 620",
    "M 310 210 C 305 365 300 500 310 620",
    "M 400 270 C 370 400 342 520 310 620",
    "M 465 330 C 420 430 360 530 310 620",
    "M 220 430 C 250 500 285 565 310 620",
    "M 400 430 C 370 500 340 565 310 620"
  ];
  const stemWords = "Ti amo · I love you · Je t’aime · Te amo · 사랑해 · أحبك ·";
  stems.forEach((d, index) => {
    const id = `stem-path-${index}`;
    const path = svgEl("path", { id, d, fill: "none" });
    const defs = document.querySelector(".bouquet-art defs");
    defs.appendChild(path);
    const text = svgEl("text", { class: "stem-word", "font-size": "9" });
    const textPath = svgEl("textPath", { href: `#${id}`, startOffset: "0%" });
    textPath.textContent = `${stemWords} ${stemWords}`;
    text.appendChild(textPath);
    stemLayer.appendChild(text);
  });
}

function buildWordLeaves() {
  const leaves = [
    { d: "M 235 425 Q 178 365 135 394", words: "ti amo · te amo · love" },
    { d: "M 385 420 Q 445 355 488 390", words: "je t’aime · 사랑해 · love" },
    { d: "M 270 485 Q 220 445 188 465", words: "ti amo · nakupenda" },
    { d: "M 350 485 Q 402 445 434 465", words: "te amo · maite zaitut" }
  ];
  leaves.forEach((leaf, index) => {
    const id = `leaf-path-${index}`;
    const path = svgEl("path", { id, d: leaf.d, fill: "none" });
    document.querySelector(".bouquet-art defs").appendChild(path);
    const text = svgEl("text", { class: "leaf-word", "font-size": "9" });
    const textPath = svgEl("textPath", { href: `#${id}`, startOffset: "2%" });
    textPath.textContent = `${leaf.words} · ${leaf.words}`;
    text.appendChild(textPath);
    leafLayer.appendChild(text);
  });
}

function buildWordTie() {
  const knot = svgEl("text", {
    x: "310", y: "580", "text-anchor": "middle",
    class: "bouquet-tie-word"
  });
  knot.textContent = "TI AMO · TI AMO · TI AMO";
  signatureLayer.appendChild(knot);
}

buildWordStems();
buildWordLeaves();
buildWordTie();

let translationCursor = 0;
let intervalId = null;

function nextTranslation() {
  const item = translations[translationCursor % translations.length];
  translationCursor++;
  return item;
}

function spawnWord(force = false) {
  if (reducedMotion && !force) return;
  const [language, phrase] = nextTranslation();
  const word = document.createElement("span");
  word.className = "floating-word";
  word.textContent = phrase;
  word.setAttribute("lang", "und");
  const isNonLatin = /[^\u0000-\u024f]/.test(phrase);
  if (isNonLatin) word.classList.add("nonlatin"); else word.classList.add("latin");
  word.dataset.language = language;

  const width = window.innerWidth;
  const height = window.innerHeight;
  const edge = Math.floor(Math.random() * 4);
  const margin = 30;
  let startX, startY;
  if (edge === 0) { startX = Math.random() * width; startY = -margin; }
  else if (edge === 1) { startX = width + margin; startY = Math.random() * height; }
  else if (edge === 2) { startX = Math.random() * width; startY = height + margin; }
  else { startX = -margin; startY = Math.random() * height; }

  const stageRect = bouquetStage.getBoundingClientRect();
  const targetX = stageRect.left + stageRect.width * (.49 + (Math.random() - .5) * .16);
  const targetY = stageRect.top + stageRect.height * (.36 + (Math.random() - .5) * .18);
  const dx = targetX - startX;
  const dy = targetY - startY;
  const color = Math.random() > .5 ? "#ef9eae" : "#9bc7f4";
  const size = 15 + Math.random() * 13;
  const duration = 2600 + Math.random() * 1900;
  const drift = (Math.random() - .5) * 100;

  word.style.left = `${startX}px`;
  word.style.top = `${startY}px`;
  word.style.setProperty("--word-color", color);
  word.style.setProperty("--word-size", `${size}px`);
  wordStream.appendChild(word);

  const animation = word.animate([
    { transform: "translate(-50%, -50%) scale(.72) rotate(-10deg)", opacity: 0, offset: 0 },
    { transform: "translate(-50%, -50%) scale(1) rotate(0deg)", opacity: .92, offset: .13 },
    { transform: `translate(calc(-50% + ${dx * .54 + drift}px), calc(-50% + ${dy * .54}px)) scale(.82) rotate(8deg)`, opacity: .82, offset: .58 },
    { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.12) rotate(22deg)`, opacity: 0, offset: 1 }
  ], {
    duration,
    easing: "cubic-bezier(.22,.62,.22,1)",
    fill: "forwards"
  });
  animation.onfinish = () => {
    absorbWordIntoBouquet(phrase);
    word.remove();
  };
}

function startWordStream() {
  if (reducedMotion || intervalId) return;
  // Stagger the first arrivals so the page feels alive as soon as it opens.
  for (let i = 0; i < 7; i++) setTimeout(() => spawnWord(), i * 320);
  intervalId = window.setInterval(() => spawnWord(), 560);
}

function sendMoreWords() {
  if (reducedMotion) return;
  for (let i = 0; i < 9; i++) window.setTimeout(() => spawnWord(true), i * 125);
}

replayButton.addEventListener("click", sendMoreWords);
document.addEventListener("DOMContentLoaded", startWordStream, { once: true });

// Keep the animation target accurate after device rotation or responsive resizing.
window.addEventListener("resize", () => {
  // New words automatically use the updated bouquet bounds.
}, { passive: true });
