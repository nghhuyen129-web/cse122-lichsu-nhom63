/* Điều phối phân hệ Sinh viên / Học sinh (feature/student) */
import { mountScene, onThisDay } from "./timeline.js";

const STORAGE_KEYS = {
  done: "svhh_student_done_v1",
  subs: "svhh_student_subs_v1",
  cards: "svhh_student_cards_v1",
  game: "svhh_student_game_v1",
  exam: "svhh_exam_active_v1"
};

export async function loadStudentDB(url = "../data/db.json") {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export function createStudentApp({ mountEl, db }) {
  const state = {
    done: JSON.parse(localStorage.getItem(STORAGE_KEYS.done) || "[]"),
    subs: JSON.parse(localStorage.getItem(STORAGE_KEYS.subs) || "[]"),
    cards: JSON.parse(localStorage.getItem(STORAGE_KEYS.cards) || "[]"),
    game: JSON.parse(localStorage.getItem(STORAGE_KEYS.game) || "{}")
  };
  const save = () => {
    localStorage.setItem(STORAGE_KEYS.done, JSON.stringify(state.done));
    localStorage.setItem(STORAGE_KEYS.subs, JSON.stringify(state.subs));
    localStorage.setItem(STORAGE_KEYS.cards, JSON.stringify(state.cards));
    localStorage.setItem(STORAGE_KEYS.game, JSON.stringify(state.game));
  };

  function renderDashboard() {
    const total = db.lessonOrder.length || 18;
    const pct = Math.round((state.done.length / total) * 100);
    mountEl.innerHTML = `
      <div class="workspace">
        <div class="dash-band">
          <div class="grow">
            <p class="overline">Không gian học tập · Học sinh</p>
            <h1>Sử Việt Hào Hùng</h1>
            <p class="sub">${onThisDay()} · Đã hoàn thành ${state.done.length}/${total} bài học.</p>
          </div>
          <div class="dash-progress">
            <div class="lbl"><span>Tiến độ</span><b>${pct}%</b></div>
            <div class="bar"><i style="width:${pct}%"></i></div>
          </div>
        </div>
        <div class="kpis">
          <div class="kpi"><b>${state.done.length}/${total}</b><span>Bài đã học</span></div>
          <div class="kpi"><b>${state.subs.length}</b><span>Bài đã nộp</span></div>
          <div class="kpi"><b>${state.cards.length}/8</b><span>Thẻ nhân vật</span></div>
        </div>
        <div class="panel" id="studentSceneBox"></div>
      </div>`;
    const sceneBox = mountEl.querySelector("#studentSceneBox");
    if (sceneBox) mountScene(sceneBox, "dien-bien-phu", { calm: true });
  }

  return {
    state,
    save,
    renderDashboard,
    toggleDone(slug) {
      const i = state.done.indexOf(slug);
      if (i >= 0) state.done.splice(i, 1);
      else state.done.push(slug);
      save();
      renderDashboard();
    },
    submitHomework({ lesson, title, answer }) {
      state.subs.unshift({
        id: "s_" + Date.now(),
        lesson,
        title,
        answer,
        at: new Date().toISOString().slice(0, 10)
      });
      save();
      renderDashboard();
    }
  };
}
