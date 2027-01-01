/ 1. Khai báo các chìa khóa lưu trữ (dùng chung key bài nộp & thi với học sinh)
const STORAGE_KEYS = {
  plans: "svhh_teacher_plans_v1",   // Giáo án giáo viên tạo/chỉnh sửa
  tasks: "svhh_teacher_tasks_v1",   // Bài tập giáo viên đã giao
  subs: "svhh_student_subs_v1",     // Đọc bài tập học sinh đã nộp (trùng key với student)
  exam: "svhh_exam_active_v1"       // Theo dõi trạng thái & cờ vi phạm thi
};

// 2. Hàm tải dữ liệu giáo án mẫu từ db.json
export async function loadTeacherDB(url = "../data/db.json") {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// 3. Khởi tạo ứng dụng và quản lý trạng thái (State)
export function createTeacherApp({ mountEl, db }) {
  const state = {
    plans: JSON.parse(localStorage.getItem(STORAGE_KEYS.plans)) || db.plans || {},
    tasks: JSON.parse(localStorage.getItem(STORAGE_KEYS.tasks)) || [],
    subs: JSON.parse(localStorage.getItem(STORAGE_KEYS.subs)) || [],
    exam: JSON.parse(localStorage.getItem(STORAGE_KEYS.exam)) || null
  };

  // Hàm lưu thay đổi của giáo viên xuống trình duyệt
  const save = () => {
    localStorage.setItem(STORAGE_KEYS.plans, JSON.stringify(state.plans));
    localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(state.tasks));
    localStorage.setItem(STORAGE_KEYS.subs, JSON.stringify(state.subs));
  };

  // 4. Các hàm xử lý tương tác chính của Giáo viên
  function renderDashboard() {
    // Đổ dữ liệu giáo án, danh sách bài đã giao và cảnh báo thi ra mountEl
  }

  function assignHomework(taskData) {
    // Thêm bài tập mới vào state.tasks -> gọi save() -> vẽ lại giao diện
    state.tasks.push(taskData);
    save();
    renderDashboard();
  }

  function gradeSubmission(subId, score, comment) {
    // Tìm bài nộp trong state.subs, cập nhật điểm -> gọi save()
    const item = state.subs.find(s => s.id === subId);
    if (item) {
      item.score = score;
      item.comment = comment;
      save();
      renderDashboard();
    }
  }

  renderDashboard();
}
