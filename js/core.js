(() => {
  const STATE_KEY = "svhh_student_state_v1";
  const SESSION_KEY = "svhh_student_session_v1";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").toLowerCase();
  const nowStr = () => { const d = new Date(), p = (n) => String(n).padStart(2, "0"); return `${p(d.getDate())}/${p(d.getMonth() + 1)} · ${p(d.getHours())}:${p(d.getMinutes())}`; };

  const LESSONS = {
    "dien-bien-phu": { slug: "dien-bien-phu", tag: "Cận – hiện đại · 1954", minutes: "~6 phút", title: "Chiến dịch Điện Biên Phủ", sub: "56 ngày đêm “lừng lẫy năm châu, chấn động địa cầu”.", context: "Cuối năm 1953, Pháp lập tập đoàn cứ điểm Điện Biên Phủ theo kế hoạch Navarre.", steps: [{ h: "① Đánh chắc, thắng chắc", p: "Chuyển sang công kiên từng cứ điểm." }, { h: "② Siết vòng vây", p: "Tiêu diệt Him Lam, Độc Lập, Bản Kéo." }, { h: "③ Tổng công kích", p: "7/5/1954 cờ chiến thắng tung bay." }], remember: ["56 ngày đêm (13/3 – 7/5/1954).", "Hiệp định Genève (21/7/1954)."], quiz: [{ q: "Chiến dịch kéo dài bao lâu?", a: "<b>56 ngày đêm</b>." }] },
    "bach-dang": { slug: "bach-dang", tag: "Ngô – Đinh – Tiền Lê · 938", minutes: "~5 phút", title: "Chiến thắng Bạch Đằng", sub: "Ngô Quyền chấm dứt hơn 1.000 năm Bắc thuộc.", context: "Năm 938, quân Nam Hán tiến vào cửa sông Bạch Đằng.", steps: [{ h: "① Bố trí trận địa", p: "Đóng cọc ngầm theo thủy triều." }, { h: "② Nhử địch", p: "Dẫn quân vào bãi cọc khi triều lên." }, { h: "③ Phản công", p: "Triều rút, tiêu diệt địch." }], remember: ["Năm 938 — Ngô Quyền thắng Nam Hán."], quiz: [{ q: "Ai lãnh đạo trận Bạch Đằng 938?", a: "<b>Ngô Quyền</b>." }] },
    "hai-ba-trung": { slug: "hai-ba-trung", tag: "Hồng Bàng & Bắc thuộc · 40–43", minutes: "~5 phút", title: "Khởi nghĩa Hai Bà Trưng", sub: "Tiếng trống Mê Linh, hạ 65 thành trì.", context: "Mùa xuân năm 40, khởi nghĩa tại Hát Môn.", steps: [{ h: "① Dựng cờ", p: "Nhân dân Giao Chỉ hưởng ứng." }, { h: "② Xưng vương", p: "Đóng đô ở Mê Linh." }], remember: ["Khởi nghĩa năm 40 tại Hát Môn."], quiz: [{ q: "Kinh đô của Hai Bà ở đâu?", a: "<b>Mê Linh</b>." }] }
  };
  const EXAM_BANK = [
    { q: "Điện Biên Phủ kết thúc ngày nào?", opts: ["13/3/1954", "7/5/1954", "21/7/1954", "30/4/1975"], ans: 1 },
    { q: "Bạch Đằng 938 do ai chỉ huy?", opts: ["Ngô Quyền", "Lê Hoàn", "Trần Hưng Đạo", "Quang Trung"], ans: 0 }
  ];
  const BOOK = [["40–43", "Hai Bà Trưng", "Khởi nghĩa ở Hát Môn."], ["938", "Bạch Đằng", "Ngô Quyền thắng Nam Hán."], ["1954", "Điện Biên Phủ", "56 ngày đêm lịch sử."]];

  const defaultState = () => ({
    students: [{ id: "u_hs", name: "Minh Anh", cls: "11A1" }, { id: "u_hy", name: "Hải Yến", cls: "11A2" }],
    done: { u_hs: ["dien-bien-phu"], u_hy: ["bach-dang"] },
    assignments: [{ id: "a1", lesson: "dien-bien-phu", title: "Tóm tắt 3 đợt Điện Biên Phủ", deadline: "2027-01-12", note: "120–200 chữ." }],
    submissions: [{ id: "s1", uid: "u_hs", assignmentId: "a1", lesson: "dien-bien-phu", at: "2026-12-28", answer: "3 đợt tiến công, kết thúc 7/5/1954.", score: 9, feedback: "Đúng trọng tâm." }],
    examHistory: { u_hs: [{ at: "28/12 · 20:10", score: 2, total: 2, violations: 0 }] },
    logs: [{ at: nowStr(), text: "Khởi tạo không gian Học sinh." }]
  });

  let memSession = null;
  let state = (() => { try { const r = localStorage.getItem(STATE_KEY); if (r) return JSON.parse(r); } catch (_) {} const d = defaultState(); try { localStorage.setItem(STATE_KEY, JSON.stringify(d)); } catch (_) {} return d; })();
  const saveState = (n = state) => { state = n; try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch (_) {} };
  const addLog = (text) => { state.logs.unshift({ at: nowStr(), text }); state.logs = state.logs.slice(0, 30); saveState(); };
  const getStudent = () => { try { const r = localStorage.getItem(SESSION_KEY); if (r) return JSON.parse(r); } catch (_) {} return memSession || state.students[0]; };
  const setStudent = (u) => { memSession = { id: u.id, name: u.name, cls: u.cls }; try { localStorage.setItem(SESSION_KEY, JSON.stringify(memSession)); } catch (_) {} };

  let toastTimer = 0;
  const toast = (msg) => { const t = $("#toast"); if (!t) return; t.textContent = msg; t.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2400); };
  const openModal = (html, mount) => {
    const host = $("#modalHost"); if (!host) return;
    host.innerHTML = `<div class="modal"><div class="modal-card">${html}</div></div>`;
    const m = host.firstElementChild, close = () => { host.innerHTML = ""; };
    m.addEventListener("click", (e) => { if (e.target === m) close(); });
    $$("[data-close]", m).forEach((b) => b.addEventListener("click", close));
    if (mount) mount(m, close);
  };

  window.SVHH = { $, $$, esc, norm, nowStr, LESSONS, EXAM_BANK, BOOK, get state() { return state; }, saveState, addLog, getStudent, setStudent, toast, openModal, ui: { activeTab: "lessons", aiChat: [] } };
})();
