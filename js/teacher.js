export function createTeacherApp({ mountEl, db }) {
  const state = {
    plans: JSON.parse(localStorage.getItem(STORAGE_KEYS.plans)) || db.plans || DEFAULT_PLANS,
    tasks: JSON.parse(localStorage.getItem(STORAGE_KEYS.tasks)) || [],
    subs: JSON.parse(localStorage.getItem(STORAGE_KEYS.subs)) || [],
    exam: JSON.parse(localStorage.getItem(STORAGE_KEYS.exam)) || null,
    activeTab: "plans"
  };

  const save = () => {
    localStorage.setItem(STORAGE_KEYS.plans, JSON.stringify(state.plans));
    localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(state.tasks));
    localStorage.setItem(STORAGE_KEYS.subs, JSON.stringify(state.subs));
  };

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function notify(msg) {
    const toast = document.getElementById("toast");
    if (toast) {
      toast.textContent = msg;
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 2400);
    } else {
      alert(msg);
    }
  }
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
