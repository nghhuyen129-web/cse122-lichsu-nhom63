/* Mô-đun trực tuyến hóa & tương tác dòng thời gian (feature/student) */
export const T = (x, y, t, c = "var(--ink)") =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-size="11" font-weight="600" fill="${c}">${t}</text>`;

export const A = (d, c = "var(--red)", calm = false) =>
  `<path class="mv" d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>` +
  (calm ? "" : [0, 1].map(k =>
    `<text font-size="17" text-anchor="middle" opacity="0">${c === "var(--red)" || c === "#9C2F26" ? "🚩" : "⚔️"}<set attributeName="opacity" to="1" begin="${k * 1.2}s"/><animateMotion dur="2.4s" begin="${k * 1.2}s" repeatCount="indefinite" path="${d}"/></text>`
  ).join(""));

export const BOOM = (x, y) => `<text class="boom" x="${x}" y="${y}" font-size="26" text-anchor="middle">💥</text>`;
export const C = (x, y, n, c = "#4a5d8a") => `<circle cx="${x}" cy="${y}" r="11" fill="${c}"/>` + T(x, y + 23, n);

const R = "#9C2F26", B = "#4a5d8a";
const water = d => `<path d="${d}" fill="none" stroke="#8fb3c4" stroke-width="20" stroke-linecap="round"/>`;
const hills = [[22,45],[60,25],[325,35],[345,110],[20,130],[35,215],[320,215],[290,25]]
  .map(([x,y]) => `<path d="M${x-22} ${y+15}L${x} ${y-18}L${x+22} ${y+15}Z" fill="#8a9a6b" opacity=".55"/>`).join("");
const valley = '<ellipse cx="180" cy="125" rx="120" ry="100" fill="#d9c493" opacity=".55"/>';
const forts = (a,b,c) => C(180,45,"Độc Lập",a)+C(250,70,"Him Lam",a)+C(108,65,"Bản Kéo",a)+C(218,128,"Đồi A1",b)+C(175,135,"Mường Thanh",c)+C(170,200,"Hồng Cúm",c);
const river = '<path d="M0 40C110 60 150 90 360 85L360 185C170 175 100 200 0 195Z" fill="#8fb3c4"/>';
const stakes = up => Array.from({length:11},(_,i)=>`<path d="M${190+i%4*12} ${102+i*7}v${up?-16:-7}" stroke="#4E2E1B" stroke-width="4" opacity="${up?1:.3}"/>`).join("");
const ship = (x,y,c) => `<path d="M${x-18} ${y}h36l-8 10h-20zM${x} ${y}v-18l13 14z" fill="${c}"/>`;
const sites = C(65,170,"Hát Môn",R)+C(115,95,"Mê Linh",R)+C(185,125,"Cổ Loa",R)+C(255,165,"Luy Lâu",B);
const nn = water("M0 115C90 95 210 140 360 110")+C(250,28,"Ung Châu",B)+C(170,200,"Thăng Long",R)+T(60,95,"Sông Như Nguyệt");
const mn = water("M0 70C120 110 220 100 360 160")+C(165,105,"Thăng Long",R)+C(150,200,"Thiên Trường",R);
const ls = C(185,30,"Chi Lăng",R)+C(175,90,"Đông Quan",B)+C(130,150,"Lam Sơn",R)+C(155,210,"Nghệ An",R);
const qt = C(185,30,"Thăng Long",B)+C(182,80,"Ngọc Hồi",B)+C(160,130,"Tam Điệp",R)+C(150,175,"Nghệ An",R)+C(175,215,"Phú Xuân",R);
const cm = C(170,28,"Tân Trào",R)+C(190,75,"Hà Nội",R)+C(195,145,"Huế",R)+C(165,212,"Sài Gòn",R);

export const SCENES = {
  "dien-bien-phu": [
    ["13–17/3: mở màn, diệt ba cứ điểm phía Bắc", valley+hills+forts(B,B,B)+A("M300 25L263 60")+A("M180 0V30")+A("M55 30L93 56")],
    ["30/3 – cuối 4: đánh đồi phía Đông, đào hào siết vòng vây", valley+hills+forts(R,B,B)+'<ellipse cx="180" cy="135" rx="72" ry="47" fill="none" stroke="#9C2F26" stroke-width="3" stroke-dasharray="4 5"/>'+A("M320 135L235 129")+A("M290 195L232 145")],
    ["7/5: tổng công kích, cờ chiến thắng trên hầm Đờ Cát", valley+hills+forts(R,R,R)+A("M50 130L150 133")+A("M320 130L240 130")+A("M180 85V115")+'<path d="M175 125v-34h30l-7 9 7 9h-30" fill="#9C2F26" stroke="#4E2E1B"/>']
  ],
  "bach-dang": [
    ["Triều lên: cọc ngầm bị che, thuyền địch tiến vào", river+stakes(false)+ship(300,130,B)+ship(325,160,B)+A("M345 110H255",B)+T(305,105,"Quân Nam Hán")+T(205,75,"Bãi cọc ngầm")],
    ["Nhử địch: thuyền nhẹ giả thua, dẫn qua bãi cọc", river+stakes(false)+ship(90,135,R)+ship(150,130,B)+A("M175 155H65")+A("M270 115H175",B)+T(90,110,"Thuyền ta")],
    ["Triều rút: cọc nhô lên, phục binh đánh hai bên", river+stakes(true)+ship(130,130,B)+ship(160,160,B)+A("M45 140H105")+A("M95 30L135 105")+A("M95 230L140 180")+T(50,30,"Phục binh")+T(290,70,"Đường rút bị chặn")]
  ],
  "hai-ba-trung": [
    ["Mùa xuân năm 40: dựng cờ ở Hát Môn", sites+'<circle cx="65" cy="170" r="24" fill="none" stroke="#9C2F26" stroke-width="3"/>'],
    ["Năm 40: tiến đánh Mê Linh, Cổ Loa, Luy Lâu", sites+A("M70 155L103 108")+A("M128 98L172 116")+A("M197 133L241 157")],
    ["42–43: Mã Viện tấn công, Hai Bà lui về Cấm Khê", sites+A("M350 40L225 105",B)+T(300,35,"Quân Mã Viện")+T(228,95,"Lãng Bạc")+A("M170 140L75 215")+T(105,232,"Cấm Khê")]
  ],
  "nhu-nguyet": [
    ["1075–1076: tiến công trước sang Ung Châu", nn+A("M170 185L242 45")+BOOM(275,40)],
    ["1076: rút về, lập chiến luỹ bờ nam", nn+'<path d="M40 135C130 135 220 155 320 132" fill="none" stroke="#4E2E1B" stroke-width="6" stroke-dasharray="3 4"/>'+A("M240 45C290 100 240 130 185 185")],
    ["1077: chặn quân Tống rồi phản công", nn+A("M250 40L195 100",B)+A("M110 185L170 135")+BOOM(190,122)]
  ],
  "mong-nguyen": [
    ["1258: phản công ở Đông Bộ Đầu", mn+A("M20 20L150 95",B)+A("M150 185L163 122")+BOOM(195,95)],
    ["1285: hai gọng kìm địch bị bẻ gãy ở Hàm Tử, Chương Dương", mn+A("M175 0L167 85",B)+A("M330 230L225 145",B)+A("M150 188L205 135")+BOOM(215,125)+T(260,125,"Hàm Tử")],
    ["1288: đại thắng trên sông Bạch Đằng", mn+C(300,150,"Bạch Đằng",R)+A("M180 110L280 142",B)+A("M290 70L300 130")+A("M230 220L290 165")+BOOM(325,140)]
  ],
  "lam-son": [
    ["1418: dựng cờ ở Lam Sơn", ls+'<circle class="ring" cx="130" cy="150" r="22" fill="none" stroke="#9C2F26" stroke-width="3"/>'],
    ["1424–1426: vào Nghệ An rồi tiến ra Bắc", ls+A("M125 155L148 200")+A("M165 205C240 170 230 120 185 98")+T(255,120,"Tốt Động")],
    ["1427: thắng Chi Lăng, vây Đông Quan", ls+A("M230 0L192 24",B)+A("M135 140L167 100")+BOOM(215,35)]
  ],
  "quang-trung": [
    ["Cuối 1788: quân Thanh chiếm Thăng Long, quân ta giữ Tam Điệp", qt+A("M290 0L200 25",B)],
    ["Hành quân thần tốc từ Phú Xuân ra Bắc", qt+A("M170 210L148 178")+A("M148 170L158 135")],
    ["Mùng 5 Tết Kỷ Dậu: đại phá quân Thanh", qt+A("M160 125L180 90")+A("M110 60L170 35")+BOOM(215,80)+BOOM(215,30)]
  ],
  "cach-mang-thang-tam": [
    ["13–15/8: quyết định tổng khởi nghĩa", cm+'<circle class="ring" cx="170" cy="28" r="22" fill="none" stroke="#9C2F26" stroke-width="3"/>'],
    ["19/8: giành chính quyền ở Hà Nội", cm+A("M170 35L188 68")+A("M90 75H172")+A("M300 75H208")],
    ["23–25/8: thắng lợi ở Huế và Sài Gòn", cm+A("M195 82L197 130")+A("M192 152L172 200")+BOOM(230,145)+BOOM(130,212)]
  ]
};

export function onThisDay() {
  const now = new Date(), t = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const ev = [
    [3,2,"Thành lập Đảng (1930)"],[13,3,"Mở màn Điện Biên Phủ (1954)"],[30,4,"Giải phóng miền Nam (1975)"],
    [7,5,"Chiến thắng Điện Biên Phủ (1954)"],[5,6,"Bác Hồ ra đi cứu nước (1911)"],[19,8,"Cách mạng tháng Tám ở Hà Nội (1945)"],
    [2,9,"Tuyên ngôn Độc lập (1945)"],[19,12,"Toàn quốc kháng chiến (1946)"],[27,1,"Hiệp định Paris (1973)"]
  ].map(([d,m,n]) => {
    const x = new Date(t.getFullYear(), m - 1, d);
    if (x < t) x.setFullYear(x.getFullYear() + 1);
    return { n, d, m, left: Math.round((x - t) / 864e5) };
  }).sort((a,b) => a.left - b.left)[0];
  return `<b>${ev.left ? `Còn ${ev.left} ngày đến ${ev.d}/${ev.m}` : "Ngày này năm xưa"}:</b> ${ev.n}`;
}

export function mountScene(box, slug, { calm = false, onNotify } = {}) {
  const sc = SCENES[slug];
  let i = 0, timer;
  if (!sc) { box.innerHTML = ""; box.previousElementSibling?.classList.add("hidden"); return; }
  box.previousElementSibling?.classList.remove("hidden");
  box.innerHTML = `<div class="sc-map"></div><p class="sc-cap" aria-live="polite"></p><div class="vz-tabs">${sc.map((_,k)=>`<button type="button" class="btn btn-light small" data-s="${k}">Bước ${k+1}</button>`).join("")}<button type="button" class="btn btn-primary small" data-play>▶ Phát</button><button type="button" class="btn btn-light small" data-say>🔊 Đọc to</button></div><p class="sc-note">Sơ đồ minh hoạ, không theo tỉ lệ. Đỏ: quân ta, xanh: quân địch.</p>`;
  const show = k => {
    i = k;
    box.querySelector(".sc-map").innerHTML = `<svg viewBox="0 0 360 240" role="img" aria-label="${sc[k][0].replace(/"/g,"&quot;")}">${sc[k][1]}</svg>`;
    box.querySelector(".sc-cap").textContent = sc[k][0];
    box.querySelectorAll("[data-s]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.s === k));
  };
  box.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { clearInterval(timer); show(+b.dataset.s); });
  box.querySelector("[data-play]").onclick = () => {
    clearInterval(timer); show(0);
    timer = setInterval(() => { if (!box.isConnected || i >= sc.length - 1) return clearInterval(timer); show(i + 1); }, 2500);
  };
  box.querySelector("[data-say]").onclick = () => {
    clearInterval(timer);
    if (!("speechSynthesis" in window)) return onNotify?.("Trình duyệt chưa hỗ trợ đọc to.");
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(sc[i][0]); u.lang = "vi-VN"; speechSynthesis.speak(u);
  };
  show(0);
  if (!calm) box.querySelector("[data-play]").click();
}
