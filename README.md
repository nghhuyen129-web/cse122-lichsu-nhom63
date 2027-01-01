# Nhánh `feature/guest-admin-ui` — Trần Thị Quỳnh

Phần việc cá nhân của **Trần Thị Quỳnh (Nhóm trưởng)** trong dự án `cse122-lichsu-nhom63`, mở **PR #2 → `dev`**.

## Các file phụ trách
- **HTML & CSS:**
  - `pages/auth.html` — Giao diện đăng nhập / đăng ký (Khách)
  - `pages/admin-users.html` — Quản lý người dùng (Quản trị)
  - `pages/admin-moderation.html` — Kiểm duyệt nội dung (Quản trị)
  - `css/responsive.css` — Responsive cho các trang phụ trách
- **JavaScript (`js/`):**
  - `js/ai.js` — Trợ lý hỏi bài (`localAnswer`)
  - `js/app.js` — Khởi chạy và điều phối ứng dụng
  - `js/book.js` — Dữ liệu/hiển thị nội dung sách
  - `js/core.js` — Các hàm lõi dùng chung
  - `js/explore.js` — Logic phần khám phá lịch sử
  - `js/forgot.js` — Luồng quên mật khẩu (bản demo)
  - `js/game.js` — Logic trò chơi/tương tác
  - `js/lessons.js` — Dữ liệu/hiển thị bài học
  - `js/page.js` — Nhận diện trang và kiểm tra quyền quản trị (`qt`)
  - `js/scenes.js` — Quản lý cảnh/màn hình tương tác
  - `js/visual.js` — Hiệu ứng và hiển thị trực quan
  - `js/voice.js` — Xử lý giọng nói/âm thanh

## Cách chạy thử
1. Chuyển sang nhánh `feature/guest-admin-ui`.
2. Mở bằng VS Code và chạy **Live Server**.
3. Mở các file trong `pages/` và kiểm tra Console (`F12`) không báo lỗi.
