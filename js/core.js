
"use strict";

/* ===================== Tiện ích ===================== */
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => Array.from(el.querySelectorAll(s));
const esc = s => String(s==null?"":s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(msg){
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._h);
  toast._h = setTimeout(()=>t.classList.remove("show"), 2400);
}
function fmtISO(iso){
  if(!iso) return "";
  const p = iso.split("-");
  return p.length===3 ? `${p[2]}/${p[1]}/${p[0]}` : iso;
}
function nowStr(){
  const d = new Date();
  const p = n => String(n).padStart(2,"0");
  return `${p(d.getDate())}/${p(d.getMonth()+1)} · ${p(d.getHours())}:${p(d.getMinutes())}`;
}
function norm(s){
  return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase();
}

/* ===================== Dữ liệu bài học ===================== */
const LESSONS = {
  "dien-bien-phu": {
    slug:"dien-bien-phu",
    tag:"Cận – hiện đại", year:"1954", minutes:"~6 phút đọc",
    title:"Chiến dịch Điện Biên Phủ",
    sub:"56 ngày đêm “lừng lẫy năm châu, chấn động địa cầu” — trận đánh kết liễu chiến lược quân sự của thực dân Pháp ở Đông Dương.",
    context:"Cuối năm 1953, thực dân Pháp rơi vào thế bị động trên toàn Đông Dương. Tướng <strong>Henri Navarre</strong> vội vã đưa ra kế hoạch mới: tập trung lực lượng chiếm lại vùng <strong>Điện Biên Phủ</strong> — “tử huyệt” giáp biên giới Việt – Lào, biến nơi đây thành <strong>“pháo đài bay”</strong> để câu kéo và tiêu diệt bộ đội chủ lực của ta. Kế hoạch Navarre được coi là lá bài quyết định của Pháp trên bàn đàm phán sắp tới ở Genève.",
    milestones:[
      {d:"11/1953", t:"Kế hoạch Navarre: Pháp chiếm Điện Biên Phủ, dựng “pháo đài bay”."},
      {d:"13/3/1954", t:"Ta mở chiến dịch; liên tiếp đánh đổ Him Lam, Độc Lập, Bản Kéo."},
      {d:"6–7/5/1954", t:"Tổng công kích đồi A1; 7/5 cờ chiến thắng tung bay."},
      {d:"8/5/1954", t:"Tướng Đờ-cát-tri cùng toàn bộ tập đoàn cứ điểm đầu hàng."},
      {d:"21/7/1954", t:"Hiệp định Genève ký kết — miền Bắc được giải phóng."}
    ],
    steps:[
      {h:"① Quyết định “đánh chắc, thắng chắc”", p:"Sau nhiều phương án tranh luận, Bộ Chính trị và Đại tướng <mark>Võ Nguyên Giáp</mark> chọn phương án “đánh chắc, thắng chắc”: tập trung binh lực, công kiên từng cứ điểm. Gần <mark>33 vạn</mark> dân công mở đường, thồ pháo qua rừng núi hiểm trở."},
      {h:"② Vây ép — phá vỏ bọc ngoài", p:"Từ 13/3, ta đồng loạt tấn công. Đến ngày 17/3, ba cứ điểm ngoài rìa <mark>Him Lam, Độc Lập, Bản Kéo</mark> bị xóa sổ; “pháo đài bay” bị bóp nghẹt từ ngoài vào trong, máy bay Pháp mất đường tiếp viện an toàn."},
      {h:"③ Tổng công kích — kết thúc chiến dịch", p:"Rạng sáng <mark>6/5</mark>, ta nổ hầm thuốc nổ dưới đồi A1; đến ngày <mark>7/5</mark>, cờ Quyết chiến – Quyết thắng tung bay trên đỉnh đồi. Sáng <mark>8/5/1954</mark>, Đờ-cát-tri ra lệnh đầu hàng, kết thúc <mark>56 ngày đêm</mark> chiến đấu."}
    ],
    compare:{
      head:["","Việt Nam","Pháp"],
      rows:[
        ["Chỉ huy","Đại tướng Võ Nguyên Giáp","Tướng Đờ-cát-tri (dưới quyền Navarre)"],
        ["Quân số tham chiến","Gần 49.500 quân","Khoảng 16.200 quân"],
        ["Thế trận","Chủ động tổng công kích, dồn lực từng điểm","Co cụm phòng thủ trong tập đoàn cứ điểm"],
        ["Yếu tố bất ngờ","Pháo kéo bằng tay lên rừng — “pháo binh không có đường xe”","“Pháo đài bay” dựa vào không quân tiếp viện, bị bẻ gãy"],
        ["Kết cục","Toàn thắng; giữ vững thế chủ động trước Genève","Tập đoàn cứ điểm bị tiêu diệt, tướng chỉ huy bị bắt sống"]
      ]
    },
    remember:[
      "Điện Biên Phủ kéo dài <strong>56 ngày đêm</strong> (13/3 – 7/5/1954).",
      "Ngày chiến thắng chính thức: <strong>7/5/1954</strong>.",
      "Kế hoạch của Pháp: <strong>Navarre</strong> — “pháo đài bay”.",
      "Câu nói của Bác Hồ: <strong>“Lừng lẫy năm châu, chấn động địa cầu”</strong>.",
      "Hệ quả trực tiếp: Pháp buộc ký <strong>Hiệp định Genève (21/7/1954)</strong>."
    ],
    confuse:[
      "Cờ tung bay trên đồi A1 là <strong>7/5</strong>; Đờ-cát-tri đầu hàng là <strong>sáng 8/5</strong> — đề thi hay hỏi lắt léo chỗ này.",
      "Người chỉ huy chiến dịch là <strong>Võ Nguyên Giáp</strong>, không phải Hồ Chí Minh.",
      "Điện Biên Phủ là cuộc kháng chiến chống <strong>Pháp</strong> (1954), không phải chống Mỹ."
    ],
    quiz:[
      {q:"Chiến dịch Điện Biên Phủ kéo dài bao lâu?", a:"<b>56 ngày đêm</b> — từ 13/3/1954 (mở màn đánh Him Lam) đến 7/5/1954 (cờ tung bay trên đồi A1)."},
      {q:"Phương án tác chiến được chọn là gì, do ai quyết định?", a:"Phương án <b>“đánh chắc, thắng chắc”</b> — công kiên từng cứ điểm, do Bộ Chính trị và Đại tướng Võ Nguyên Giáp quyết định thay cho “đánh nhanh, thắng nhanh”."},
      {q:"Vì sao nói chiến thắng Điện Biên Phủ “góp phần kết thúc chiến tranh”?", a:"Vì nó buộc Pháp <b>ký Hiệp định Genève (21/7/1954)</b>, công nhận độc lập của Việt Nam, Lào, Campuchia và rút quân khỏi Đông Dương."}
    ]
  },
  "bach-dang": {
    slug:"bach-dang",
    tag:"Ngô – Đinh – Tiền Lê", year:"938", minutes:"~5 phút đọc",
    title:"Chiến thắng Bạch Đằng",
    sub:"Ngô Quyền và bãi cọc trên sông — trận thủy chiến chấm dứt hơn một nghìn năm Bắc thuộc, mở ra nền độc lập lâu dài.",
    context:"Năm 937, Dương Đình Nghệ bị Kiều Công Tiễn sát hại. Kiều Công Tiễn cầu cứu nhà Nam Hán; vua Nam Hán Lưu Nghiễm sai con là Lưu Hoằng Tháo đem quân sang xâm lược. Ngô Quyền — con rể Dương Đình Nghệ — kéo quân từ Ái Châu ra Bắc, trừng trị kẻ phản bội và chuẩn bị đối đầu với quân Hán trên sông Bạch Đằng.",
    milestones:[
      {d:"937", t:"Kiều Công Tiễn giết Dương Đình Nghệ, cầu cứu nhà Nam Hán."},
      {d:"Cuối 938", t:"Trận Bạch Đằng — Ngô Quyền đại phá quân Nam Hán."},
      {d:"939", t:"Ngô Quyền xưng vương, lập nhà Ngô, đóng đô Cổ Loa."}
    ],
    steps:[
      {h:"① Chọn thế trận trên sông", p:"Ngô Quyền cho đóng cọc gỗ bịt sắt xuống lòng sông Bạch Đằng ở cửa sông, tính đúng con nước thủy triều. Bãi cọc chìm dưới nước khi triều dâng, lộ ra khi triều rút — thành trận địa ẩn mình chờ giặc."},
      {h:"② Nhử địch vào bẫy", p:"Quân ta dùng thuyền nhẹ ra khiêu chiến rồi giả thua, nhử đoàn chiến thuyền Nam Hán tiến sâu vào cửa sông lúc thủy triều đang lên. Thuyền giặc to nặng vượt qua bãi cọc mà không hề hay biết."},
      {h:"③ Phản công khi triều rút", p:"Khi triều xuống, Ngô Quyền hạ lệnh tổng phản công. Thuyền Hán lao vào cọc, vỡ tan; quân ta từ hai bờ đổ ra đánh. Lưu Hoằng Tháo tử trận, quân Nam Hán đại bại."}
    ],
    compare:{
      head:["Năm","Người chỉ huy","Kẻ thù","Kết quả"],
      rows:[
        ["938","Ngô Quyền","Quân Nam Hán (Lưu Hoằng Tháo)","Đại thắng, chấm dứt Bắc thuộc"],
        ["981","Lê Hoàn","Quân Tống (Hầu Nhân Bảo)","Giữ vững nền độc lập non trẻ"],
        ["1288","Trần Quốc Tuấn","Quân Nguyên (Ô Mã Nhi)","Tiêu diệt đoàn thuyền lương, kết thúc chiến tranh"]
      ]
    },
    remember:[
      "Năm <strong>938</strong> — Ngô Quyền đánh tan quân Nam Hán trên sông Bạch Đằng.",
      "Bãi cọc gỗ bịt sắt + thủy triều là “linh hồn” của trận đánh.",
      "Năm <strong>939</strong> — Ngô Quyền xưng vương, lập nhà Ngô, đóng đô Cổ Loa.",
      "Kết thúc hơn <strong>1.000 năm Bắc thuộc</strong>, mở kỷ nguyên độc lập.",
      "Được xem là <strong>trận thủy chiến lớn nhất</strong> trong lịch sử chống ngoại xâm."
    ],
    confuse:[
      "Năm <strong>938</strong> (Ngô Quyền – Nam Hán) khác năm <strong>1288</strong> (Trần Quốc Tuấn – Nguyên), dù cùng sông Bạch Đằng.",
      "Ngô Quyền mở đầu kỷ nguyên độc lập; <strong>Đinh Bộ Lĩnh (968)</strong> mới thống nhất đất nước.",
      "Xưng vương năm <strong>939</strong>, không phải năm chiến thắng 938."
    ],
    quiz:[
      {q:"Trận Bạch Đằng của Ngô Quyền diễn ra năm nào?", a:"Năm <b>938</b> — sau đó năm 939 Ngô Quyền xưng vương, lập nhà Ngô."},
      {q:"Ai là người chỉ huy trận Bạch Đằng năm 938?", a:"<b>Ngô Quyền</b> — con rể Dương Đình Nghệ, người mở đầu kỷ nguyên độc lập."},
      {q:"Vì sao trận Bạch Đằng 938 giành thắng lợi?", a:"Nhờ <b>bãi cọc bịt sắt</b> kết hợp <b>lợi dụng thủy triều</b> và cách nhử địch vào trận địa, khiến thuyền Nam Hán bị mắc cạn và bị tiêu diệt."}
    ]
  },
  "hai-ba-trung": {
    slug:"hai-ba-trung",
    tag:"Hồng Bàng & Bắc thuộc", year:"40 – 43", minutes:"~5 phút đọc",
    title:"Khởi nghĩa Hai Bà Trưng",
    sub:"Tiếng trống Mê Linh vang dậy, hai chị em hạ 65 thành — mở đầu truyền thống đấu tranh của phụ nữ Việt Nam.",
    context:"Đầu thế kỷ I, nhà Đông Hán cai trị Giao Chỉ bằng chính sách hà khắc. Thái thú Tô Định tàn bạo, giết Thi Sách — chồng bà Trưng Trắc. Hai chị em Trưng Trắc, Trưng Nhị phất cờ khởi nghĩa ở Hát Môn (nay thuộc Hà Nội), mở đầu phong trào đấu tranh giành độc lập.",
    milestones:[
      {d:"3/40", t:"Khởi nghĩa bùng nổ ở Hát Môn."},
      {d:"40", t:"Hai Bà hạ 65 thành; Trưng Trắc xưng vương, đóng đô Mê Linh."},
      {d:"42", t:"Mã Viện đem quân sang đàn áp."},
      {d:"43", t:"Hai Bà hy sinh ở Cấm Khê; cuộc khởi nghĩa thất bại."}
    ],
    steps:[
      {h:"① Dựng cờ khởi nghĩa", p:"Mùa xuân năm 40, hai chị em dựng cờ ở Hát Môn. Nghĩa quân nhanh chóng được nhân dân khắp Giao Chỉ, Cửu Chân, Nhật Nam hưởng ứng."},
      {h:"② Hạ 65 thành, xưng vương", p:"Chỉ trong thời gian ngắn, 65 thành trì bị hạ. Trưng Trắc lên ngôi vua, xưng Trưng Nữ Vương, đóng đô ở Mê Linh — chính quyền độc lập đầu tiên do phụ nữ lãnh đạo."},
      {h:"③ Kháng cự và hy sinh", p:"Năm 42, Mã Viện chỉ huy quân Hán sang đàn áp. Nghĩa quân chiến đấu anh dũng nhưng lực lượng chênh lệch; năm 43, hai Bà hy sinh ở Cấm Khê."}
    ],
    compare:{
      head:["","Hai Bà Trưng","Nhà Đông Hán"],
      rows:[
        ["Lãnh đạo","Trưng Trắc – Trưng Nhị","Tô Định, sau là Mã Viện"],
        ["Thời gian","40 – 43","40 – 43"],
        ["Địa bàn","Hát Môn – Mê Linh, 65 thành trì","Giao Chỉ, Cửu Chân, Nhật Nam"],
        ["Kết cục","Khởi nghĩa thất bại, hai Bà hy sinh","Đàn áp được cuộc khởi nghĩa"],
        ["Ý nghĩa","Mở đầu truyền thống đấu tranh giành độc lập","Không dập tắt được tinh thần dân tộc"]
      ]
    },
    remember:[
      "Mùa xuân năm <strong>40</strong>, khởi nghĩa bùng nổ ở <strong>Hát Môn</strong>.",
      "Hạ <strong>65 thành</strong>; Trưng Trắc xưng vương, đóng đô <strong>Mê Linh</strong>.",
      "Năm <strong>42</strong> Mã Viện sang đàn áp; năm <strong>43</strong> hai Bà hy sinh ở Cấm Khê.",
      "“Giặc đến nhà, đàn bà cũng đánh” — tinh thần yêu nước bất khuất.",
      "Cuộc khởi nghĩa do <strong>phụ nữ lãnh đạo</strong> đầu tiên trong lịch sử dân tộc."
    ],
    confuse:[
      "<strong>Tô Định</strong> là Thái thú giết Thi Sách; <strong>Mã Viện</strong> là tướng sang đàn áp năm 42 — đừng lẫn hai người.",
      "Khởi nghĩa bắt đầu năm <strong>40</strong>, kết thúc năm <strong>43</strong> — không phải cùng một năm.",
      "Hai Bà hy sinh ở <strong>Cấm Khê</strong>, không phải ở Hát Môn."
    ],
    quiz:[
      {q:"Khởi nghĩa Hai Bà Trưng bùng nổ năm nào, ở đâu?", a:"Mùa xuân năm <b>40</b>, tại <b>Hát Môn</b> (nay thuộc Hà Nội)."},
      {q:"Hai Bà đã làm được gì sau khi khởi nghĩa thắng lợi bước đầu?", a:"Hạ <b>65 thành trì</b>; Trưng Trắc xưng vương (Trưng Nữ Vương), đóng đô ở <b>Mê Linh</b>."},
      {q:"Cuộc khởi nghĩa kết thúc thế nào?", a:"Năm 42 Mã Viện sang đàn áp; năm <b>43</b> hai Bà hy sinh ở <b>Cấm Khê</b>, khởi nghĩa thất bại nhưng để lại ý nghĩa tinh thần to lớn."}
    ]
  }
};

/* ===================== Giáo án giáo viên ===================== */
const PLANS = {
  "dien-bien-phu": {
    title:"Chiến dịch Điện Biên Phủ",
    grade:"Lịch sử 11 · Tiết 47", duration:"45 phút",
    objectives:[
      "Trình bày được bối cảnh, âm mưu của Pháp và chủ trương của ta trước chiến dịch.",
      "Nêu được diễn biến ba đợt tiến công và kết quả của Chiến dịch Điện Biên Phủ.",
      "Phân tích được nguyên nhân thắng lợi, ý nghĩa lịch sử; rèn năng lực đọc lược đồ và tư liệu."
    ],
    prep:[
      "SGK Lịch sử 11, lược đồ Chiến dịch Điện Biên Phủ phóng to.",
      "Ảnh tư liệu: hầm chỉ huy Đờ-cát-tri, cờ Quyết chiến – Quyết thắng.",
      "Phiếu học tập số 1 (bối cảnh) và số 2 (ba đợt tiến công).",
      "Máy chiếu, bài trình chiếu 5 slide tóm tắt."
    ],
    flow:[
      {time:"5 phút", name:"Khởi động", desc:"Chiếu ảnh tướng Đờ-cát-tri bị bắt, hỏi: “Bức ảnh gợi nhớ sự kiện nào?” — dẫn vào bài."},
      {time:"12 phút", name:"Hoạt động 1: Bối cảnh", desc:"Học sinh cặp đôi đọc SGK, hoàn thành phiếu học tập: vì sao Pháp chọn Điện Biên Phủ? Chủ trương “đánh chắc, thắng chắc” của ta."},
      {time:"15 phút", name:"Hoạt động 2: Diễn biến", desc:"Chia 3 nhóm, mỗi nhóm thuyết trình một đợt tiến công trên lược đồ; giáo viên chốt mốc 13/3, 30/3, 7/5."},
      {time:"8 phút", name:"Hoạt động 3: Ý nghĩa", desc:"Thảo luận: nguyên nhân thắng lợi (đường lối, hậu phương, đoàn kết quốc tế) và ý nghĩa lịch sử."},
      {time:"3 phút", name:"Luyện tập", desc:"Học sinh làm nhanh 3 câu hỏi trắc nghiệm trên bài học số 1 của trang."},
      {time:"2 phút", name:"Vận dụng", desc:"Viết 3 câu cảm nhận về “56 ngày đêm”; dặn dò chuẩn bị bài Bạch Đằng 938."}
    ],
    questions:[
      "Vì sao Pháp chọn Điện Biên Phủ để xây dựng tập đoàn cứ điểm?",
      "Phương án “đánh chắc, thắng chắc” khác “đánh nhanh, thắng nhanh” ở điểm nào?",
      "Vì sao chiến thắng Điện Biên Phủ được ví là “lừng lẫy năm châu, chấn động địa cầu”?"
    ],
    homework:"Học bài, hoàn thiện phiếu học tập; chuẩn bị bài “Chiến thắng Bạch Đằng 938”."
  },
  "bach-dang": {
    title:"Chiến thắng Bạch Đằng 938",
    grade:"Lịch sử 10 · Tiết 21", duration:"45 phút",
    objectives:[
      "Trình bày được bối cảnh, diễn biến trận Bạch Đằng năm 938.",
      "Phân tích nghệ thuật quân sự: bãi cọc, thủy triều, nhử địch.",
      "So sánh ba trận Bạch Đằng (938, 981, 1288) và rút ra bài học."
    ],
    prep:[
      "SGK Lịch sử 10; lược đồ sông Bạch Đằng.",
      "Sơ đồ bãi cọc (hình mô phỏng) và video ngắn 2 phút.",
      "Bảng so sánh ba trận Bạch Đằng in sẵn cho nhóm.",
      "Máy chiếu."
    ],
    flow:[
      {time:"5 phút", name:"Khởi động", desc:"Cho xem ảnh bãi cọc Bạch Đằng, hỏi: “Vì sao cọc gỗ lại trở thành vũ khí?”"},
      {time:"10 phút", name:"Hoạt động 1: Bối cảnh", desc:"Học sinh đọc SGK, xác định âm mưu Nam Hán và quyết định của Ngô Quyền."},
      {time:"18 phút", name:"Hoạt động 2: Diễn biến", desc:"Nhóm 4 học sinh dựng lại trận đánh theo 3 bước: chọn thế trận – nhử địch – phản công; đại diện trình bày trên lược đồ."},
      {time:"7 phút", name:"Hoạt động 3: So sánh", desc:"Hoàn thành bảng ba trận Bạch Đằng, rút ra nét chung của nghệ thuật quân sự Việt Nam."},
      {time:"3 phút", name:"Luyện tập", desc:"Trả lời 3 câu hỏi cuối bài học Bạch Đằng trên trang."},
      {time:"2 phút", name:"Vận dụng", desc:"Viết đoạn 4–5 câu: “Nếu em là Ngô Quyền, em sẽ chọn điểm nào để đóng cọc? Vì sao?”"}
    ],
    questions:[
      "Vì sao Ngô Quyền chọn cửa sông Bạch Đằng làm trận địa?",
      "Bãi cọc và thủy triều được phối hợp như thế nào trong trận đánh?",
      "Từ ba trận Bạch Đằng, hãy rút ra một bài học về bảo vệ Tổ quốc."
    ],
    homework:"Học bài; vẽ sơ đồ tư duy trận Bạch Đằng; chuẩn bị bài Hai Bà Trưng."
  },
  "hai-ba-trung": {
    title:"Khởi nghĩa Hai Bà Trưng (40 – 43)",
    grade:"Lịch sử 10 · Tiết 18", duration:"45 phút",
    objectives:[
      "Trình bày nguyên nhân, diễn biến chính của khởi nghĩa Hai Bà Trưng.",
      "Đánh giá được ý nghĩa và bài học của cuộc khởi nghĩa.",
      "Rèn kỹ năng kể chuyện lịch sử và làm việc nhóm."
    ],
    prep:[
      "SGK Lịch sử 10; bản đồ Giao Chỉ thế kỷ I.",
      "Tranh tái hiện Hai Bà Trưng cưỡi voi (nếu có).",
      "Phiếu kể chuyện: “Hát Môn mùa xuân năm 40”.",
      "Máy chiếu."
    ],
    flow:[
      {time:"6 phút", name:"Khởi động", desc:"Nghe trích đoạn “Tiếng trống Mê Linh”, hỏi học sinh cảm nhận và đoán sự kiện."},
      {time:"10 phút", name:"Hoạt động 1: Nguyên nhân", desc:"Học sinh đọc SGK, tóm tắt chính sách cai trị của nhà Đông Hán và nguyên nhân khởi nghĩa."},
      {time:"15 phút", name:"Hoạt động 2: Diễn biến", desc:"Nhóm kể chuyện theo 3 chặng: dựng cờ – hạ 65 thành – kháng cự Mã Viện; chỉ bản đồ."},
      {time:"8 phút", name:"Hoạt động 3: Ý nghĩa", desc:"Thảo luận: vì sao khởi nghĩa thất bại vẫn có ý nghĩa? Liên hệ vai trò phụ nữ Việt Nam hôm nay."},
      {time:"4 phút", name:"Luyện tập", desc:"Làm 3 câu hỏi cuối bài học Hai Bà Trưng trên trang."},
      {time:"2 phút", name:"Vận dụng", desc:"Sưu tầm một câu ca dao, tục ngữ về lòng yêu nước; dặn dò bài tiếp theo."}
    ],
    questions:[
      "Nguyên nhân nào dẫn đến khởi nghĩa Hai Bà Trưng năm 40?",
      "Vì sao cuộc khởi nghĩa thu hút được đông đảo nhân dân hưởng ứng?",
      "Khởi nghĩa thất bại nhưng để lại ý nghĩa gì cho lịch sử dân tộc?"
    ],
    homework:"Học bài; viết đoạn cảm nhận về Hai Bà Trưng; chuẩn bị bài Ngô Quyền và chiến thắng Bạch Đằng."
  }
};

/* ===================== Tài khoản & trạng thái ===================== */
const ROLE_INFO = {
  hs: {label:"Học sinh", hash:"#hoc-sinh"},
  gv: {label:"Giáo viên", hash:"#giao-vien"},
  qt: {label:"Quản trị viên", hash:"#quan-tri"}
};
const ACCOUNTS = {
  hs: {id:"u_hs", name:"Minh Anh", email:"minhanh@svhh.edu", role:"hs"},
  gv: {id:"u_gv", name:"Cô Ngọc Anh", email:"ngocanh@svhh.edu", role:"gv"},
  qt: {id:"u_qt", name:"Hoàng Long", email:"admin@svhh.edu", role:"qt"}
};
const STATE_KEY = "svhh_state_v2";
const SESSION_KEY = "svhh_session_v1";

function defaultState(){
  return {
    users:[
      {id:"u_hs", name:"Minh Anh", email:"minhanh@svhh.edu", role:"hs", cls:"11A1", active:true},
      {id:"u_hy", name:"Hải Yến", email:"haiyen@svhh.edu", role:"hs", cls:"11A2", active:true},
      {id:"u_bt", name:"Bảo Trâm", email:"baotram@svhh.edu", role:"hs", cls:"11A1", active:true},
      {id:"u_hn", name:"Trần Gia Hân", email:"giahan@svhh.edu", role:"hs", cls:"11A1", active:true},
      {id:"u_qk", name:"Phạm Quốc Khánh", email:"quockhanh@svhh.edu", role:"hs", cls:"11A1", active:true},
      {id:"u_lh", name:"Lê Thu Hà", email:"thuha@svhh.edu", role:"hs", cls:"11C1", active:true},
      {id:"u_dd", name:"Nguyễn Đức Duy", email:"ducduy@svhh.edu", role:"hs", cls:"11A2", active:false},
      {id:"u_gv", name:"Cô Ngọc Anh", email:"ngocanh@svhh.edu", role:"gv", active:true},
      {id:"u_gv2", name:"Thầy Quốc Bảo", email:"quocbao@svhh.edu", role:"gv", active:true},
      {id:"u_qt", name:"Hoàng Long", email:"admin@svhh.edu", role:"qt", active:true}
    ],
    done:{
      u_hs:["dien-bien-phu"],
      u_hy:["bach-dang"],
      u_bt:["hai-ba-trung"],
      u_hn:["dien-bien-phu","bach-dang"],
      u_qk:["dien-bien-phu","bach-dang","hai-ba-trung"],
      u_dd:["dien-bien-phu"],
      u_lh:[]
    },
    assignments:[
      {id:"a1", lesson:"dien-bien-phu", title:"Tìm hiểu Chiến dịch Điện Biên Phủ", cls:"11A1", deadline:"2026-12-05", note:"Nộp bản tóm tắt ba đợt tiến công (150–200 chữ)."},
      {id:"a2", lesson:"bach-dang", title:"Phân tích nghệ thuật trận Bạch Đằng 938", cls:"11A1", deadline:"2026-12-08", note:"Nêu rõ vai trò của bãi cọc và thủy triều."}
    ],
    submissions:[
      {id:"s1", uid:"u_hs", name:"Minh Anh", lesson:"dien-bien-phu", at:"2026-11-28", answer:"Ba đợt tiến công: đợt 1 — Him Lam, Độc Lập, Bản Kéo; đợt 2 — đồi A1, C1 và khu trung tâm; đợt 3 — tổng công kích ngày 7/5/1954.", score:null, feedback:""},
      {id:"s2", uid:"u_hy", name:"Hải Yến", lesson:"bach-dang", at:"2026-11-29", answer:"Bãi cọc gỗ bịt sắt kết hợp thủy triều khiến thuyền Nam Hán mắc cạn, bị quân ta đánh tan từ hai bờ.", score:null, feedback:""},
      {id:"s3", uid:"u_bt", name:"Bảo Trâm", lesson:"hai-ba-trung", at:"2026-11-30", answer:"Hai Bà dựng cờ ở Hát Môn, hạ 65 thành, xưng vương năm 40; kháng cự Mã Viện và hy sinh năm 43.", score:8.5, feedback:"Đủ ý, diễn đạt gọn; cần nêu rõ hơn ý nghĩa lịch sử."},
      {id:"s4", uid:"u_hn", name:"Trần Gia Hân", lesson:"dien-bien-phu", at:"2026-11-27", answer:"Tóm tắt ba đợt: phá vòng ngoài Him Lam – Độc Lập; siết chặt Đồi A1 – C1; tổng công kích, bắt sống Đờ-cát-tri ngày 7/5/1954.", score:8, feedback:"Lập luận chắc, chú ý mốc 7/5 và 56 ngày đêm."},
      {id:"s5", uid:"u_qk", name:"Phạm Quốc Khánh", lesson:"dien-bien-phu", at:"2026-11-26", answer:"Phân tích thế trận: ta chủ động vây lấn, kéo pháo bằng tay, đánh chắc thắng chắc; Pháp co cụm và mất tiếp viện sau khi sân bay Mường Thanh bị khống chế.", score:9.5, feedback:"Bài làm xuất sắc, đủ ý và có liên hệ thực tế."},
      {id:"s6", uid:"u_bt", name:"Bảo Trâm", lesson:"bach-dang", at:"2026-12-01", answer:"Bãi cọc ngầm đóng bịt sắt ở cửa sông kết hợp con nước triều: thuyền lớn của Nam Hán bị giữ lại và bị đánh chìm.", score:null, feedback:""},
      {id:"s7", uid:"u_hn", name:"Trần Gia Hân", lesson:"bach-dang", at:"2026-12-02", answer:"Ba bước: đóng cọc, nhử địch vượt qua bãi cọc khi triều dâng, phản công lúc triều rút — Ngô Quyền chủ động chọn địa thế hiểm.", score:null, feedback:""},
      {id:"s8", uid:"u_lh", name:"Lê Thu Hà", lesson:"hai-ba-trung", at:"2026-12-01", answer:"Khởi nghĩa năm 40 ở Hát Môn, hạ 65 thành, Trưng Trắc xưng vương ở Mê Linh; năm 43 hai Bà hy sinh.", score:7, feedback:"Nêu được diễn biến; cần bổ sung ý nghĩa lịch sử."}
    ],
    pending:[
      {id:"p1", title:"Sơ đồ tư duy: Ba đợt tiến công Điện Biên Phủ", type:"Bài tập", author:"Minh Anh", role:"Học sinh", at:"29/11 · 20:15", status:"pending"},
      {id:"p2", title:"Cảm nhận: Bạch Đằng — tiếng sóng ngàn năm", type:"Bài viết", author:"Hải Yến", role:"Học sinh", at:"30/11 · 21:04", status:"pending"},
      {id:"p3", title:"Giáo án: Khởi nghĩa Hai Bà Trưng (tiết 2)", type:"Giáo án", author:"Thầy Quốc Bảo", role:"Giáo viên", at:"01/12 · 07:48", status:"pending"},
      {id:"p4", title:"Sơ đồ tư duy: Bạch Đằng 938", type:"Bài tập", author:"Trần Gia Hân", role:"Học sinh", at:"02/12 · 19:40", status:"pending"}
    ],
    logs:[
      {at:"02/12 · 21:10", text:"Trần Gia Hân gửi nội dung “Sơ đồ tư duy: Bạch Đằng 938”."},
      {at:"02/12 · 19:40", text:"Trần Gia Hân nộp bài tập Bạch Đằng."},
      {at:"02/12 · 09:05", text:"Hệ thống ghi nhận 3 bài nộp mới của lớp 11A1."},
      {at:"01/12 · 09:15", text:"Hệ thống sao lưu dữ liệu học tập hằng ngày."},
      {at:"01/12 · 08:02", text:"Hoàng Long mở khoá tài khoản Bảo Trâm."},
      {at:"01/12 · 07:48", text:"Thầy Quốc Bảo gửi duyệt “Giáo án: Khởi nghĩa Hai Bà Trưng (tiết 2)”."},
      {at:"30/11 · 21:04", text:"Hải Yến gửi nội dung “Cảm nhận: Bạch Đằng — tiếng sóng ngàn năm”."}
    ]
  };
}

let state = loadState();
function loadState(){
  try{
    const raw = localStorage.getItem(STATE_KEY);
    if(raw) return JSON.parse(raw);
  }catch(e){}
  const d = defaultState();
  try{ localStorage.setItem(STATE_KEY, JSON.stringify(d)); }catch(e){}
  return d;
}
function save(){ try{ localStorage.setItem(STATE_KEY, JSON.stringify(state)); }catch(e){} }
function addLog(text){
  state.logs.unshift({ at: nowStr(), text });
  state.logs = state.logs.slice(0, 40);
  save();
}

function getSession(){
  try{ const raw = localStorage.getItem(SESSION_KEY); if(raw) return JSON.parse(raw); }catch(e){}
  return memSession;
}
let memSession=null;
function setSession(acc){ memSession={id:acc.id, name:acc.name, role:acc.role}; try{ localStorage.setItem(SESSION_KEY, JSON.stringify(memSession)); }catch(e){} }
function clearSession(){ memSession=null; try{ localStorage.removeItem(SESSION_KEY); }catch(e){} }

/* ===================== Header ===================== */
function renderHeader(){
  const area = $("#authArea");
  const se = getSession();
  if(!se){
    area.innerHTML = `
      <a class="role-chip" href="#khach" style="text-decoration:none">Khách</a>
      <button class="btn btn-ghost small" data-action="open-signup">Đăng ký</button>
      <button class="btn btn-primary small" data-action="open-login">Đăng nhập</button>`;
    return;
  }
  const info = ROLE_INFO[se.role] || {label:"Người dùng"};
  area.innerHTML = `
    <span class="role-chip">${info.label}</span>
    <span class="user-name">${esc(se.name)}</span>
    <button class="btn btn-ghost small" data-action="go-workspace">Vào không gian</button>
    <button class="btn btn-primary small" data-action="logout">Đăng xuất</button>`;
}

/* ===================== Modal & đăng nhập ===================== */
function openModal(html, mount){
  const host = $("#modalHost");
  host.innerHTML = `<div class="modal"><div class="modal-card">${html}</div></div>`;
  const modal = host.firstElementChild;
  modal.addEventListener("click", e => {
    if(e.target === modal) closeModal();
  });
  $$("[data-close]", modal).forEach(b => b.addEventListener("click", closeModal));
  if(mount) mount(modal);
}
function closeModal(){ $("#modalHost").innerHTML = ""; }

let loginRole = "hs", loginUserId = ACCOUNTS.hs.id;
function initials(name){
  const w = name.trim().split(/\s+/);
  return ((w[0][0] || "") + (w.length > 1 ? w[w.length-1][0] : "")).toUpperCase();
}
function openLogin(preselect, mode){
  loginRole = preselect || "hs";
  const pickFor = role => {
    const list = state.users.filter(u => u.role === role);
    const pref = ACCOUNTS[role] ? ACCOUNTS[role].id : null;
    if(pref && list.some(u => u.id === pref)) return pref;
    return list.length ? list[0].id : null;
  };
  loginUserId = pickFor(loginRole);
  const tabsHTML = ["hs","gv","qt"].map(r => {
    const count = state.users.filter(u => u.role === r).length;
    return `<button type="button" class="login-tab ${r===loginRole?"sel":""}" data-login-role="${r}">${ROLE_INFO[r].label}<small>${count} tài khoản</small></button>`;
  }).join("");
  openModal(`
    <h3>Đăng nhập Sử Việt Hào Hùng</h3>
    <p class="csub">Chọn vai trò rồi chọn tài khoản. Mỗi học sinh có không gian và tiến độ riêng.</p>
    <form id="loginForm">
      <div class="login-tabs">${tabsHTML}</div>
      <div class="account-list" id="loginOpts"></div>
      <div class="field" style="margin-top:6px">
        <label for="loginPass">Mật khẩu</label>
        <input id="loginPass" type="password" value="123456" autocomplete="off">
      </div>
      <p id="pwHint" style="margin:4px 0 0;font-size:.85rem"></p>
      <p style="text-align:right;margin:4px 0 0"><button type="button" class="linklike" data-action="open-forgot">Quên mật khẩu?</button></p>
      <p class="err-msg" id="loginErr"></p>
      <div class="modal-actions">
        <button type="button" class="btn btn-light small" data-close>Huỷ</button>
        <button type="submit" class="btn btn-primary">Đăng nhập</button>
      </div>
      <p class="login-note">Tài khoản demo dùng mật khẩu chung <b>123456</b>. Chưa có tài khoản? <button type="button" class="linklike" data-action="open-signup">Đăng ký ngay</button>. Dữ liệu học tập lưu cục bộ trong trình duyệt.</p>
    </form>`, modal => {
    const opts = modal.querySelector("#loginOpts");
    const err = modal.querySelector("#loginErr");
    function renderOpts(){
      const list = state.users.filter(u => u.role === loginRole);
      if(!list.some(u => u.id === loginUserId)) loginUserId = pickFor(loginRole);
      opts.innerHTML = list.map(u => `
        <button type="button" class="account-opt ${u.id===loginUserId?"sel":""}" data-pick="${u.id}">
          <span class="av">${initials(u.name)}</span>
          <span class="who">
            <b>${esc(u.name)}</b>
            <span>${esc(u.email)}${u.cls ? " · Lớp " + esc(u.cls) : ""}</span>
          </span>
          ${u.active===false ? '<span class="badge red">Đã khoá</span>' : ""}
        </button>`).join("");
      $$("[data-pick]", opts).forEach(b => b.addEventListener("click", () => {
        loginUserId = b.dataset.pick;
        err.textContent = "";
        $$(".account-opt", opts).forEach(x => x.classList.toggle("sel", x === b));
      }));
    }
    renderOpts();
    const fill=()=>{ const u=state.users.find(x=>x.id===loginUserId); modal.querySelector("#loginPass").value = u && u.pw && !isDemo(u) ? "" : "123456";
      modal.querySelector("#pwHint").textContent = u && isDemo(u) ? "Mật khẩu tài khoản mẫu: 123456" : "Nhập mật khẩu bạn đã đặt khi đăng ký."; };
    fill();
    modal.querySelector(".login-tabs").addEventListener("click", fill);
    opts.addEventListener("click", fill);
    $$("[data-login-role]", modal).forEach(b => b.addEventListener("click", () => {
      loginRole = b.dataset.loginRole;
      loginUserId = pickFor(loginRole);
      $$(".login-tab", modal).forEach(x => x.classList.toggle("sel", x === b));
      err.textContent = "";
      renderOpts();
    }));
    modal.querySelector("#loginForm").addEventListener("submit", e => {
      e.preventDefault();
      const pass = modal.querySelector("#loginPass").value;
      const u = state.users.find(x => x.id === loginUserId);
      if(!u){ err.textContent = "Không tìm thấy tài khoản."; return; }
      if(u.active === false){ err.textContent = "Tài khoản này đang bị khoá. Liên hệ quản trị viên."; return; }
      if(pass !== (u.pw || "123456") && !(isDemo(u) && pass === "123456")){ err.textContent = "Mật khẩu chưa đúng. Tài khoản demo dùng 123456; tài khoản tự đăng ký dùng mật khẩu bạn đã đặt."; return; }
      setSession(u);
      addLog(`${u.name} đăng nhập hệ thống.`);
      closeModal();
      renderHeader();
      const target = ROLE_INFO[u.role].hash;
      location.hash = target;
      route();
      toast(`Xin chào ${u.name}!`);
    });
  });
}

