# TimeLine – Hệ thống hỗ trợ giảng dạy và học tập môn Lịch sử (BTL-09 · Nhóm 63)

Kho mã nguồn phục vụ học phần **CSE122-67TTNT02** — Phát triển ứng dụng Web cơ bản.

## Thành viên Nhóm 63
- **TRAN THI QUYNH** (2551261076) — Nhóm trưởng
- **NGHIEM THU HUYEN** (2551261039)
- **NGUYEN THI ANH THO** (2551261087)

## Cấu trúc thư mục Mốc 2
- `index.html` — Trang tổng quan điều hướng các màn hình.
- `css/style.css` — Design System, biến màu/chữ/khoảng cách và 4 trạng thái (*Loading*, *Empty*, *Success*, *Error*).
- `css/responsive.css` — Quy tắc hiển thị responsive cho desktop, tablet và mobile.
- `data/db.json` — Cấu trúc dữ liệu mẫu cho giai đoạn, sự kiện, flashcard, mini-quiz và tiến trình học tập.
- `js/timeline.js` — Mô-đun trực tuyến hóa & tương tác dòng thời gian.
- `js/student-app.js` — Điều phối phân hệ Sinh viên / Học sinh.
- `pages/student.html`, `pages/teacher.html`, `pages/admin.html` — Các màn hình theo phân hệ.

## Quy trình Git
- Tạo nhánh `feature/...` từ `dev` khi làm tính năng mới.
- Dùng Conventional Commit (`feat:`, `fix:`, `style:`, `docs:`).
- Mở Pull Request / gộp vào nhánh `dev` và cập nhật trên Bảng công việc LMS trước hạn **23:59 20/12/2026**.
