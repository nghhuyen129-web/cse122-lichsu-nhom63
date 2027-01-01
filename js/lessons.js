/* ===== Bài học bổ sung ===== */
function addLesson(slug,tag,year,title,sub,context,miles,steps,side,rows,remember,confuse,quiz){
  LESSONS[slug]={slug,tag,year,title,sub,context,minutes:"~5 phút đọc",
    milestones:miles.map(x=>({d:x[0],t:x[1]})), steps:steps.map((x,i)=>({h:"①②③"[i]+" "+x[0],p:x[1]})),
    compare:{head:["Nội dung","Đại Việt / Việt Nam",side],rows}, remember,confuse, quiz:quiz.map(x=>({q:x[0],a:x[1]}))};
}
addLesson("nhu-nguyet","Nhà Lý","1075–1077","Kháng chiến chống Tống","Lý Thường Kiệt và phòng tuyến sông Như Nguyệt.",
"Nhà Tống gặp khó khăn trong nước, muốn đánh Đại Việt để giải toả và chuẩn bị lương thực, binh lính sát biên giới. Triều Lý quyết định ra tay trước.",
[["1075","Lý Thường Kiệt đem quân đánh sang đất Tống."],["1076","Hạ thành Ung Châu rồi rút về lập phòng tuyến."],["1077","Chiến thắng trên phòng tuyến Như Nguyệt."]],
[["Tiến công để tự vệ","Quân ta đánh vào Ung Châu, Khâm Châu, Liêm Châu, phá các căn cứ tập kết của địch."],["Dựng phòng tuyến","Chiến luỹ được đắp bên bờ nam sông Cầu (sông Như Nguyệt), chặn đường vào Thăng Long."],["Phản công và giảng hoà","Khi quân Tống mệt mỏi, thiếu lương, ta phản công rồi chủ động đề nghị giảng hoà để giữ yên lâu dài."]],
"Nhà Tống",[["Chỉ huy","Lý Thường Kiệt","Quách Quỳ, Triệu Tiết"],["Cách đánh","Chủ động, phòng thủ chắc","Tiến công đường dài"]],
["Năm <strong>1077</strong> thắng trên sông Như Nguyệt.","Lý Thường Kiệt chủ trương “tiến công trước để tự vệ”.","Kết thúc bằng giảng hoà."],["Đánh sang đất Tống là năm 1075, trận Như Nguyệt là năm 1077."],
[["Ai chỉ huy cuộc kháng chiến?","<b>Lý Thường Kiệt</b>."],["Phòng tuyến đặt trên sông nào?","Sông <b>Như Nguyệt</b> (sông Cầu)."]]);
addLesson("mong-nguyen","Nhà Trần","1258–1288","Ba lần chống Mông – Nguyên","Quân dân nhà Trần đánh bại đế quốc hùng mạnh bậc nhất đương thời.",
"Đế quốc Mông Cổ, sau là nhà Nguyên, chinh phục nhiều vùng ở châu Á và châu Âu, ba lần đưa quân sang Đại Việt.",
[["1258","Lần một: phản công ở Đông Bộ Đầu."],["1285","Lần hai: thắng ở Hàm Tử, Chương Dương."],["1288","Lần ba: đại thắng Bạch Đằng."]],
[["Toàn dân một lòng","Hội nghị Bình Than bàn kế đánh giặc, hội nghị Diên Hồng hỏi ý các bô lão. Trần Quốc Tuấn viết Hịch tướng sĩ."],["Vườn không nhà trống","Ta tạm rút khỏi Thăng Long, cất giấu lương thực, làm địch thiếu đói và suy yếu."],["Đánh đòn quyết định","Trần Khánh Dư đánh đoàn thuyền lương ở Vân Đồn; năm 1288 bãi cọc Bạch Đằng tiêu diệt thuỷ quân địch, bắt Ô Mã Nhi."]],
"Mông – Nguyên",[["Chỉ huy","Vua Trần, Trần Quốc Tuấn","Ngột Lương Hợp Thai, Thoát Hoan"],["Thế mạnh","Địa hình, lòng dân","Kỵ binh đông, thiện chiến"]],
["Ba lần: <strong>1258, 1285, 1287–1288</strong>.","Kế sách: vườn không nhà trống.","Đoàn kết vua tôi và toàn dân."],["Bạch Đằng 1288 khác Bạch Đằng 938."],
[["Lần ba kết thúc bằng trận nào?","<b>Bạch Đằng 1288</b>."],["Hội nghị nào hỏi ý các bô lão?","Hội nghị <b>Diên Hồng</b>."]]);
addLesson("lam-son","Lê sơ","1418–1427","Khởi nghĩa Lam Sơn","Mười năm gian khổ giành lại độc lập từ nhà Minh.",
"Từ năm 1407 nhà Minh đô hộ nước ta, bóc lột nặng nề. Lê Lợi, hào trưởng đất Lam Sơn (Thanh Hoá), tập hợp nghĩa sĩ, trong đó có Nguyễn Trãi.",
[["1418","Lê Lợi dựng cờ ở Lam Sơn."],["1424","Chuyển quân vào Nghệ An."],["1426","Thắng Tốt Động – Chúc Động."],["1427","Thắng Chi Lăng – Xương Giang."]],
[["Giai đoạn gian khổ","Nghĩa quân nhiều lần phải rút lên núi Chí Linh, thiếu lương. Lê Lai cải trang làm Lê Lợi, hy sinh để giải vây."],["Mở rộng địa bàn","Theo kế của Nguyễn Chích, nghĩa quân vào Nghệ An, rồi giải phóng vùng rộng từ Thanh Hoá vào Nam và tiến ra Bắc."],["Toàn thắng","Liễu Thăng tử trận ở Chi Lăng. Vương Thông xin hoà, dự hội thề Đông Quan và rút quân về nước."]],
"Nhà Minh",[["Chỉ huy","Lê Lợi, Nguyễn Trãi","Vương Thông, Liễu Thăng"],["Đường lối","Dựa vào dân, “đánh vào lòng người”","Đàn áp, đô hộ"]],
["Khởi nghĩa <strong>1418–1427</strong>.","Năm 1428 Lê Lợi lên ngôi.","Nguyễn Trãi viết <em>Bình Ngô đại cáo</em>."],["Lê Lai là người cứu chủ; Lê Lợi là lãnh tụ."],
[["Trận nào Liễu Thăng tử trận?","Trận <b>Chi Lăng</b> năm 1427."],["Ai viết Bình Ngô đại cáo?","<b>Nguyễn Trãi</b>."]]);
addLesson("quang-trung","Tây Sơn","1789","Quang Trung đại phá quân Thanh","Cuộc hành quân thần tốc và chiến thắng Tết Kỷ Dậu.",
"Cuối năm 1788, Lê Chiêu Thống cầu viện nhà Thanh. Tôn Sĩ Nghị đem quân chiếm Thăng Long.",
[["12/1788","Nguyễn Huệ lên ngôi, lấy hiệu Quang Trung, tiến quân ra Bắc."],["Tết 1789","Cho quân ăn Tết sớm rồi tiến công."],["Mùng 5 Tết","Thắng Ngọc Hồi – Đống Đa, vào Thăng Long."]],
[["Rút lui chiến lược","Quân Tây Sơn ở Bắc Hà lui về Tam Điệp – Biện Sơn để bảo toàn lực lượng."],["Hành quân thần tốc","Vừa đi vừa tuyển thêm quân ở Nghệ An, Thanh Hoá, chia nhiều đạo tiến ra."],["Đánh bất ngờ","Diệt đồn Hà Hồi, Ngọc Hồi và Đống Đa. Sầm Nghi Đống tự vẫn, Tôn Sĩ Nghị bỏ chạy."]],
"Quân Thanh",[["Chỉ huy","Quang Trung","Tôn Sĩ Nghị"],["Yếu tố","Thần tốc, bất ngờ","Chủ quan"]],
["Chiến thắng vào <strong>mùng 5 Tết Kỷ Dậu 1789</strong>.","Nguyễn Huệ chính là vua Quang Trung."],["Rạch Gầm – Xoài Mút (1785) là đánh quân Xiêm, không phải quân Thanh."],
[["Nguyễn Huệ lấy niên hiệu gì?","<b>Quang Trung</b>."],["Quân Thanh do ai chỉ huy?","<b>Tôn Sĩ Nghị</b>."]]);
addLesson("cach-mang-thang-tam","1930 – 1945","1945","Cách mạng tháng Tám","Nhân dân nổi dậy giành chính quyền, khai sinh nước Việt Nam Dân chủ Cộng hoà.",
"Ngày 9/3/1945 Nhật đảo chính Pháp. Nạn đói làm hàng triệu người chết. Tháng 8/1945 Nhật đầu hàng Đồng minh, thời cơ xuất hiện.",
[["13–15/8","Đảng quyết định tổng khởi nghĩa."],["19/8","Giành chính quyền ở Hà Nội."],["23 và 25/8","Thắng lợi ở Huế và Sài Gòn."],["2/9","Đọc Tuyên ngôn Độc lập."]],
[["Chuẩn bị","Mặt trận Việt Minh xây dựng lực lượng chính trị, vũ trang và căn cứ địa Việt Bắc."],["Chớp thời cơ","Hội nghị toàn quốc và Đại hội Tân Trào tán thành tổng khởi nghĩa."],["Toàn thắng","Ngày 30/8 vua Bảo Đại thoái vị. Ngày 2/9 Chủ tịch Hồ Chí Minh đọc Tuyên ngôn tại Ba Đình."]],
"Đối phương",[["Lực lượng","Việt Minh và toàn dân","Phát xít Nhật, chính quyền tay sai"],["Thời cơ","Được chuẩn bị và nắm bắt","Mất tinh thần sau khi Nhật đầu hàng"]],
["Hà Nội <strong>19/8</strong>, Huế 23/8, Sài Gòn 25/8.","<strong>2/9/1945</strong> là ngày Quốc khánh."],["19/8 giành chính quyền ở Hà Nội; 2/9 mới đọc Tuyên ngôn."],
[["Hà Nội giành chính quyền ngày nào?","Ngày <b>19/8/1945</b>."],["Tuyên ngôn Độc lập đọc ở đâu?","Quảng trường <b>Ba Đình</b>."]]);
const LESSON_ORDER=["hai-ba-trung","bach-dang","nhu-nguyet","mong-nguyen","lam-son","quang-trung","cach-mang-thang-tam","dien-bien-phu"];
LESSON_ORDER.forEach(k=>{ const v=LESSONS[k]; delete LESSONS[k]; LESSONS[k]=v; });

$("#homeLessonGrid").innerHTML=Object.values(LESSONS).map(l=>`<article class="lesson-card">
  <div class="lesson-tag">${esc(l.tag)} · ${esc(l.year)}</div>
  <h3>${esc(l.title)}</h3>
  <p>${esc(l.sub)}</p>
  <div class="lesson-meta"><span>6 phần học</span><span>${esc(l.minutes)}</span></div>
  <a class="btn btn-light small" href="#bai-hoc/${l.slug}">Đọc bài →</a>
</article>`).join("");

