/* ===== Sổ tay sử ===== */
const BOOK=[
["Khoảng thế kỷ VII TCN","Nhà nước Văn Lang","Nhà nước đầu tiên của người Việt, đứng đầu là Hùng Vương, kinh đô ở Phong Châu (Phú Thọ)."],
["Khoảng thế kỷ III TCN","Nhà nước Âu Lạc","An Dương Vương lập nước Âu Lạc, đóng đô và xây thành Cổ Loa."],
["40–43","Khởi nghĩa Hai Bà Trưng","Trưng Trắc, Trưng Nhị nổi dậy chống nhà Đông Hán, giành quyền tự chủ; đến năm 43 bị Mã Viện đàn áp."],
["938","Chiến thắng Bạch Đằng","Ngô Quyền dùng trận địa cọc ngầm đánh tan quân Nam Hán, chấm dứt thời Bắc thuộc."],
["968","Đinh Bộ Lĩnh thống nhất đất nước","Dẹp loạn 12 sứ quân, lên ngôi hoàng đế, đặt tên nước là Đại Cồ Việt, đóng đô ở Hoa Lư."],
["1010","Lý Công Uẩn dời đô","Dời kinh đô từ Hoa Lư ra Đại La, đổi tên là Thăng Long."],
["1075–1077","Kháng chiến chống Tống","Lý Thường Kiệt chủ động đánh sang đất Tống, rồi chặn địch ở phòng tuyến sông Như Nguyệt."],
["1258, 1285, 1287–1288","Ba lần kháng chiến chống Mông – Nguyên","Nhà Trần dùng kế vườn không nhà trống; Trần Hưng Đạo thắng lớn trên sông Bạch Đằng năm 1288."],
["1418–1427","Khởi nghĩa Lam Sơn","Lê Lợi và Nguyễn Trãi đánh đuổi quân Minh; năm 1428 lập ra nhà Lê sơ."],
["1789","Ngọc Hồi – Đống Đa","Vua Quang Trung đại phá quân Thanh vào dịp Tết Kỷ Dậu."],
["1858","Pháp tấn công Đà Nẵng","Mở đầu cuộc chiến tranh xâm lược Việt Nam của thực dân Pháp."],
["3/2/1930","Thành lập Đảng Cộng sản Việt Nam","Hội nghị hợp nhất các tổ chức cộng sản do Nguyễn Ái Quốc chủ trì."],
["2/9/1945","Tuyên ngôn Độc lập","Chủ tịch Hồ Chí Minh đọc Tuyên ngôn tại Ba Đình, khai sinh nước Việt Nam Dân chủ Cộng hoà."],
["30/4/1975","Giải phóng miền Nam","Chiến dịch Hồ Chí Minh toàn thắng, đất nước thống nhất."],
["1986","Công cuộc Đổi mới","Đại hội VI của Đảng đề ra đường lối đổi mới, bắt đầu từ kinh tế."]];

BOOK.push(...`248|Khởi nghĩa Bà Triệu|Triệu Thị Trinh nổi dậy ở Thanh Hoá chống nhà Đông Ngô. Khởi nghĩa thất bại nhưng nêu cao tinh thần bất khuất.
542–544|Lý Bí và nước Vạn Xuân|Lý Bí đánh đuổi quân Lương, năm 544 xưng Lý Nam Đế, đặt tên nước là Vạn Xuân.
550|Triệu Quang Phục thắng quân Lương|Dựa vào đầm Dạ Trạch để đánh du kích, sau đó giành lại quyền tự chủ.
713–722|Khởi nghĩa Mai Thúc Loan|Chống ách đô hộ nhà Đường ở vùng Nghệ An; ông được gọi là Mai Hắc Đế.
Cuối thế kỷ VIII|Khởi nghĩa Phùng Hưng|Chiếm thành Tống Bình, được nhân dân tôn là Bố Cái Đại Vương.
905|Khúc Thừa Dụ giành quyền tự chủ|Tự xưng Tiết độ sứ, đặt nền móng cho nền độc lập.
931|Dương Đình Nghệ đánh quân Nam Hán|Giữ vững quyền tự chủ mà họ Khúc đã gây dựng.
981|Lê Hoàn chống Tống|Lê Hoàn lên ngôi, lập nhà Tiền Lê và đánh bại quân Tống xâm lược.
1054|Quốc hiệu Đại Việt|Vua Lý Thánh Tông đổi tên nước thành Đại Việt.
1070–1076|Văn Miếu và Quốc Tử Giám|Nhà Lý dựng Văn Miếu (1070) và lập Quốc Tử Giám (1076), trường đại học đầu tiên của nước ta.
1226|Nhà Trần thành lập|Lý Chiêu Hoàng nhường ngôi cho Trần Cảnh.
1400|Nhà Hồ thành lập|Hồ Quý Ly lập nước Đại Ngu, cải cách tiền tệ, ruộng đất và giáo dục.
1407|Nhà Minh đô hộ|Cuộc kháng chiến của nhà Hồ thất bại, nước ta rơi vào ách đô hộ của nhà Minh.
1460–1497|Thời vua Lê Thánh Tông|Đất nước thịnh trị; ban hành bộ Quốc triều hình luật (luật Hồng Đức).
1527|Nhà Mạc thành lập|Mạc Đăng Dung lập nhà Mạc, mở đầu thời kỳ xung đột Nam – Bắc triều.
1627–1672|Trịnh – Nguyễn phân tranh|Hai thế lực giao chiến nhiều lần, lấy sông Gianh làm ranh giới Đàng Trong và Đàng Ngoài.
1771|Phong trào Tây Sơn bùng nổ|Ba anh em Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ dấy binh.
1785|Chiến thắng Rạch Gầm – Xoài Mút|Nguyễn Huệ đánh tan quân Xiêm trên sông Tiền.
1802|Nhà Nguyễn thành lập|Nguyễn Ánh lên ngôi, lấy niên hiệu Gia Long, đóng đô ở Huế.
1862|Hiệp ước Nhâm Tuất|Triều đình Huế nhượng ba tỉnh miền Đông Nam Kỳ cho Pháp.
1884|Hiệp ước Patenôtre|Xác lập quyền bảo hộ của Pháp trên đất nước ta.
1885|Phong trào Cần Vương|Vua Hàm Nghi xuống chiếu kêu gọi nhân dân giúp vua cứu nước.
1884–1913|Khởi nghĩa Yên Thế|Nông dân Yên Thế chống Pháp bền bỉ, thủ lĩnh tiêu biểu là Hoàng Hoa Thám.
1905|Phong trào Đông Du|Phan Bội Châu đưa thanh niên sang Nhật học tập để mưu việc cứu nước.
5/6/1911|Nguyễn Tất Thành ra đi tìm đường cứu nước|Rời bến Nhà Rồng, sau này là Chủ tịch Hồ Chí Minh.
1930–1931|Xô viết Nghệ – Tĩnh|Đỉnh cao của phong trào cách mạng 1930–1931, công nhân và nông dân lập chính quyền ở nhiều làng xã.
8/1945|Cách mạng tháng Tám|Nhân dân cả nước nổi dậy giành chính quyền.
19/12/1946|Toàn quốc kháng chiến|Chủ tịch Hồ Chí Minh kêu gọi cả nước đứng lên chống Pháp.
1947|Chiến dịch Việt Bắc|Đánh bại cuộc tiến công của Pháp lên căn cứ Việt Bắc.
1950|Chiến dịch Biên giới|Khai thông biên giới Việt – Trung, ta giành thế chủ động trên chiến trường chính.
1960|Phong trào Đồng khởi|Nhân dân miền Nam nổi dậy, tiêu biểu ở Bến Tre.
1968|Tổng tiến công Tết Mậu Thân|Buộc Mỹ phải xuống thang chiến tranh và chấp nhận đàm phán.
1972|Điện Biên Phủ trên không|Quân dân miền Bắc đánh bại cuộc tập kích bằng B-52 trong 12 ngày đêm cuối năm.
27/1/1973|Hiệp định Paris|Mỹ cam kết tôn trọng độc lập, chủ quyền của Việt Nam và rút quân.
1976|Nước Cộng hoà Xã hội Chủ nghĩa Việt Nam|Quốc hội khoá VI quyết định tên nước mới.
1979|Chiến đấu bảo vệ biên giới phía Bắc|Quân dân ta chống cuộc tiến công của Trung Quốc từ ngày 17/2.
1995|Việt Nam gia nhập ASEAN|Bước quan trọng trong hội nhập khu vực.
2007|Việt Nam gia nhập WTO|Mở rộng hội nhập kinh tế quốc tế.`.split("\n").map(s=>s.split("|")));
const bookYear=d=>d.includes("TCN")?(d.includes("VII")?-700:-300):d.includes("VIII")?790:+(d.match(/\d{3,4}/)||d.match(/\d+/))[0];
BOOK.sort((a,b)=>bookYear(a[0])-bookYear(b[0]));

function openBook(){
  openModal(`<h3>Sổ tay sử Việt</h3><p class="csub">${BOOK.length} mốc lịch sử. Gõ để tìm, bấm vào mốc để đọc.</p>
    <div class="ai-form"><input id="bkQ" aria-label="Tìm trong sổ tay" placeholder="Tìm: Tây Sơn, 1945…"></div>
    ${BOOK.map(b=>`<details class="bk"><summary><b>${b[0]}</b> ${b[1]}</summary><p>${b[2]}</p></details>`).join("")}
    <div class="modal-actions"><button type="button" class="btn btn-light small" data-close>Đóng</button><button type="button" class="btn btn-primary" data-action="open-ai">Hỏi bài AI</button></div>`, m=>{
    m.querySelector("#bkQ").addEventListener("input", e=>{
      const q=plain(e.target.value.trim());
      m.querySelectorAll(".bk").forEach(d=>d.classList.toggle("hidden",!plain(d.textContent).includes(q)));
    });
  });
}

