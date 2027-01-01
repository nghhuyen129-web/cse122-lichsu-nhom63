/* ===== Thêm bài học và nhân vật ===== */
const N=(slug,tag,year,title,sub,ctx,miles,steps,side,rows,rem,conf,quiz)=>
  addLesson(slug,tag,year,title,sub,ctx,miles.split(";").map(x=>x.split("|")),steps.map(x=>x.split("|")),side,rows.map(x=>x.split("|")),rem,[conf],quiz.map(x=>x.split("|")));
N("van-lang","Dựng nước","TK VII – 179 TCN","Văn Lang và Âu Lạc","Buổi đầu dựng nước của người Việt.","Nghề trồng lúa nước và đúc đồng phát triển, nhu cầu trị thuỷ, chống ngoại xâm đưa các bộ lạc liên kết lại.",
"Khoảng TK VII TCN|Nước Văn Lang ra đời.;Khoảng TK III TCN|An Dương Vương lập nước Âu Lạc.;179 TCN|Âu Lạc rơi vào tay Triệu Đà.",
["Văn Lang|Hùng Vương đứng đầu, kinh đô ở Phong Châu; giúp việc có Lạc hầu, Lạc tướng.","Âu Lạc|Thục Phán xưng An Dương Vương, xây thành Cổ Loa, có nỏ bắn được nhiều mũi tên.","Bài học mất nước|Chủ quan, mất đoàn kết khiến Âu Lạc thất bại trước Triệu Đà."],
"Âu Lạc",["Kinh đô|Phong Châu (Văn Lang)|Cổ Loa","Đứng đầu|Hùng Vương|An Dương Vương"],["Trống đồng Đông Sơn là di vật tiêu biểu.","Thành Cổ Loa ở Hà Nội ngày nay."],"Hùng Vương gắn với Văn Lang; An Dương Vương gắn với Âu Lạc.",["Kinh đô Văn Lang ở đâu?|<b>Phong Châu</b>.","Ai xây thành Cổ Loa?|<b>An Dương Vương</b>."]);
N("ly-bi","Bắc thuộc","542–602","Lý Bí và nước Vạn Xuân","Giành độc lập, xưng đế giữa thời Bắc thuộc.","Nhà Lương cai trị hà khắc, thuế khoá nặng nề.",
"542|Lý Bí khởi nghĩa.;544|Lập nước Vạn Xuân.;550|Triệu Quang Phục đánh thắng quân Lương.;602|Nhà Tuỳ chiếm nước ta.",
["Khởi nghĩa|Chỉ trong thời gian ngắn, nghĩa quân chiếm được hầu hết các quận huyện.","Dựng nước|Lý Bí xưng Lý Nam Đế, đặt tên nước là Vạn Xuân.","Kháng chiến|Triệu Quang Phục lập căn cứ ở đầm Dạ Trạch, đánh du kích."],
"Nhà Lương",["Chỉ huy|Lý Bí, Triệu Quang Phục|Trần Bá Tiên","Cách đánh|Du kích ở đầm lầy|Tiến công quy mô lớn"],["Tên nước <strong>Vạn Xuân</strong> thể hiện mong đất nước mãi trường tồn."],"Triệu Quang Phục khác Triệu Đà.",["Lý Bí đặt tên nước là gì?|<b>Vạn Xuân</b>.","Căn cứ của Triệu Quang Phục?|Đầm <b>Dạ Trạch</b>."]);
N("dinh-bo-linh","Nhà Đinh","968","Đinh Bộ Lĩnh dẹp loạn 12 sứ quân","Thống nhất đất nước, lập nước Đại Cồ Việt.","Sau khi Ngô Quyền mất, triều đình suy yếu, các thế lực cát cứ nổi lên.",
"944|Ngô Quyền qua đời.;965–967|Loạn 12 sứ quân.;968|Đinh Bộ Lĩnh lên ngôi hoàng đế.",
["Gây dựng lực lượng|Đinh Bộ Lĩnh từ Hoa Lư, liên kết với sứ quân Trần Lãm.","Dẹp loạn|Vừa đánh vừa thu phục, lần lượt dẹp yên các sứ quân.","Dựng nước|Đặt tên nước Đại Cồ Việt, đóng đô ở Hoa Lư."],
"Các sứ quân",["Mục tiêu|Thống nhất|Cát cứ","Kết quả|Thắng lợi|Bị dẹp yên"],["Ông còn được gọi là <strong>Vạn Thắng Vương</strong>."],"Đại Cồ Việt (968) khác Đại Việt (1054).",["Kinh đô nhà Đinh?|<b>Hoa Lư</b>.","Tên nước thời Đinh?|<b>Đại Cồ Việt</b>."]);
N("le-hoan","Tiền Lê","981","Lê Hoàn chống Tống","Giữ vững nền độc lập non trẻ.","Năm 979 vua Đinh bị ám hại, vua nối ngôi còn nhỏ, nhà Tống nhân cơ hội xâm lược.",
"980|Lê Hoàn được suy tôn lên ngôi.;981|Đánh bại quân Tống.",
["Đổi ngôi vì nước|Thái hậu Dương Vân Nga trao áo long cổn cho Lê Hoàn.","Chặn giặc|Quân ta chặn địch ở vùng sông Bạch Đằng và biên giới phía Bắc.","Thắng lợi|Tướng Hầu Nhân Bảo tử trận, nhà Tống phải rút quân."],
"Nhà Tống",["Chỉ huy|Lê Hoàn|Hầu Nhân Bảo","Kết quả|Giữ được độc lập|Thất bại"],["Lê Hoàn lập ra nhà <strong>Tiền Lê</strong>."],"Tiền Lê (Lê Hoàn) khác Lê sơ (Lê Lợi).",["Ai lãnh đạo kháng chiến năm 981?|<b>Lê Hoàn</b>.","Tướng Tống nào tử trận?|<b>Hầu Nhân Bảo</b>."]);
N("doi-do","Nhà Lý","1010","Lý Công Uẩn dời đô","Thăng Long trở thành kinh đô.","Đất nước đã ổn định, Hoa Lư chật hẹp, cần một trung tâm để phát triển lâu dài.",
"1009|Nhà Lý thành lập.;1010|Ban Chiếu dời đô, chuyển ra Đại La.;1054|Đổi tên nước là Đại Việt.",
["Quyết định|Lý Thái Tổ ban Chiếu dời đô, nêu lý do chọn Đại La.","Vị thế mới|Đại La ở trung tâm, đất rộng, bằng phẳng, giao thông thuận lợi.","Phát triển|Đổi tên thành Thăng Long, xây dựng cung điện, mở mang kinh tế."],
"Đại La",["Địa thế|Núi non hiểm trở|Rộng, bằng phẳng","Phù hợp|Phòng thủ|Phát triển lâu dài"],["Thăng Long nghĩa là <strong>rồng bay lên</strong>."],"Dời đô năm 1010, không phải 1009.",["Ai dời đô?|<b>Lý Công Uẩn</b>.","Đại La được đổi tên là gì?|<b>Thăng Long</b>."]);
N("rach-gam","Tây Sơn","1785","Rạch Gầm – Xoài Mút","Trận thuỷ chiến đánh tan quân Xiêm.","Nguyễn Ánh cầu viện, quân Xiêm kéo vào miền Tây Nam Bộ năm 1784.",
"1784|Quân Xiêm sang.;1/1785|Nguyễn Huệ thắng ở Rạch Gầm – Xoài Mút.",
["Chọn trận địa|Đoạn sông Tiền từ Rạch Gầm đến Xoài Mút có cù lao, thuận lợi mai phục.","Nhử địch|Quân Tây Sơn giả thua, dẫn thuyền địch vào trận địa.","Tổng công kích|Thuỷ binh và pháo trên bờ đánh ập, quân Xiêm đại bại."],
"Quân Xiêm",["Chỉ huy|Nguyễn Huệ|Chiêu Tăng, Chiêu Sương","Yếu tố|Mai phục, bất ngờ|Chủ quan"],["Đây là một trong những trận thuỷ chiến lớn nhất lịch sử nước ta."],"Đánh quân Xiêm năm 1785, đánh quân Thanh năm 1789.",["Ai chỉ huy?|<b>Nguyễn Huệ</b>.","Trận đánh trên sông nào?|Sông <b>Tiền</b>."]);
N("can-vuong","Chống Pháp","1885–1896","Phong trào Cần Vương","Giúp vua cứu nước.","Triều đình ký hiệp ước đầu hàng, phe chủ chiến quyết kháng Pháp.",
"7/1885|Ban chiếu Cần Vương.;1886–1887|Khởi nghĩa Ba Đình.;1888|Vua Hàm Nghi bị bắt.;1896|Khởi nghĩa Hương Khê kết thúc.",
["Mở đầu|Tôn Thất Thuyết đưa vua Hàm Nghi ra Tân Sở và ban chiếu.","Lan rộng|Nổi bật là Ba Đình, Bãi Sậy, Hương Khê.","Kết thúc|Thất bại do lực lượng phân tán, thiếu đường lối chung."],
"Thực dân Pháp",["Lãnh đạo|Văn thân, sĩ phu|Bộ máy xâm lược","Vũ khí|Thô sơ, tự chế|Hiện đại"],["Hương Khê của <strong>Phan Đình Phùng</strong> là cuộc khởi nghĩa tiêu biểu nhất."],"Yên Thế không thuộc phong trào Cần Vương.",["Vua nào gắn với chiếu Cần Vương?|<b>Hàm Nghi</b>.","Ai lãnh đạo khởi nghĩa Hương Khê?|<b>Phan Đình Phùng</b>."]);
N("cuu-nuoc","1911 – 1930","1911–1930","Nguyễn Ái Quốc tìm đường cứu nước","Hành trình tìm con đường giải phóng dân tộc.","Các phong trào yêu nước đầu thế kỷ XX lần lượt thất bại.",
"1911|Rời bến Nhà Rồng.;1920|Đọc Luận cương của Lênin.;1925|Lập Hội Việt Nam Cách mạng Thanh niên.;1930|Thành lập Đảng.",
["Ra đi|Làm nhiều nghề, đi qua nhiều châu lục để tìm hiểu thế giới.","Tìm thấy con đường|Năm 1920 tán thành cách mạng vô sản, tham gia lập Đảng Cộng sản Pháp.","Chuẩn bị|Đào tạo cán bộ, rồi chủ trì hợp nhất các tổ chức cộng sản."],
"Bối cảnh",["Con đường|Cách mạng vô sản|Phong trào cũ bế tắc","Lực lượng|Toàn dân, nòng cốt công nông|Còn hạn hẹp"],["Ngày ra đi: <strong>5/6/1911</strong>."],"Ra đi năm 1911, trở về năm 1941.",["Bác ra đi từ đâu?|Bến <b>Nhà Rồng</b>.","Đảng thành lập năm nào?|<b>1930</b>."]);
N("ho-chi-minh-1975","1954 – 1975","1975","Đại thắng mùa Xuân 1975","Giải phóng miền Nam, thống nhất đất nước.","Sau Hiệp định Paris, thế và lực ở miền Nam chuyển biến có lợi cho cách mạng.",
"10/3|Đánh Buôn Ma Thuột.;29/3|Giải phóng Đà Nẵng.;26/4|Mở Chiến dịch Hồ Chí Minh.;30/4|Giải phóng Sài Gòn.",
["Tây Nguyên|Đòn mở đầu bất ngờ làm đối phương rối loạn.","Huế – Đà Nẵng|Quân ta tiến công thần tốc, giải phóng miền Trung.","Sài Gòn|Các cánh quân tiến vào, Dương Văn Minh tuyên bố đầu hàng."],
"Chính quyền Sài Gòn",["Chỉ huy|Đại tướng Văn Tiến Dũng|Dương Văn Minh (Tổng thống)","Tinh thần|Thần tốc, quyết thắng|Tan rã"],["Trưa <strong>30/4/1975</strong> cờ giải phóng tung bay trên Dinh Độc Lập."],"Chiến dịch Hồ Chí Minh là trận cuối, sau Tây Nguyên và Huế – Đà Nẵng.",["Chiến dịch mở đầu ở đâu?|<b>Tây Nguyên</b>.","Ai là Tư lệnh Chiến dịch Hồ Chí Minh?|<b>Văn Tiến Dũng</b>."]);
N("doi-moi","Từ 1986","1986","Công cuộc Đổi mới","Bước ngoặt phát triển đất nước.","Kinh tế khủng hoảng, thiếu lương thực, lạm phát cao.",
"1986|Đại hội VI đề ra Đổi mới.;1995|Gia nhập ASEAN.;2007|Gia nhập WTO.",
["Đổi mới tư duy|Nhìn thẳng vào sự thật, trọng tâm là đổi mới kinh tế.","Phát triển kinh tế|Chuyển sang kinh tế hàng hoá nhiều thành phần; từ 1989 xuất khẩu gạo lớn.","Hội nhập|Mở rộng quan hệ với nhiều nước và tổ chức quốc tế."],
"Sau 1986",["Cơ chế|Bao cấp|Thị trường định hướng XHCN","Đối ngoại|Bị bao vây, hạn chế|Mở cửa, hội nhập"],["Đổi mới bắt đầu từ <strong>Đại hội VI (12/1986)</strong>."],"Đổi mới năm 1986, gia nhập WTO năm 2007.",["Đại hội nào đề ra Đổi mới?|Đại hội <b>VI</b>.","Việt Nam vào ASEAN năm nào?|<b>1995</b>."]);
LESSONS["doi-do"].compare.head=["Nội dung","Hoa Lư","Đại La"];
LESSONS["doi-moi"].compare.head=["Nội dung","Trước 1986","Sau 1986"];
LESSONS["cuu-nuoc"].compare.head=["Nội dung","Hướng đi mới","Trước đó"];
LESSONS["van-lang"].compare.head=["Nội dung","Văn Lang","Âu Lạc"];
LESSON_ORDER.splice(0,LESSON_ORDER.length,..."van-lang hai-ba-trung ly-bi bach-dang dinh-bo-linh le-hoan doi-do nhu-nguyet mong-nguyen lam-son rach-gam quang-trung can-vuong cuu-nuoc cach-mang-thang-tam dien-bien-phu ho-chi-minh-1975 doi-moi".split(" "));
LESSON_ORDER.forEach(k=>{ const v=LESSONS[k]; delete LESSONS[k]; LESSONS[k]=v; });

const PEOPLE=`Bà Triệu|226–248|Nữ anh hùng lãnh đạo khởi nghĩa chống quân Ngô.
Lý Nam Đế|503–548|Lập nước Vạn Xuân, xưng hoàng đế.
Đinh Tiên Hoàng|924–979|Dẹp loạn 12 sứ quân, lập nước Đại Cồ Việt.
Lê Đại Hành|941–1005|Đánh thắng quân Tống năm 981.
Lý Thái Tổ|974–1028|Dời đô về Thăng Long.
Lý Thường Kiệt|1019–1105|Chỉ huy kháng chiến chống Tống.
Trần Nhân Tông|1258–1308|Vua lãnh đạo chống Nguyên, lập Thiền phái Trúc Lâm.
Chu Văn An|1292–1370|Nhà giáo mẫu mực thời Trần.
Lê Lợi|1385–1433|Lãnh đạo khởi nghĩa Lam Sơn.
Nguyễn Trãi|1380–1442|Tác giả Bình Ngô đại cáo.
Lê Thánh Tông|1442–1497|Vị vua đưa Đại Việt đến thời thịnh trị.
Quang Trung|1753–1792|Đánh tan quân Xiêm và quân Thanh.
Nguyễn Du|1765–1820|Đại thi hào, tác giả Truyện Kiều.
Phan Đình Phùng|1847–1896|Thủ lĩnh khởi nghĩa Hương Khê.
Phan Bội Châu|1867–1940|Khởi xướng phong trào Đông Du.
Phan Châu Trinh|1872–1926|Chủ trương nâng cao dân trí, canh tân đất nước.
Hồ Chí Minh|1890–1969|Lãnh tụ dân tộc, đọc Tuyên ngôn Độc lập.
Võ Thị Sáu|1933–1952|Nữ chiến sĩ trẻ kiên cường thời chống Pháp.`;
const grid=document.querySelector("#nhan-vat .people-grid");
const have=grid.textContent;
grid.insertAdjacentHTML("beforeend",PEOPLE.split("\n").map(s=>s.split("|")).filter(p=>!have.includes(p[0])).map(p=>
  `<article class="person"><div class="mono">${p[0].split(" ").map(w=>w[0]).join("").slice(-3)}</div><div class="years">${p[1]}</div><h3>${p[0]}</h3><p>${p[2]}</p></article>`).join(""));

$("#homeLessonGrid").innerHTML=Object.values(LESSONS).map(l=>`<article class="lesson-card">
  <div class="lesson-tag">${esc(l.tag)} · ${esc(l.year)}</div>
  <h3>${esc(l.title)}</h3>
  <p>${esc(l.sub)}</p>
  <div class="lesson-meta"><span>6 phần học</span><span>${esc(l.minutes)}</span></div>
  <a class="btn btn-light small" href="#bai-hoc/${l.slug}">Đọc bài →</a>
</article>`).join("");

/* ===== Họa tiết: trống đồng ===== */
(function(){
  const spots=document.querySelectorAll("#dau-moc, #nhan-vat"); if(!spots.length) return;
  const ring=(r,w,dash="")=>`<circle r="${r}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
  const around=(n,el)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${i*360/n})">${el}</g>`).join("");
  spots.forEach(s=>s.insertAdjacentHTML("afterbegin",`<svg class="drum" viewBox="-200 -200 400 400" aria-hidden="true" fill="none" stroke="currentColor">
    ${ring(196,3)}${ring(184,10,"2 6")}${ring(170,1.5)}${ring(128,1.5)}${ring(96,8,"1 5")}${ring(82,1.5)}${ring(54,1.5)}
    ${around(16,'<path d="M-14 -148q14 -14 30 -4l14 -6-8 11q-8 14-26 8l-18 5z" fill="currentColor" stroke="none"/>')}
    ${around(24,'<path d="M0 -126l10 24h-20z"/>')}
    ${around(14,'<path d="M-9 -20L0 -78L9 -20z" fill="currentColor"/>')}
    <circle r="22" fill="currentColor"/></svg>`));
})();
/* Hoa sen dưới mỗi tiêu đề mục */
document.querySelectorAll("#homeLessonGrid, .people-grid, .milestones").forEach(el=>
  el.insertAdjacentHTML("beforebegin",`<div class="lotus" aria-hidden="true"><svg viewBox="-40 -30 80 36" fill="currentColor">
    <path d="M0 2C-9 -8 -8 -20 0 -28C8 -20 9 -8 0 2Z"/><path d="M-2 3C-18 0 -22 -10 -22 -19C-10 -17 -3 -9 -2 3ZM2 3C18 0 22 -10 22 -19C10 -17 3 -9 2 3Z" opacity=".7"/>
    <path d="M-4 5C-20 10 -31 4 -36 -6C-22 -8 -11 -4 -4 5ZM4 5C20 10 31 4 36 -6C22 -8 11 -4 4 5Z" opacity=".45"/></svg></div>`));

/* ===== Hiệu ứng nổi bật ===== */
(function(){
  const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let on=!still;
  const layer=document.createElement("div"); layer.className="fx-layer"; layer.setAttribute("aria-hidden","true");
  document.body.appendChild(layer);
  const rnd=(a,b)=>a+Math.random()*(b-a);
  function petals(){
    layer.innerHTML="";
    if(!on) return;
    for(let i=0;i<22;i++){
      const s=document.createElement("span"); s.className=i%3?"petal":"petal star"; if(!(i%3)) s.textContent="✦";
      s.style.cssText=`left:${rnd(0,100)}%;animation-duration:${rnd(8,16)}s;animation-delay:-${rnd(0,16)}s;scale:${rnd(.6,1.4)}`;
      layer.appendChild(s);
    }
  }
  function burst(x,y,n){
    if(!on) return;
    const colors=["#d4a017","#c0392b","#ff7a59","#2f8f5b","#f4c542"];
    for(let i=0;i<n;i++){
      const d=document.createElement("i"); d.className="spark";
      d.style.cssText=`left:${x}px;top:${y}px;background:${colors[i%colors.length]}`;
      document.body.appendChild(d);
      const a=i/n*6.283, r=rnd(50,n*3.5);
      d.animate([{transform:"translate(0,0) scale(1.3)",opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r+60}px) scale(0)`,opacity:0}],
        {duration:rnd(700,1200),easing:"cubic-bezier(.1,.8,.3,1)"}).onfinish=()=>d.remove();
    }
  }
  document.addEventListener("click",e=>{
    const b=e.target.closest("button, .btn"); if(!b) return;
    const x=e.clientX, y=e.clientY;
    setTimeout(()=>{
      if(b.classList.contains("gm-ok") && !b.classList.contains("gm-no")){ burst(x,y,40); burst(innerWidth*.25,innerHeight*.35,36); burst(innerWidth*.75,innerHeight*.3,36); }
      else burst(x,y,10);
    },0);
  },true);
  const cards=".lesson-card, .person, .ms-card, .era-card, .role-card";
  const seen=new IntersectionObserver(list=>list.forEach((x,i)=>{
    if(!x.isIntersecting) return;
    seen.unobserve(x.target);
    if(on) x.target.animate([{opacity:0,translate:"0 50px",scale:".9"},{opacity:1,translate:"0 0",scale:"1"}],{duration:650,delay:(i%4)*110,easing:"cubic-bezier(.2,1.4,.4,1)",fill:"backwards"});
  }),{threshold:.15});
  document.querySelectorAll(cards).forEach(c=>{
    seen.observe(c);
    c.addEventListener("pointermove",e=>{
      if(!on||e.pointerType!=="mouse") return;
      const r=c.getBoundingClientRect(), px=(e.clientX-r.left)/r.width-.5, py=(e.clientY-r.top)/r.height-.5;
      c.style.transform=`perspective(700px) rotateX(${-py*12}deg) rotateY(${px*12}deg) translateY(-6px)`;
    });
    c.addEventListener("pointerleave",()=>c.style.transform="");
  });
  const t=document.createElement("button"); t.type="button"; t.className="btn btn-light small fx-toggle";
  const label=()=>{ t.textContent=on?"✨ Tắt hiệu ứng":"✨ Bật hiệu ứng"; document.body.classList.toggle("fx-on",on); };
  t.onclick=()=>{ on=!on; label(); petals(); };
  document.body.appendChild(t); label(); petals();
})();

