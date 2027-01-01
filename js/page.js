
(() => {
  const { $, $$, esc, norm, LESSONS, getStudent, setStudent, addLog, toast, openModal } = window.SVHH;
  const renderHeader = () => {
    const box = $("#authArea"); if (!box) return;
    const me = getStudent();
    box.innerHTML = `<span class="role-chip">Học sinh</span><span class="user-name">${esc(me.name)} (${esc(me.cls)})</span><button class="btn btn-ghost small" type="button" data-action="switch-student">Đổi HS</button>`;
  };
  const openSwitchStudent = () => {
    const { state } = window.SVHH, cur = getStudent();
    openModal(`<h3>Chọn tài khoản học sinh</h3><div class="account-list">${state.students.map((u) => `<button type="button" class="account-opt ${u.id === cur.id ? "sel" : ""}" data-uid="${esc(u.id)}"><b>${esc(u.name)}</b> · ${esc(u.cls)}</button>`).join("")}</div><div class="modal-actions"><button type="button" class="btn btn-light small" data-close>Đóng</button></div>`, (m, close) => {
      $$("[data-uid]", m).forEach((b) => b.addEventListener("click", () => {
        const u = state.students.find((x) => x.id === b.dataset.uid); if (!u) return;
        setStudent(u); addLog(`Đổi sang ${u.name}.`); close(); renderHeader(); location.hash = "#hoc-sinh"; window.SVHH.route(); toast(`Đang xem góc học tập của ${u.name}`);
      }));
    });
  };
  const renderHomeCards = () => {
    const g = $("#homeLessonGrid"); if (!g) return;
    g.innerHTML = Object.values(LESSONS).map((L) => `<article class="lesson-card"><div class="lesson-tag">${esc(L.tag)}</div><h3>${esc(L.title)}</h3><p class="muted small">${esc(L.sub)}</p><a class="btn btn-light small" href="#bai-hoc/${esc(L.slug)}">Đọc bài →</a></article>`).join("");
  };
  const route = () => {
    const h = location.hash || "#hoc-sinh", home = $("#homePage"), app = $("#appPage");
    $$(".main-nav a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === h));
    if (h === "#home" && home && app) { home.classList.remove("hidden"); app.classList.add("hidden"); return; }
    if (home) home.classList.add("hidden"); if (app) app.classList.remove("hidden");
    if (h.startsWith("#bai-hoc/")) window.SVHH.renderLesson(h.replace("#bai-hoc/", "").trim());
    else window.SVHH.renderStudentWorkspace();
  };
  const initSearch = () => {
    const inp = $("#searchInput"); if (!inp) return;
    inp.addEventListener("input", (e) => {
      const q = norm(e.target.value.trim()), box = $("#searchResults"); if (!box) return;
      if (!q) { box.innerHTML = ""; return; }
      const hits = Object.values(LESSONS).filter((L) => norm(`${L.title} ${L.tag}`).includes(q));
      box.innerHTML = hits.length ? hits.map((L) => `<a class="search-item" href="#bai-hoc/${esc(L.slug)}">${esc(L.title)}</a>`).join("") : `<div class="muted small">Không có kết quả.</div>`;
    });
  };
  Object.assign(window.SVHH, { renderHeader, openSwitchStudent, renderHomeCards, route, initSearch });
})();
