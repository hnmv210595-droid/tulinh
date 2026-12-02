// Tạo bộ ảnh MINH HỌA (vector -> WebP) cho website.
// Đây KHÔNG phải ảnh đội xe thực tế. Khi có ảnh xe thật, thay file trong public/images/.
// Chạy: npm run images
import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'node:fs';

const OUT = new URL('../public/images/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

const RED = '#D71920', DARK = '#151515';

const defs = `
<defs>
  <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd3f5"/><stop offset="1" stop-color="#e9f6ff"/></linearGradient>
  <linearGradient id="skySun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2140"/><stop offset=".55" stop-color="#d9583f"/><stop offset="1" stop-color="#f7c46c"/></linearGradient>
  <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1020"/><stop offset="1" stop-color="#2a2f4a"/></linearGradient>
  <linearGradient id="carRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff3b3b"/><stop offset=".6" stop-color="${RED}"/><stop offset="1" stop-color="#8f0f14"/></linearGradient>
  <linearGradient id="carWhite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#e6e6e6"/><stop offset="1" stop-color="#a9a9a9"/></linearGradient>
  <linearGradient id="carBlack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a4a"/><stop offset=".6" stop-color="#1b1b1b"/><stop offset="1" stop-color="#000"/></linearGradient>
  <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfe8f7"/><stop offset="1" stop-color="#4c6b80"/></linearGradient>
  <linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a3a"/><stop offset="1" stop-color="#1e1e1e"/></linearGradient>
  <radialGradient id="sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3c4"/><stop offset="1" stop-color="#ffd36b" stop-opacity="0"/></radialGradient>
</defs>`;

function wheel(cx, cy, r) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#111"/><circle cx="${cx}" cy="${cy}" r="${r * 0.6}" fill="#bdbdbd"/>
  <circle cx="${cx}" cy="${cy}" r="${r * 0.22}" fill="#555"/>
  ${[0, 72, 144, 216, 288].map(a => `<rect x="${cx - 2}" y="${cy - r * 0.58}" width="4" height="${r * 0.36}" fill="#777" transform="rotate(${a} ${cx} ${cy})"/>`).join('')}`;
}

// Xe 4 chỗ (sedan). (x,y) = điểm chạm đất bên trái
function sedan(x, y, s = 1, fill = 'url(#carRed)', flip = false) {
  const t = `translate(${x} ${y}) scale(${flip ? -s : s} ${s})`;
  return `<g transform="${t}">
   <ellipse cx="216" cy="0" rx="230" ry="12" fill="#000" opacity=".28"/>
   <path d="M0,-40 Q0,-70 30,-75 L110,-82 Q150,-130 210,-132 L290,-130 Q330,-128 365,-85 L410,-78 Q432,-74 434,-50 L434,-25 Q434,-15 420,-15 L10,-15 Q0,-15 0,-25 Z" fill="${fill}" stroke="#000" stroke-opacity=".35" stroke-width="2"/>
   <path d="M128,-86 Q158,-120 205,-122 L240,-122 L240,-86 Z" fill="url(#glass)"/>
   <path d="M252,-86 L252,-122 L286,-121 Q316,-118 344,-86 Z" fill="url(#glass)"/>
   <path d="M10,-52 L424,-52" stroke="#fff" stroke-opacity=".55" stroke-width="3"/>
   <rect x="396" y="-70" width="30" height="10" rx="4" fill="#fff6c9"/>
   <rect x="2" y="-66" width="16" height="12" rx="3" fill="#ff5a3c"/>
   <rect x="200" y="-70" width="20" height="4" rx="2" fill="#222" opacity=".6"/>
   <rect x="300" y="-70" width="20" height="4" rx="2" fill="#222" opacity=".6"/>
   ${wheel(95, -15, 32)}${wheel(340, -15, 32)}
  </g>`;
}

// Xe 7 chỗ (SUV/MPV)
function suv(x, y, s = 1, fill = 'url(#carWhite)', flip = false) {
  const t = `translate(${x} ${y}) scale(${flip ? -s : s} ${s})`;
  return `<g transform="${t}">
   <ellipse cx="220" cy="0" rx="236" ry="12" fill="#000" opacity=".28"/>
   <path d="M0,-40 Q0,-78 30,-84 L92,-92 L132,-152 Q142,-164 165,-164 L384,-162 Q410,-160 420,-132 L436,-84 Q444,-74 444,-50 L444,-25 Q444,-15 430,-15 L10,-15 Q0,-15 0,-25 Z" fill="${fill}" stroke="#000" stroke-opacity=".35" stroke-width="2"/>
   <path d="M108,-94 L140,-146 Q146,-152 160,-152 L208,-152 L208,-94 Z" fill="url(#glass)"/>
   <path d="M218,-94 L218,-152 L300,-152 L300,-94 Z" fill="url(#glass)"/>
   <path d="M310,-94 L310,-152 L380,-150 Q398,-148 404,-130 L414,-94 Z" fill="url(#glass)"/>
   <path d="M10,-56 L434,-56" stroke="${RED}" stroke-width="6"/>
   <rect x="2" y="-74" width="16" height="14" rx="3" fill="#ff5a3c"/>
   <rect x="408" y="-76" width="30" height="12" rx="4" fill="#fff6c9"/>
   <rect x="140" y="-170" width="250" height="6" rx="3" fill="#333"/>
   ${wheel(100, -15, 34)}${wheel(350, -15, 34)}
  </g>`;
}

function person(x, y, s = 1, shirt = '#fff', tie = false) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-150" r="26" fill="#e0b48f"/>
    <path d="M-26,-160 Q0,-195 26,-160 Q20,-176 0,-178 Q-20,-176 -26,-160Z" fill="#1d1d1d"/>
    <path d="M-48,0 L-48,-90 Q-48,-118 -20,-120 L20,-120 Q48,-118 48,-90 L48,0 Z" fill="${shirt}" stroke="#0002"/>
    ${tie ? '<path d="M0,-118 L-7,-106 L0,-60 L7,-106 Z" fill="' + RED + '"/>' : ''}
  </g>`;
}

function building(x, y, w, h, color, win = '#ffe9a8', rows = 4, cols = 3) {
  let s = `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${color}"/>`;
  const gw = w / cols, gh = h / (rows + 1);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++)
    s += `<rect x="${x + c * gw + gw * 0.25}" y="${y - h + gh * 0.5 + r * gh}" width="${gw * 0.5}" height="${gh * 0.5}" fill="${win}" opacity=".85"/>`;
  return s;
}
function palm(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0,0 Q-6,-80 6,-160" stroke="#6b4a2b" stroke-width="10" fill="none"/>
  ${[-60, -20, 20, 60, 100, 140].map(a => `<path d="M6,-160 q40,-20 80,10" stroke="#2f7d3b" stroke-width="12" fill="none" stroke-linecap="round" transform="rotate(${a} 6 -160)"/>`).join('')}</g>`;
}
function roadScene(W, H, horizon) {
  return `<rect x="0" y="${horizon}" width="${W}" height="${H - horizon}" fill="url(#road)"/>
  ${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 140 - 20}" y="${horizon + (H - horizon) * 0.55}" width="80" height="8" fill="#f2f2f2" opacity=".85"/>`).join('')}
  <rect x="0" y="${horizon}" width="${W}" height="8" fill="#9a9a9a"/>`;
}
function label(W, H) {
  return `<g><rect x="${W - 168}" y="${H - 44}" width="152" height="30" rx="15" fill="#000" opacity=".55"/>
  <text x="${W - 92}" y="${H - 24}" text-anchor="middle" font-family="DejaVu Sans" font-size="15" fill="#fff">Ảnh minh họa</text></g>`;
}
const svg = (W, H, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}${body}${label(W, H)}</svg>`;
const mountains = (W, base, color = '#5b7f6a', op = 1) => `<path d="M0,${base} L160,${base - 150} L300,${base - 60} L470,${base - 210} L640,${base - 70} L820,${base - 180} L1000,${base - 50} L1150,${base - 160} L${W},${base - 90} L${W},${base} Z" fill="${color}" opacity="${op}"/>`;
const sea = (W, y, h) => `<rect x="0" y="${y}" width="${W}" height="${h}" fill="#2f86b9"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 130},${y + 25 + (i % 3) * 18} q20,-8 40,0" stroke="#d8f1ff" stroke-width="3" fill="none" opacity=".7"/>`).join('')}`;

const W = 1200, H = 675;
const scenes = {
  'xe-dich-vu-4-cho-minh-hoa': svg(W, H, `<rect width="${W}" height="${H}" fill="url(#skySun)"/><circle cx="900" cy="330" r="160" fill="url(#sun)"/>${mountains(W, 440, '#3b2e45', .9)}${roadScene(W, H, 440)}${sedan(360, 600, 1.15)}`),
  'xe-dich-vu-7-cho-minh-hoa': svg(W, H, `<rect width="${W}" height="${H}" fill="url(#skyDay)"/>${mountains(W, 430, '#7fa58a')}${palm(140, 440, 1)}${palm(1080, 440, .9)}${roadScene(W, H, 430)}${suv(340, 610, 1.15)}`),
  'xe-di-chuyen-tren-duong-quoc-lo': svg(W, H, `<rect width="${W}" height="${H}" fill="url(#skyDay)"/>${mountains(W, 400, '#9bb7a4', .8)}${mountains(W, 430, '#5b7f6a')}<path d="M520,430 L680,430 L1200,675 L0,675 Z" fill="url(#road)"/><path d="M598,430 L602,430 L640,675 L560,675 Z" fill="#f2f2f2" opacity=".7"/><rect x="0" y="425" width="${W}" height="10" fill="#7a9a6a"/>${sedan(150, 640, .75)}${suv(700, 560, .55, 'url(#carBlack)', false)}`),
  'xe-don-khach-san-bay-da-nang-minh-hoa': svg(W, H, `<rect width="${W}" height="${H}" fill="url(#skyDay)"/>
     <g transform="translate(760 120) rotate(-12)"><path d="M0,0 L260,0 Q290,0 290,12 Q290,24 260,24 L0,24 Z" fill="#fff"/><path d="M110,4 L60,-60 L90,-60 L170,4 Z" fill="#dfe6ee"/><path d="M110,20 L60,84 L90,84 L170,20 Z" fill="#dfe6ee"/><path d="M10,4 L-10,-30 L10,-30 L40,4 Z" fill="${RED}"/></g>
     <rect x="0" y="250" width="${W}" height="200" fill="#d6dde4"/><rect x="0" y="230" width="${W}" height="30" fill="#7b8a99"/>
     ${Array.from({ length: 14 }, (_, i) => `<rect x="${20 + i * 85}" y="280" width="70" height="140" fill="#8fb5cc" opacity=".8"/>`).join('')}
     <text x="600" y="252" text-anchor="middle" font-family="DejaVu Sans" font-weight="bold" font-size="22" fill="#fff">GA ĐI / GA ĐẾN</text>
     ${roadScene(W, H, 450)}${sedan(120, 630, .8, 'url(#carWhite)')}${person(560, 620, .8, '#2b4a7a')}<rect x="590" y="540" width="60" height="80" rx="8" fill="${RED}"/><rect x="612" y="525" width="16" height="18" rx="4" fill="none" stroke="#333" stroke-width="4"/>${suv(700, 640, .7, 'url(#carRed)')}`),
  'noi-that-xe-sach-se-minh-hoa': svg(W, H, `<rect width="${W}" height="${H}" fill="#2a2a2a"/>
     <rect x="80" y="60" width="1040" height="260" rx="30" fill="#bfe2f5" opacity=".9"/><path d="M80,200 Q600,140 1120,200 L1120,320 L80,320Z" fill="#7fb07a" opacity=".6"/>
     <rect x="60" y="300" width="1080" height="400" fill="#3a3a3a"/>
     ${[160, 640].map(x => `<g><rect x="${x}" y="300" width="400" height="300" rx="50" fill="#d9cbb5"/><rect x="${x + 30}" y="330" width="340" height="140" rx="30" fill="#e8dcc8"/><rect x="${x + 110}" y="250" width="180" height="70" rx="25" fill="#d9cbb5"/>${Array.from({ length: 4 }, (_, i) => `<rect x="${x + 50 + i * 85}" y="350" width="6" height="100" fill="#c9b99f"/>`).join('')}</g>`).join('')}
     <rect x="0" y="600" width="${W}" height="75" fill="#1a1a1a"/>`),
  'tai-xe-chuyen-nghiep-minh-hoa': svg(W, H, `<rect width="${W}" height="${H}" fill="url(#skyDay)"/>${building(40, 470, 180, 260, '#c9cfd6')}${building(240, 470, 140, 330, '#b5bec7')}${building(880, 470, 160, 300, '#c3cad1')}${building(1050, 470, 130, 220, '#b0bac4')}${roadScene(W, H, 470)}${sedan(80, 640, 1, 'url(#carBlack)')}${person(720, 640, 1.6, '#ffffff', true)}`),
  'duong-pho-tam-ky-minh-hoa': svg(W, H, `<rect width="${W}" height="${H}" fill="url(#skyDay)"/>
     ${building(0, 470, 150, 170, '#f1d6a8', '#6d8fa6', 3, 2)}${building(160, 470, 120, 210, '#e8b7a3', '#6d8fa6', 4, 2)}${building(290, 470, 160, 150, '#f6efe2', '#6d8fa6', 3, 3)}${building(760, 470, 140, 200, '#d9e3c4', '#6d8fa6', 4, 2)}${building(910, 470, 160, 160, '#f3c9a0', '#6d8fa6', 3, 3)}${building(1080, 470, 120, 220, '#e3d3f0', '#6d8fa6', 4, 2)}
     ${palm(560, 470, .9)}${palm(700, 470, .8)}${roadScene(W, H, 470)}${sedan(380, 640, .9)}`),
  'cau-rong-da-nang-minh-hoa': svg(W, H, `<rect width="${W}" height="${H}" fill="url(#skyNight)"/>
     ${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97) % W}" cy="${(i * 53) % 260}" r="1.6" fill="#fff" opacity=".7"/>`).join('')}
     ${building(20, 420, 90, 240, '#1d2440', '#ffd76a', 6, 3)}${building(120, 420, 70, 300, '#232b4b', '#ffd76a', 7, 2)}${building(980, 420, 100, 280, '#1d2440', '#ffd76a', 6, 3)}${building(1090, 420, 90, 200, '#232b4b', '#ffd76a', 5, 2)}
     <rect x="0" y="420" width="${W}" height="255" fill="#13294a"/>
     <path d="M0,400 L1200,400 L1200,420 L0,420Z" fill="#555"/>
     <path d="M150,400 Q260,260 380,380 Q480,250 600,380 Q720,250 820,380 Q940,260 1050,400" stroke="#ffcf3a" stroke-width="16" fill="none"/>
     <path d="M1040,400 q30,-60 70,-40 q-10,20 -30,20" stroke="#ffcf3a" stroke-width="14" fill="none"/>
     ${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 100 + 20}" y="430" width="40" height="${80 + (i % 3) * 30}" fill="#ffcf3a" opacity=".18"/>`).join('')}
     ${sedan(420, 398, .4, 'url(#carRed)')}`),
  'pho-co-hoi-an-minh-hoa': svg(W, H, `<rect width="${W}" height="${H}" fill="url(#skySun)"/>
     ${[0, 300, 600, 900].map((x, i) => `<g><rect x="${x + 10}" y="260" width="280" height="250" fill="${['#e9c046', '#e3a93a', '#efc85a', '#d99c31'][i]}"/><path d="M${x},270 L${x + 150},190 L${x + 300},270 Z" fill="#7a3b26"/><rect x="${x + 110}" y="380" width="80" height="130" fill="#5a2f1d"/><rect x="${x + 40}" y="320" width="50" height="40" fill="#5a2f1d"/><rect x="${x + 210}" y="320" width="50" height="40" fill="#5a2f1d"/></g>`).join('')}
     <path d="M0,240 Q300,300 600,240 Q900,300 1200,240" stroke="#333" stroke-width="2" fill="none"/>
     ${Array.from({ length: 12 }, (_, i) => `<ellipse cx="${50 + i * 100}" cy="${265 + Math.sin(i) * 12}" rx="18" ry="24" fill="${i % 2 ? RED : '#ff9a2e'}"/>`).join('')}
     ${roadScene(W, H, 510)}${sedan(700, 650, .6, 'url(#carWhite)')}`),
  'bien-quang-nam-minh-hoa': svg(W, H, `<rect width="${W}" height="${H}" fill="url(#skyDay)"/>${sea(W, 300, 160)}<rect x="0" y="440" width="${W}" height="40" fill="#f2deb0"/>${palm(100, 470, 1)}${palm(1100, 470, 1)}${roadScene(W, H, 480)}${suv(360, 640, .9, 'url(#carRed)')}`),
  'dat-xe-qua-dien-thoai-minh-hoa': svg(W, H, `<rect width="${W}" height="${H}" fill="#fff"/><rect x="0" y="0" width="${W}" height="${H}" fill="${RED}" opacity=".06"/>
     <circle cx="900" cy="330" r="240" fill="${RED}" opacity=".1"/>
     <rect x="160" y="70" width="290" height="540" rx="40" fill="${DARK}"/><rect x="178" y="110" width="254" height="460" rx="18" fill="#fff"/>
     <circle cx="305" cy="260" r="60" fill="${RED}"/><path d="M280,232 q-8,8 0,28 q14,30 40,44 q16,6 24,-2 l8,-10 q4,-6 -4,-12 l-18,-10 q-6,-2 -10,4 l-6,6 q-18,-8 -28,-28 l6,-6 q6,-6 2,-10 l-10,-18 q-6,-8 -12,-4 Z" fill="#fff"/>
     <text x="305" y="370" text-anchor="middle" font-family="DejaVu Sans" font-size="22" font-weight="bold" fill="${DARK}">Đang gọi đặt xe...</text>
     <rect x="215" y="410" width="180" height="50" rx="25" fill="${RED}"/><text x="305" y="442" text-anchor="middle" font-family="DejaVu Sans" font-size="20" fill="#fff">Hotline</text>
     ${sedan(560, 560, 1.2)}`),
  'xe-dua-don-tan-nha-minh-hoa': svg(W, H, `<rect width="${W}" height="${H}" fill="url(#skyDay)"/>
     <rect x="640" y="230" width="440" height="260" fill="#f6efe2"/><path d="M610,240 L860,110 L1110,240Z" fill="${RED}"/><rect x="820" y="350" width="80" height="140" fill="#7a4a2a"/><rect x="690" y="290" width="90" height="70" fill="#8fb5cc"/><rect x="950" y="290" width="90" height="70" fill="#8fb5cc"/>
     ${palm(560, 490, .8)}${roadScene(W, H, 490)}${sedan(90, 640, .95, 'url(#carWhite)')}${person(640, 640, .9, '#3a6ea5')}${person(730, 640, .8, '#c84d6a')}`),
  'xe-dua-don-benh-vien-minh-hoa': svg(W, H, `<rect width="${W}" height="${H}" fill="url(#skyDay)"/>
     ${building(560, 470, 560, 330, '#eef2f5', '#8fb5cc', 6, 8)}<rect x="790" y="120" width="100" height="40" fill="#fff"/><rect x="826" y="104" width="28" height="72" fill="${RED}"/><rect x="804" y="126" width="72" height="28" fill="${RED}"/>
     ${roadScene(W, H, 470)}${suv(60, 640, .95, 'url(#carWhite)')}${person(640, 640, .85, '#ffffff', true)}`),
  'xe-du-lich-gia-dinh-minh-hoa': svg(W, H, `<rect width="${W}" height="${H}" fill="url(#skyDay)"/>${mountains(W, 420, '#7fa58a')}${sea(W, 420, 50)}${roadScene(W, H, 470)}
     <g transform="translate(420 640) scale(1)"><rect x="160" y="-210" width="200" height="40" rx="8" fill="#5a3c22"/><rect x="180" y="-230" width="70" height="24" rx="5" fill="#2b6cb0"/><rect x="260" y="-226" width="80" height="20" rx="5" fill="#f2b632"/></g>${suv(420, 640, 1, 'url(#carRed)')}`),
  'xe-hop-dong-cong-tac-minh-hoa': svg(W, H, `<rect width="${W}" height="${H}" fill="url(#skySun)"/>${building(0, 470, 160, 340, '#2c2f3d', '#ffd76a', 7, 3)}${building(170, 470, 130, 410, '#353948', '#ffd76a', 8, 3)}${building(860, 470, 150, 380, '#2c2f3d', '#ffd76a', 7, 3)}${building(1020, 470, 180, 300, '#353948', '#ffd76a', 6, 4)}${roadScene(W, H, 470)}${sedan(330, 640, 1.05, 'url(#carBlack)')}`),
  'xe-ghep-hanh-khach-minh-hoa': svg(W, H, `<rect width="${W}" height="${H}" fill="url(#skyDay)"/>${building(0, 470, 200, 220, '#d9e3c4', '#6d8fa6')}${building(1000, 470, 200, 240, '#f3c9a0', '#6d8fa6')}${roadScene(W, H, 470)}${suv(80, 640, .95, 'url(#carWhite)')}${person(640, 640, .8, '#3a6ea5')}${person(730, 640, .82, '#2f8f5b')}${person(820, 640, .78, '#c84d6a')}${person(910, 640, .8, '#f0a030')}`),
};

for (const [name, s] of Object.entries(scenes)) {
  const buf = Buffer.from(s);
  await sharp(buf).webp({ quality: 78 }).toFile(OUT + name + '.webp');
  await sharp(buf).resize(640).webp({ quality: 74 }).toFile(OUT + name + '-640.webp');
}

// Banner trang chủ (rộng)
const BW = 1600, BH = 800;
const banner = `<svg xmlns="http://www.w3.org/2000/svg" width="${BW}" height="${BH}" viewBox="0 0 ${BW} ${BH}">${defs}
 <rect width="${BW}" height="${BH}" fill="url(#skySun)"/><circle cx="1250" cy="420" r="220" fill="url(#sun)"/>
 ${mountains(BW, 520, '#3b2e45', .9)}<rect x="0" y="520" width="${BW}" height="280" fill="url(#road)"/>
 ${Array.from({ length: 14 }, (_, i) => `<rect x="${i * 130}" y="660" width="80" height="8" fill="#f2f2f2" opacity=".8"/>`).join('')}
 ${suv(820, 760, 1.25, 'url(#carWhite)')}${sedan(700, 790, 1.3, 'url(#carRed)')}
 <rect x="0" y="0" width="${BW}" height="${BH}" fill="#000" opacity=".25"/>
 ${label(BW, BH)}</svg>`;
await sharp(Buffer.from(banner)).webp({ quality: 76 }).toFile(OUT + 'banner-xe-dich-vu-tu-linh.webp');
await sharp(Buffer.from(banner)).resize(800).webp({ quality: 72 }).toFile(OUT + 'banner-xe-dich-vu-tu-linh-800.webp');

// Ảnh chia sẻ mạng xã hội (Open Graph) 1200x630
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">${defs}
 <rect width="1200" height="630" fill="${DARK}"/><rect x="0" y="0" width="22" height="630" fill="${RED}"/>
 <text x="70" y="150" font-family="DejaVu Sans" font-weight="bold" font-size="64" fill="#fff">XE DỊCH VỤ</text>
 <text x="70" y="235" font-family="DejaVu Sans" font-weight="bold" font-size="84" fill="${RED}">TÚ LINH</text>
 <text x="70" y="300" font-family="DejaVu Sans" font-size="32" fill="#ddd">Xe ghép · Taxi · Đưa đón Tam Kỳ – Đà Nẵng</text>
 <rect x="70" y="350" width="470" height="70" rx="35" fill="${RED}"/><text x="305" y="397" text-anchor="middle" font-family="DejaVu Sans" font-weight="bold" font-size="34" fill="#fff">0367.016.234</text>
 <rect x="70" y="440" width="470" height="70" rx="35" fill="#fff"/><text x="305" y="487" text-anchor="middle" font-family="DejaVu Sans" font-weight="bold" font-size="34" fill="${RED}">0915.442.932</text>
 <text x="70" y="570" font-family="DejaVu Sans" font-size="26" fill="#aaa">Uy tín – An toàn – Tận tâm</text>
 ${sedan(640, 520, 1.15)}</svg>`;
await sharp(Buffer.from(og)).jpeg({ quality: 82 }).toFile(OUT + 'og-xe-dich-vu-tu-linh.jpg');

writeFileSync(OUT + 'README.txt', 'Toàn bộ ảnh trong thư mục này là ẢNH MINH HỌA tạo bằng đồ họa vector, không phải ảnh đội xe thực tế.\nKhi có ảnh xe thật, tải lên qua trang /admin hoặc thay file cùng tên.\n');
console.log('Done', Object.keys(scenes).length + 2, 'images');
