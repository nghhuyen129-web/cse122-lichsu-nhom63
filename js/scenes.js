/* ===== Kiến thức mở rộng và sơ đồ động ===== */
const MORE={
"dien-bien-phu":[
["Vì sao Điện Biên Phủ?","Đây là lòng chảo rộng ở Tây Bắc, gần biên giới Lào. Pháp muốn chặn đường ta sang Thượng Lào và nhử chủ lực ta đến để tiêu diệt. Họ tin ta không thể đưa pháo lớn và tiếp tế lên đây."],
["Ta chuẩn bị ra sao?","Bộ đội mở đường, kéo pháo bằng sức người. Hàng chục vạn lượt dân công gùi, gánh và thồ lương thực bằng xe đạp. Pháo được đặt trong hầm trên sườn núi, bắn thẳng xuống lòng chảo."],
["Ba đợt tiến công","Đợt 1 (13–17/3): diệt cụm cứ điểm phía Bắc. Đợt 2 (30/3 – cuối tháng 4): đánh dãy đồi phía Đông, đào hào siết vòng vây, cắt sân bay. Đợt 3 (1/5 – 7/5): tổng công kích."],
["Gương tiêu biểu","Tô Vĩnh Diện lấy thân mình chèn pháo. Phan Đình Giót lấy thân mình lấp lỗ châu mai. Bế Văn Đàn lấy vai làm giá súng."],
["Ý nghĩa","Đập tan kế hoạch Navarre, buộc Pháp đàm phán ở Genève và cổ vũ phong trào giải phóng dân tộc trên thế giới."],
["Bài học","Đường lối đúng, đánh chắc thắng chắc, và sức mạnh của toàn dân ở cả tiền tuyến lẫn hậu phương."]],
"bach-dang":[
["Nguyên nhân","Năm 937, Kiều Công Tiễn giết Dương Đình Nghệ để đoạt quyền. Ngô Quyền đem quân trị tội, Kiều Công Tiễn cầu cứu nhà Nam Hán. Vua Nam Hán nhân đó sai con là Hoằng Tháo đem quân sang."],
["Chuẩn bị","Ngô Quyền trừ Kiều Công Tiễn trước, rồi cho đóng cọc gỗ đầu vót nhọn, bịt sắt ở cửa sông Bạch Đằng, bố trí quân mai phục hai bên bờ."],
["Yếu tố thuỷ triều","Triều lên che kín bãi cọc, thuyền nhẹ ra khiêu chiến và giả thua. Triều rút, cọc nhô lên, thuyền lớn của địch mắc kẹt và bị đánh từ nhiều phía."],
["Kết quả","Quân Nam Hán đại bại, Hoằng Tháo tử trận. Vua Nam Hán phải bỏ ý định xâm lược."],
["Ý nghĩa","Chấm dứt hơn một nghìn năm Bắc thuộc. Năm 939 Ngô Quyền xưng vương, đóng đô ở Cổ Loa."],
["Bài học","Biết tận dụng địa hình, thời tiết và chủ động chọn nơi đánh. Trận địa cọc sau này tiếp tục được vận dụng năm 1288."]],
"hai-ba-trung":[
["Bối cảnh","Nhà Đông Hán cai trị hà khắc, thu thuế nặng, ép dân theo phong tục Hán. Thái thú Tô Định tham tàn, giết Thi Sách, chồng Trưng Trắc."],
["Lực lượng","Trưng Trắc và Trưng Nhị là con gái Lạc tướng huyện Mê Linh. Nhiều hào kiệt, trong đó có nhiều nữ tướng theo truyền thuyết như Lê Chân, Bát Nàn, hưởng ứng."],
["Diễn biến chính","Khởi nghĩa ở Hát Môn, tiến đánh Mê Linh, Cổ Loa rồi Luy Lâu. Tô Định phải bỏ chạy. Trưng Trắc được suy tôn làm vua, đóng đô ở Mê Linh."],
["Chống Mã Viện","Năm 42, Mã Viện đem quân sang. Hai Bà đánh ở Lãng Bạc, rồi lui về Cấm Khê và hy sinh năm 43."],
["Ý nghĩa","Cuộc khởi nghĩa lớn đầu tiên chống Bắc thuộc, thể hiện ý chí độc lập và vai trò to lớn của phụ nữ."],
["Bài học","Đoàn kết tạo nên sức mạnh. Giữ được độc lập đòi hỏi lực lượng và sự chuẩn bị lâu dài."]]};

const T=(x,y,t,c="var(--ink)")=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="11" font-weight="600" fill="${c}">${t}</text>`;
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const A=(d,c="var(--red)")=>`<path class="mv" d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`+
  (calm?"":[0,1].map(k=>`<text font-size="17" text-anchor="middle" opacity="0">${c==="var(--red)"||c==="#9C2F26"?"🚩":"⚔️"}<set attributeName="opacity" to="1" begin="${k*1.2}s"/><animateMotion dur="2.4s" begin="${k*1.2}s" repeatCount="indefinite" path="${d}"/></text>`).join(""));
const BOOM=(x,y)=>`<text class="boom" x="${x}" y="${y}" font-size="26" text-anchor="middle">💥</text>`;
const C=(x,y,n,c="#4a5d8a")=>`<circle cx="${x}" cy="${y}" r="11" fill="${c}"/>`+T(x,y+23,n);
const hills=[[22,45],[60,25],[325,35],[345,110],[20,130],[35,215],[320,215],[290,25]].map(([x,y])=>`<path d="M${x-22} ${y+15}L${x} ${y-18}L${x+22} ${y+15}Z" fill="#8a9a6b" opacity=".55"/>`).join("");
const valley='<ellipse cx="180" cy="125" rx="120" ry="100" fill="#d9c493" opacity=".55"/>';
const forts=(a,b,c)=>C(180,45,"Độc Lập",a)+C(250,70,"Him Lam",a)+C(108,65,"Bản Kéo",a)+C(218,128,"Đồi A1",b)+C(175,135,"Mường Thanh",c)+C(170,200,"Hồng Cúm",c);
const R="#9C2F26", B="#4a5d8a";
const river=`<path d="M0 40C110 60 150 90 360 85L360 185C170 175 100 200 0 195Z" fill="#8fb3c4"/>`;
const stakes=up=>Array.from({length:11},(_,i)=>`<path d="M${190+i%4*12} ${102+i*7}v${up?-16:-7}" stroke="#4E2E1B" stroke-width="4" opacity="${up?1:.3}"/>`).join("");
const ship=(x,y,c)=>`<path d="M${x-18} ${y}h36l-8 10h-20z M${x} ${y}v-18l13 14z" fill="${c}"/>`;
const sites=C(65,170,"Hát Môn",R)+C(115,95,"Mê Linh",R)+C(185,125,"Cổ Loa",R)+C(255,165,"Luy Lâu",B);
const SCENES={
"dien-bien-phu":[
["13–17/3: mở màn, diệt ba cứ điểm phía Bắc",valley+hills+forts(B,B,B)+A("M300 25L263 60")+A("M180 0V30")+A("M55 30L93 56")],
["30/3 – cuối 4: đánh đồi phía Đông, đào hào siết vòng vây",valley+hills+forts(R,B,B)+'<ellipse cx="180" cy="135" rx="72" ry="47" fill="none" stroke="#9C2F26" stroke-width="3" stroke-dasharray="4 5"/>'+A("M320 135L235 129")+A("M290 195L232 145")],
["7/5: tổng công kích, cờ chiến thắng trên hầm Đờ Cát",valley+hills+forts(R,R,R)+A("M50 130L150 133")+A("M320 130L240 130")+A("M180 85V115")+'<path d="M175 125v-34h30l-7 9 7 9h-30" fill="#9C2F26" stroke="#4E2E1B"/>']],
"bach-dang":[
["Triều lên: cọc ngầm bị che, thuyền địch tiến vào",river+stakes(false)+ship(300,130,B)+ship(325,160,B)+A("M345 110H255",B)+T(305,105,"Quân Nam Hán")+T(205,75,"Bãi cọc ngầm")],
["Nhử địch: thuyền nhẹ giả thua, dẫn qua bãi cọc",river+stakes(false)+ship(90,135,R)+ship(150,130,B)+A("M175 155H65")+A("M270 115H175",B)+T(90,110,"Thuyền ta")],
["Triều rút: cọc nhô lên, phục binh đánh hai bên",river+stakes(true)+ship(130,130,B)+ship(160,160,B)+A("M45 140H105")+A("M95 30L135 105")+A("M95 230L140 180")+T(50,30,"Phục binh")+T(290,70,"Đường rút bị chặn")]],
"hai-ba-trung":[
["Mùa xuân năm 40: dựng cờ ở Hát Môn",sites+'<circle cx="65" cy="170" r="24" fill="none" stroke="#9C2F26" stroke-width="3"/>'],
["Năm 40: tiến đánh Mê Linh, Cổ Loa, Luy Lâu",sites+A("M70 155L103 108")+A("M128 98L172 116")+A("M197 133L241 157")],
["42–43: Mã Viện tấn công, Hai Bà lui về Cấm Khê",sites+A("M350 40L225 105",B)+T(300,35,"Quân Mã Viện")+T(228,95,"Lãng Bạc")+A("M170 140L75 215")+T(105,232,"Cấm Khê")]]};

/* ===== Sơ đồ cho các bài mới ===== */
const S=(x,y,n,c="#9C2F26")=>C(x,y,n,c);
const water=d=>`<path d="${d}" fill="none" stroke="#8fb3c4" stroke-width="20" stroke-linecap="round"/>`;
const nn=water("M0 115C90 95 210 140 360 110")+S(250,28,"Ung Châu",B)+S(170,200,"Thăng Long")+T(60,95,"Sông Như Nguyệt");
SCENES["nhu-nguyet"]=[
["1075–1076: tiến công trước sang Ung Châu",nn+A("M170 185L242 45")+BOOM(275,40)],
["1076: rút về, lập chiến luỹ bờ nam",nn+'<path d="M40 135C130 135 220 155 320 132" fill="none" stroke="#4E2E1B" stroke-width="6" stroke-dasharray="3 4"/>'+A("M240 45C290 100 240 130 185 185")],
["1077: chặn quân Tống rồi phản công",nn+A("M250 40L195 100",B)+A("M110 185L170 135")+BOOM(190,122)]];
const mn=water("M0 70C120 110 220 100 360 160")+S(165,105,"Thăng Long")+S(150,200,"Thiên Trường");
SCENES["mong-nguyen"]=[
["1258: phản công ở Đông Bộ Đầu",mn+A("M20 20L150 95",B)+A("M150 185L163 122")+BOOM(195,95)],
["1285: hai gọng kìm địch bị bẻ gãy ở Hàm Tử, Chương Dương",mn+A("M175 0L167 85",B)+A("M330 230L225 145",B)+A("M150 188L205 135")+BOOM(215,125)+T(260,125,"Hàm Tử")],
["1288: đại thắng trên sông Bạch Đằng",mn+S(300,150,"Bạch Đằng")+A("M180 110L280 142",B)+A("M290 70L300 130")+A("M230 220L290 165")+BOOM(325,140)]];
const ls=S(185,30,"Chi Lăng")+S(175,90,"Đông Quan",B)+S(130,150,"Lam Sơn")+S(155,210,"Nghệ An");
SCENES["lam-son"]=[
["1418: dựng cờ ở Lam Sơn",ls+'<circle class="ring" cx="130" cy="150" r="22" fill="none" stroke="#9C2F26" stroke-width="3"/>'],
["1424–1426: vào Nghệ An rồi tiến ra Bắc",ls+A("M125 155L148 200")+A("M165 205C240 170 230 120 185 98")+T(255,120,"Tốt Động")],
["1427: thắng Chi Lăng, vây Đông Quan",ls+A("M230 0L192 24",B)+A("M135 140L167 100")+BOOM(215,35)]];
const qt=S(185,30,"Thăng Long",B)+S(182,80,"Ngọc Hồi",B)+S(160,130,"Tam Điệp")+S(150,175,"Nghệ An")+S(175,215,"Phú Xuân");
SCENES["quang-trung"]=[
["Cuối 1788: quân Thanh chiếm Thăng Long, quân ta giữ Tam Điệp",qt+A("M290 0L200 25",B)],
["Hành quân thần tốc từ Phú Xuân ra Bắc",qt+A("M170 210L148 178")+A("M148 170L158 135")],
["Mùng 5 Tết Kỷ Dậu: đại phá quân Thanh",qt+A("M160 125L180 90")+A("M110 60L170 35")+BOOM(215,80)+BOOM(215,30)]];
const cm=S(170,28,"Tân Trào")+S(190,75,"Hà Nội")+S(195,145,"Huế")+S(165,212,"Sài Gòn");
SCENES["cach-mang-thang-tam"]=[
["13–15/8: quyết định tổng khởi nghĩa",cm+'<circle class="ring" cx="170" cy="28" r="22" fill="none" stroke="#9C2F26" stroke-width="3"/>'],
["19/8: giành chính quyền ở Hà Nội",cm+A("M170 35L188 68")+A("M90 75H172")+A("M300 75H208")],
["23–25/8: thắng lợi ở Huế và Sài Gòn",cm+A("M195 82L197 130")+A("M192 152L172 200")+BOOM(230,145)+BOOM(130,212)]];

let voice=null;
function mountScene(box,slug){
  const sc=SCENES[slug]; let i=0,timer;
  if(!sc){ box.innerHTML=""; box.previousElementSibling.classList.add("hidden"); return; }
  box.previousElementSibling.classList.remove("hidden");
  box.innerHTML=`<div class="sc-map"></div><p class="sc-cap" aria-live="polite"></p>
    <div class="vz-tabs">${sc.map((s,k)=>`<button type="button" class="btn btn-light small" data-s="${k}">Bước ${k+1}</button>`).join("")}<button type="button" class="btn btn-primary small" data-play>▶ Phát diễn biến</button><button type="button" class="btn btn-light small" data-say>🔊 Đọc to</button></div>
    <p class="sc-note">Sơ đồ minh hoạ, không theo tỉ lệ. Đỏ là quân ta, xanh là quân địch. Giọng đọc máy: VAIS-1000 (CC BY 4.0).</p>`;
  const show=k=>{
    i=k;
    box.querySelector(".sc-map").innerHTML=`<svg viewBox="0 0 360 240" role="img" aria-label="${sc[k][0]}">${sc[k][1]}</svg>`;
    box.querySelector(".sc-cap").textContent=sc[k][0];
    box.querySelectorAll("[data-s]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.s===k));
  };
  box.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{clearInterval(timer);show(+b.dataset.s)});
  box.querySelector("[data-play]").onclick=()=>{
    clearInterval(timer); show(0);
    timer=setInterval(()=>{ if(!box.isConnected||i>=sc.length-1) return clearInterval(timer); show(i+1); },2500);
  };
  box.querySelector("[data-say]").onclick=()=>{
    if(voice) voice.pause();
    clearInterval(timer);
    voice=new Audio("data:audio/mpeg;base64,"+VOICE[sc[i][0]]);
    voice.play().catch(()=>toast("Trình duyệt đang chặn âm thanh. Hãy bấm lại."));
  };
  show(0);
  if(!calm) box.querySelector("[data-play]").click();
}
