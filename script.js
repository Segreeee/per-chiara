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

const canvas = document.getElementById("bouquet-canvas");
const ctx = canvas.getContext("2d");
const bouquetStage = document.getElementById("bouquet-stage");
const wordStream = document.getElementById("word-stream");
const replayButton = document.getElementById("replay-button");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The bouquet is a cloud of flat word-tiles in 3D space, projected on a 2D canvas
// and painted back to front. Nothing but words is ever drawn.
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => mul(a, 1 / (Math.hypot(a[0], a[1], a[2]) || 1));
const mix = (a, b, t) => a + (b - a) * t;

// Seeded random: the bouquet has the same shape at every visit.
let seed = 1402;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// Each ramp goes from shadow to light: [outline, dark text, light text].
const ramps = {
  red: [[58, 6, 24], [170, 24, 62], [255, 176, 188]],
  blue: [[9, 20, 58], [42, 86, 180], [190, 222, 255]],
  leaf: [[8, 30, 20], [40, 100, 62], [178, 218, 164]],
  paper: [[52, 38, 48], [142, 112, 104], [246, 232, 214]],
  ribbon: [[74, 40, 22], [184, 128, 70], [255, 232, 190]],
  white: [[50, 48, 70], [176, 170, 196], [255, 250, 244]],
  fur: [[52, 28, 12], [128, 78, 40], [232, 180, 118]],
  cream: [[92, 62, 40], [192, 152, 112], [252, 232, 202]],
  ink: [[8, 4, 6], [24, 16, 20], [88, 70, 74]],
  motto: [[112, 6, 32], [255, 255, 255], [255, 255, 255]]
};
const SHADES = 7;
const sprites = new Map();

function sprite(color, phrase, shade) {
  const key = `${color}|${phrase}|${shade}`;
  let image = sprites.get(key);
  if (image) return image;

  const [edge, dark, light] = ramps[color];
  const t = shade / (SHADES - 1);
  const rgb = (c) => `rgb(${c.map(Math.round).join(",")})`;
  const font = '700 24px "Playfair Display", "Noto Serif", "Nirmala UI", "Yu Mincho", serif';

  image = document.createElement("canvas");
  const g = image.getContext("2d");
  g.font = font;
  image.width = Math.ceil(g.measureText(phrase).width) + 10;
  image.height = 36;
  g.font = font;
  g.textBaseline = "middle";
  g.textAlign = "center";
  g.lineJoin = "round";
  // A thick outline in the petal's own shadow colour hides what is behind,
  // so layers of words read as solid petals.
  g.lineWidth = 9;
  g.strokeStyle = rgb(edge.map((v, i) => mix(v, dark[i], t * .65)));
  g.strokeText(phrase, image.width / 2, 19);
  g.fillStyle = rgb(dark.map((v, i) => mix(v, light[i], t)));
  g.fillText(phrase, image.width / 2, 19);
  sprites.set(key, image);
  return image;
}

const tiles = [];
let phraseCursor = 0;
const nextPhrase = () => translations[phraseCursor++ % translations.length][1];

// u: half-width vector along the text, v: half-height vector towards the glyph bottom.
function addTile(p, u, v, color, tone, phrase = nextPhrase()) {
  const tile = { p, u, v, n: norm(cross(u, v)), color, tone, phrase, born: 0 };
  tiles.push(tile);
  return tile;
}

// Writes rows of words over a parametric surface at(a, b), with a and b in 0..1.
function coverSurface(at, rows, wordLength, height, color, toneAt) {
  for (let row = 0; row < rows; row++) {
    const b = (row + .5) / rows;
    let length = 0;
    for (let i = 0; i < 8; i++) length += Math.hypot(...sub(at((i + 1) / 8, b), at(i / 8, b)));
    const count = Math.max(1, Math.round(length / wordLength));
    for (let i = 0; i < count; i++) {
      const a = (i + .5) / count;
      const along = sub(at(a + .01, b), at(a - .01, b));
      const up = sub(at(a, Math.min(1, b + .02)), at(a, b - .02));
      addTile(at(a, b), mul(norm(along), length / count * .56), mul(norm(up), -height / 2), color, toneAt(a, b));
    }
  }
}

// A rose: petals on a golden-angle spiral, tight at the heart and open outside.
function buildRose(center, axis, R, color) {
  const d = norm(axis);
  const e1 = norm(cross(d, Math.abs(d[2]) < .9 ? [0, 0, 1] : [1, 0, 0]));
  const e2 = cross(d, e1);
  const PETALS = 21;
  for (let k = 0; k < PETALS; k++) {
    const open = k / (PETALS - 1);
    const theta = k * 2.39996;
    const span = mix(2.5, 1.35, open);
    const at = (a, b) => {
      const side = a * 2 - 1;
      const angle = theta + side * span / 2 * (.55 + .45 * Math.sin(Math.min(1, b * .85) * Math.PI));
      const lip = Math.max(0, b - .72) * open * open;
      const radius = R * (.07 + mix(.22, .96, open) * Math.sin(b * 1.45) + lip * .9 + side * side * .04);
      const rise = R * (mix(.92, .42, open) * b - lip * 1.1 - side * side * .12 * b - .3 * open);
      return add(center, add(mul(d, rise), add(mul(e1, Math.cos(angle) * radius), mul(e2, Math.sin(angle) * radius))));
    };
    coverSurface(at, open < .3 ? 4 : 5, R * .34, R * .17, color, (a, b) => .06 + .5 * b * b + (b > .76 ? .42 : 0) + (k % 3) * .07);
  }
}

function buildLeaf(base, tip, width) {
  const axis = sub(tip, base);
  const side = norm(cross(axis, [base[0] * .4, 60, base[2] * .4 + 50]));
  const out = norm(cross(side, axis));
  const at = (a, b) => {
    const x = (a * 2 - 1) * width * Math.sin(Math.PI * (.06 + b * .9));
    return add(add(base, mul(axis, b)), add(mul(side, x), mul(out, Math.sin(b * Math.PI) * 14 - Math.abs(x) * .25)));
  };
  coverSurface(at, 11, 26, 9, "leaf", (a, b) => .22 + .35 * b + (Math.abs(a - .5) < .17 ? .28 : 0) + rand() * .1);
}

// A stem is a thin tube: words written along it, on three sides.
function buildStem(points) {
  const [p0, p1, p2] = points;
  const at = (t) => add(add(mul(p0, (1 - t) ** 2), mul(p1, 2 * t * (1 - t))), mul(p2, t * t));
  for (let s = 0; s < 9; s++) {
    const a = at(s / 9), b = at((s + 1) / 9);
    const u = mul(sub(b, a), .55);
    for (let face = 0; face < 3; face++) {
      const side = norm(cross(u, [Math.cos(face * 2.1), 0, Math.sin(face * 2.1)]));
      addTile(add(mul(add(a, b), .5), mul(norm(cross(u, side)), 3.2)), u, mul(side, 3.6), "leaf", .3 + rand() * .3);
    }
  }
}

const TIE = [0, -150, 0];
const blooms = [
  [[0, 150, 0], 70, "red"]
];
for (let i = 0; i < 6; i++) {
  const angle = i * Math.PI / 3 + .3;
  blooms.push([[Math.cos(angle) * 112, 104 + rand() * 18, Math.sin(angle) * 112], 62, i % 2 ? "red" : "blue"]);
}
for (let i = 0; i < 6; i++) {
  const angle = i * Math.PI / 3 + .3 + Math.PI / 6;
  blooms.push([[Math.cos(angle) * 170, 42 + rand() * 20, Math.sin(angle) * 170], 49, i % 2 ? "blue" : "red"]);
}

blooms.forEach(([center, R, color]) => {
  const axis = norm(sub(center, [0, -90, 0]));
  buildRose(center, axis, R, color);
  const neck = sub(center, mul(axis, R * .35));
  buildStem([neck, mul(add(neck, TIE), .42), TIE]);
  // The same stem carries on below the ribbon, on the opposite side.
  const foot = [-center[0] * .34 + rand() * 14, -292 - rand() * 28, -center[2] * .34 + rand() * 14];
  buildStem([TIE, mul(add(TIE, foot), .5), foot]);
});

for (let i = 0; i < 11; i++) {
  const angle = i * Math.PI * 2 / 11 + rand() * .3;
  const reach = 232 + rand() * 30;
  buildLeaf(
    [Math.cos(angle) * 70, -5, Math.sin(angle) * 70],
    [Math.cos(angle) * reach, 55 + rand() * 90, Math.sin(angle) * reach],
    36 + rand() * 10
  );
}

// Tiny white blossoms fill the gaps between the roses.
for (let i = 0; i < 70; i++) {
  const angle = rand() * Math.PI * 2;
  const r = 40 + rand() * 170;
  const p = [Math.cos(angle) * r, 185 - r * r / 250 + rand() * 38, Math.sin(angle) * r];
  for (let k = 0; k < 4; k++) {
    const q = add(p, [rand() * 16 - 8, rand() * 16 - 8, rand() * 16 - 8]);
    const turn = rand() * Math.PI;
    addTile(q, [Math.cos(turn) * 7, rand() * 4 - 2, Math.sin(turn) * 7], [0, -2.6, 0], "white", .5 + rand() * .5);
  }
}

// Wrapping paper: a ruffled cone, lower at the front so the roses stay visible.
coverSurface((a, b) => {
  const angle = a * Math.PI * 2;
  const front = Math.max(0, Math.sin(angle));
  const top = 58 - front * 62 + Math.sin(angle * 7) * 13;
  const radius = mix(30, 186 + Math.sin(angle * 5) * 9, Math.pow(b, .8));
  return [Math.cos(angle) * radius, mix(-186, top, b), Math.sin(angle) * radius];
}, 19, 41, 14, "paper", (a, b) => b > .93 ? .95 : .24 + .4 * b + Math.sin(a * Math.PI * 14) * .1);

// Ribbon: a band, two loops and two tails.
coverSurface((a, b) => {
  const angle = a * Math.PI * 2;
  return [Math.cos(angle) * (46 + b * 6), -168 + b * 32, Math.sin(angle) * (46 + b * 6)];
}, 3, 34, 12, "ribbon", () => .65);
[-1, 1].forEach((s) => {
  coverSurface((a, b) => {
    const t = a * Math.PI * 2;
    return [s * (6 + 40 * (1 - Math.cos(t))), -152 + Math.sin(t) * 24 + (b - .5) * 18, 54 + Math.sin(t / 2) * 16];
  }, 3, 27, 9, "ribbon", (a) => .45 + .45 * Math.sin(a * Math.PI));
  coverSurface((a, b) => [s * (8 + a * 48) + (b - .5) * 17, -160 - a * 100, 55 + Math.sin(a * 4) * 9], 2, 27, 9, "ribbon", (a) => .75 - a * .35);
});
addTile([0, -151, 61], [34, 0, 0], [0, -10, 0], "ribbon", 1, "TI AMO");

// A teddy bear, also made of words: kept apart so it does not turn with the bouquet.
const bearStart = tiles.length;
function buildBall([cx, cy, cz], [rx, ry, rz], color, rows) {
  coverSurface((a, b) => {
    const lon = a * Math.PI * 2, lat = (b - .5) * Math.PI;
    return [cx + rx * Math.cos(lat) * Math.sin(lon), cy + ry * Math.sin(lat), cz + rz * Math.cos(lat) * Math.cos(lon)];
  }, rows, Math.min(22, rx * .9), ry * 3.4 / rows, color, (a, b) => .3 + .35 * b + rand() * .18);
}
buildBall([0, -20, 0], [58, 62, 46], "red", 17);
buildBall([0, 80, 0], [53, 49, 46], "fur", 15);
// Face features are lifted above the fur so they stay readable.
function buildFeature(center, radii, color, rows, lift) {
  const from = tiles.length;
  buildBall(center, radii, color, rows);
  tiles.slice(from).forEach((tile) => Object.assign(tile, { lift, flat: color === "ink" }));
}
buildFeature([0, 66, 42], [23, 17, 15], "cream", 7, 18);
buildFeature([0, 73, 57], [10, 7, 6], "ink", 4, 30);
[-1, 1].forEach((s) => {
  buildBall([s * 42, 123, 0], [21, 21, 11], "fur", 8);
  buildBall([s * 42, 123, 9], [11, 11, 4], "cream", 4);
  buildFeature([s * 19, 93, 45], [8, 9, 5], "ink", 5, 30);
  buildBall([s * 56, 0, 6], [23, 27, 23], "red", 8);
  buildBall([s * 70, -34, 16], [18, 23, 19], "fur", 8);
  buildBall([s * 36, -82, 30], [29, 25, 38], "fur", 9);
  buildBall([s * 37, -83, 68], [16, 15, 4], "cream", 5);
});
// The motto on the jumper, lifted so no other word is painted over it.
[["ubi tu", -2, 31], ["ibi ego", -29, 37]].forEach(([text, y, half]) => {
  Object.assign(addTile([0, y, 50], [half, 0, 0], [0, -14, 0], "motto", 0, text), { lift: 45, flat: true });
});
const bearTiles = tiles.splice(bearStart);

// Words that fly in settle on a petal and become part of it.
const petalTiles = tiles.filter((tile) => tile.color === "red" || tile.color === "blue");
const absorbed = [];
function absorbWordIntoBouquet(phrase) {
  const host = petalTiles[Math.floor(Math.random() * petalTiles.length)];
  const flip = host.n[1] < 0 ? -1 : 1;
  const tile = addTile(add(host.p, mul(host.n, 2.5 * flip)), host.u, host.v, host.color, 1, phrase);
  tile.born = performance.now();
  absorbed.push(tile);
  // Keep the scene light even after the page has been open for a long time.
  if (absorbed.length > 160) tiles.splice(tiles.indexOf(absorbed.shift()), 1);
  if (reducedMotion) draw();
}

const LIGHT = norm([-.45, .65, .62]);
const CAMERA = 1500;
let yaw = .35;
let pitch = .42;

function render(ctx, tiles, yaw, pitch, unit, originY, now) {
  const { width, height } = ctx.canvas;
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const turn = (v) => {
    const x = v[0] * cy + v[2] * sy;
    const z = v[2] * cy - v[0] * sy;
    return [x, v[1] * cp - z * sp, v[1] * sp + z * cp];
  };

  for (const tile of tiles) {
    tile.view = turn(tile.p);
  }
  tiles.sort((a, b) => a.view[2] + (a.lift || 0) - b.view[2] - (b.lift || 0));

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, width, height);

  for (const tile of tiles) {
    const [x, y, z] = tile.view;
    const k = CAMERA / (CAMERA - z) * unit;
    let u = turn(tile.u);
    const v = turn(tile.v);
    let ux = u[0] * k, uy = -u[1] * k;
    const vx = v[0] * k, vy = -v[1] * k;
    const facing = ux * vy - uy * vx;
    // Seen from behind, flip the text so it is never mirrored.
    if (facing < 0) { ux = -ux; uy = -uy; }

    const n = turn(tile.n);
    const lit = Math.abs(n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
    const tone = tile.tone * .72 + lit * .34 + z / 1100 - .04;
    const shade = tile.flat ? 0 : Math.max(0, Math.min(SHADES - 1, Math.round(tone * (SHADES - 1))));
    const image = sprite(tile.color, tile.phrase, shade);

    ctx.globalAlpha = tile.born ? Math.min(1, (now - tile.born) / 850) : 1;
    ctx.setTransform(
      ux * 2 / image.width, uy * 2 / image.width,
      vx * 2 / image.height, vy * 2 / image.height,
      width / 2 + x * k, originY - y * k
    );
    ctx.drawImage(image, -image.width / 2, -image.height / 2);
  }
  ctx.globalAlpha = 1;
}

const bearCanvas = document.getElementById("bear-canvas");
const bearCtx = bearCanvas.getContext("2d");

function draw(now = performance.now()) {
  render(ctx, tiles, yaw, pitch, canvas.width / 540, canvas.height * .47, now);
  const sway = reducedMotion ? 0 : Math.sin(now / 1700) * .26;
  const unit = bearCanvas.width / 205;
  render(bearCtx, bearTiles, sway, .16, unit, bearCanvas.height / 2 + 14 * unit, now);
}

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(canvas.clientWidth * ratio);
  canvas.height = Math.round(canvas.clientHeight * ratio);
  bearCanvas.width = Math.round(bearCanvas.clientWidth * ratio);
  bearCanvas.height = Math.round(bearCanvas.clientHeight * ratio);
  draw();
}
new ResizeObserver(resizeCanvas).observe(canvas);
document.fonts?.ready.then(() => { sprites.clear(); draw(); });

// Drag (or arrow keys) to turn the bouquet.
let drag = null;
canvas.addEventListener("pointerdown", (event) => {
  drag = [event.clientX, event.clientY];
  canvas.setPointerCapture(event.pointerId);
});
canvas.addEventListener("pointermove", (event) => {
  if (!drag) return;
  turnBy((event.clientX - drag[0]) * .01, (event.clientY - drag[1]) * .005);
  drag = [event.clientX, event.clientY];
});
["pointerup", "pointercancel"].forEach((type) => canvas.addEventListener(type, () => { drag = null; }));
canvas.addEventListener("keydown", (event) => {
  const step = { ArrowLeft: [-.2, 0], ArrowRight: [.2, 0], ArrowUp: [0, -.1], ArrowDown: [0, .1] }[event.key];
  if (!step) return;
  event.preventDefault();
  turnBy(...step);
});
function turnBy(dYaw, dPitch) {
  yaw += dYaw;
  pitch = Math.max(-.1, Math.min(1, pitch + dPitch));
  if (reducedMotion) draw();
}

// ponytail: full repaint at 30fps; move to WebGL only if phones stutter.
let visible = true;
new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(canvas);
let last = 0;
function frame(now) {
  requestAnimationFrame(frame);
  if (!visible || now - last < 32) return;
  if (!drag) yaw += Math.min(now - last, 100) * .00016;
  last = now;
  draw(now);
}
if (!reducedMotion) requestAnimationFrame(frame);

let translationCursor = 0;
let intervalId = null;

function nextTranslation() {
  const item = translations[translationCursor % translations.length];
  translationCursor++;
  return item;
}

function spawnWord(force = false) {
  if ((reducedMotion && !force) || document.hidden) return;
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

// Starry sky behind the whole page, with a faint milky way across it.
const sky = document.getElementById("sky");
function paintSky() {
  const w = sky.clientWidth, h = sky.clientHeight;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  sky.width = w * ratio;
  sky.height = h * ratio;
  const g = sky.getContext("2d");
  g.scale(ratio, ratio);

  const night = g.createLinearGradient(0, 0, 0, h);
  night.addColorStop(0, "#040716");
  night.addColorStop(.6, "#0b1230");
  night.addColorStop(1, "#1b1640");
  g.fillStyle = night;
  g.fillRect(0, 0, w, h);

  let n = 7;
  const random = () => (n = (n * 16807) % 2147483647) / 2147483647;
  const colors = ["#ffffff", "#cfe0ff", "#ffe9c9", "#ffd0da"];
  const bandY = (x) => h * (.85 - .7 * x / w);

  for (let i = 0; i < 46; i++) {
    const x = random() * w, y = bandY(x) + (random() - .5) * h * .18, r = 50 + random() * 130;
    const cloud = g.createRadialGradient(x, y, 0, x, y, r);
    cloud.addColorStop(0, i % 3 ? "rgba(110,130,210,.09)" : "rgba(180,110,170,.08)");
    cloud.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = cloud;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }

  const total = Math.round(w * h / 700);
  for (let i = 0; i < total; i++) {
    const x = random() * w;
    // One star in three gathers along the milky way.
    const y = i % 3 ? random() * h : bandY(x) + (random() + random() - 1) * h * .2;
    const size = .3 + random() ** 6 * 1.7;
    g.globalAlpha = .3 + random() * .7;
    g.fillStyle = colors[Math.floor(random() * colors.length)];
    g.beginPath();
    g.arc(x, y, size, 0, Math.PI * 2);
    g.fill();
    if (size > 1.5) {
      g.globalAlpha = .35;
      g.fillRect(x - size * 5, y - .4, size * 10, .8);
      g.fillRect(x - .4, y - size * 5, .8, size * 10);
    }
  }
  g.globalAlpha = 1;
}
new ResizeObserver(paintSky).observe(sky);
