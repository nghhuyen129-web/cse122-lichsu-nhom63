/* Điều phối phân hệ Sinh viên / Học sinh — Tương tác dòng thời gian, Flashcard, Mini-quiz & Tiến trình */
import { filterEventsByEra, getSelectedEvent, renderTimelineCards } from "./timeline.js";

const FALLBACK_DB = {
  eras: [
    { id: "bac-thuoc-dau-tranh", title: "Dựng nước & Chống Bắc thuộc (40 – 938)", shortLabel: "40 – 938" },
    { id: "tu-chu-dai-viet", title: "Kỷ nguyên Tự chủ & Đại Việt (939 – 1407)", shortLabel: "939 – 1407" },
    { id: "can-hien-dai", title: "Cận – Hiện đại (1858 – 1954)", shortLabel: "1858 – 1954" }
  ],
  events: [
    {
      id: "evt-hai-ba-trung",
      eraId: "bac-thuoc-dau-tranh",
      year: "40 – 43 CN",
      title: "Khởi nghĩa Hai Bà Trưng",
      location: "Hát Môn – Mê Linh",
      summary: "Trưng Trắc và Trưng Nhị dựng cờ khởi nghĩa, hạ 65 thành trì, lập chính quyền độc lập đầu tiên.",
      keyPoint: "Mùa xuân năm 40 khởi nghĩa ở Hát Môn; Trưng Trắc xưng vương đóng đô ở Mê Linh; năm 43 hy sinh ở Cấm Khê.",
      flashcard: {
        question: "Hai Bà Trưng hạ được bao nhiêu thành trì và đóng đô ở đâu?",
        answer: "Hạ 65 thành trì; Trưng Trắc xưng vương và đóng đô ở Mê Linh (năm 40)."
      },
      quiz: {
        question: "Khởi nghĩa Hai Bà Trưng bùng nổ vào mùa xuân năm nào tại Hát Môn?",
        options: ["Năm 40", "Năm 938", "Năm 1288", "Năm 1954"],
        correctIndex: 0,
        explanation: "Khởi nghĩa Hai Bà Trưng bùng nổ vào mùa xuân năm 40 tại Hát Môn."
      }
    },
    {
      id: "evt-bach-dang-938",
      eraId: "bac-thuoc-dau-tranh",
      year: "938",
      title: "Chiến thắng Bạch Đằng của Ngô Quyền",
      location: "Sông Bạch Đằng",
      summary: "Ngô Quyền sử dụng bãi cọc gỗ bịt sắt kết hợp thủy triều đánh tan quân Nam Hán, chấm dứt hơn 1.000 năm Bắc thuộc.",
      keyPoint: "Năm 938 đại thắng Nam Hán trên sông Bạch Đằng; năm 939 Ngô Quyền xưng vương, mở kỷ nguyên độc lập.",
      flashcard: {
        question: "Nghệ thuật quân sự nổi bật nhất của Ngô Quyền trên sông Bạch Đằng năm 938 là gì?",
        answer: "Đóng cọc gỗ bịt sắt ngầm dưới sông, nhử địch vào khi triều lên và phản công lúc triều rút."
      },
      quiz: {
        question: "Chiến thắng Bạch Đằng năm 938 gắn với nhân vật lịch sử nào?",
        options: ["Trần Quốc Tuấn", "Ngô Quyền", "Võ Nguyên Giáp", "Trưng Trắc"],
        correctIndex: 1,
        explanation: "Ngô Quyền lãnh đạo trận Bạch Đằng năm 938 đánh bại quân Nam Hán."
      }
    },
    {
      id: "evt-bach-dang-1288",
      eraId: "tu-chu-dai-viet",
      year: "1288",
      title: "Chiến thắng Bạch Đằng lần thứ ba",
      location: "Sông Bạch Đằng",
      summary: "Trần Quốc Tuấn chỉ huy quân dân Đại Việt phá tan đoàn thuyền lương và thủy quân Nguyên – Mông.",
      keyPoint: "Kết hợp trận địa cọc ngầm với hỏa công và phục kích của bộ binh – thủy binh nhà Trần.",
      flashcard: {
        question: "Trận Bạch Đằng năm 1288 diễn ra dưới thời vương triều nào?",
        answer: "Thời nhà Trần, do Hưng Đạo Đại Vương Trần Quốc Tuấn chỉ huy."
      },
      quiz: {
        question: "Trận Bạch Đằng năm 1288 đánh bại quân xâm lược nào?",
        options: ["Quân Nam Hán", "Quân Tống", "Quân Nguyên – Mông", "Thực dân Pháp"],
        correctIndex: 2,
        explanation: "Năm 1288, quân dân nhà Trần đánh bại đạo thủy quân và thuyền lương Nguyên – Mông trên sông Bạch Đằng."
      }
    },
    {
      id: "evt-dien-bien-phu-1954",
      eraId: "can-hien-dai",
      year: "13/03 – 07/05/1954",
      title: "Chiến dịch Điện Biên Phủ",
      location: "Mường Thanh – Điện Biên Phủ",
      summary: "56 ngày đêm 'đánh chắc, thắng chắc' đập tan tập đoàn cứ điểm Điện Biên Phủ của thực dân Pháp.",
      keyPoint: "Cờ Quyết chiến – Quyết thắng tung bay chiều 07/05/1954; góp phần dẫn tới Hiệp định Genève (21/07/1954).",
      flashcard: {
        question: "Chiến dịch Điện Biên Phủ kéo dài bao nhiêu ngày đêm và kết thúc thắng lợi ngày nào?",
        "answer": "Kéo dài 56 ngày đêm (13/03 – 07/05/1954), cờ chiến thắng tung bay ngày 07/05/1954."
      },
      quiz: {
        question: "Phương án tác chiến được chọn trong Chiến dịch Điện Biên Phủ là gì?",
        options: ["Đánh nhanh, thắng nhanh", "Đánh chắc, thắng chắc", "Phòng ngự trận địa tĩnh", "Rút lui bảo toàn lực lượng"],
        correctIndex: 1,
        explanation: "Bộ Chính trị và Đại tướng Võ Nguyên Giáp quyết định phương án 'đánh chắc, thắng chắc'."
      }
    }
  ],
  studentProgress: {
    completedEventIds: ["evt-hai-ba-trung", "evt-bach-dang-938"],
    assignments: [
      { id: "asg-01", title: "Tóm tắt diễn biến trận Bạch Đằng 938 và ý nghĩa lịch sử", deadline: "2026-12-20", status: "Chờ nộp" },
      { id: "asg-02", title: "So sánh yếu tố bất ngờ trong Chiến dịch Điện Biên Phủ (1954)", deadline: "2026-12-27", status: "Đã nộp" }
    ]
  }
};

const state = {
  db: FALLBACK_DB,
  activeEra: "all",
  selectedEventId: "evt-hai-ba-trung",
  completedIds: new Set(FALLBACK_DB.studentProgress.completedEventIds),
  flashcardRevealed: false,
  quizAnswersCount: 0,
  quizCorrectCount: 0
};

const els = {
  bannerLoading: document.getElementById("stateLoading"),
  bannerEmpty: document.getElementById("stateEmpty"),
  bannerSuccess: document.getElementById("stateSuccess"),
  bannerError: document.getElementById("stateError"),
  eraFilters: document.getElementById("eraFilters"),
  timelineList: document.getElementById("timelineList"),
  detailTitle: document.getElementById("detailTitle"),
  detailMeta: document.getElementById("detailMeta"),
  detailKeyPoint: document.getElementById("detailKeyPoint"),
  btnMarkLearned: document.getElementById("btnMarkLearned"),
  flashcardQuestion: document.getElementById("flashcardQuestion"),
  flashcardAnswer: document.getElementById("flashcardAnswer"),
  btnToggleFlashcard: document.getElementById("btnToggleFlashcard"),
  quizQuestion: document.getElementById("quizQuestion"),
  quizOptions: document.getElementById("quizOptions"),
  quizFeedback: document.getElementById("quizFeedback"),
  kpiCompleted: document.getElementById("kpiCompleted"),
  kpiQuizAccuracy: document.getElementById("kpiQuizAccuracy"),
  kpiAssignments: document.getElementById("kpiAssignments"),
  progressTableBody: document.getElementById("progressTableBody")
};

function setBanner(mode, customMessage) {
  [els.bannerLoading, els.bannerEmpty, els.bannerSuccess, els.bannerError].forEach((el) => {
    if (el) el.classList.remove("is-visible");
  });
  if (mode === "loading" && els.bannerLoading) els.bannerLoading.classList.add("is-visible");
  if (mode === "empty" && els.bannerEmpty) els.bannerEmpty.classList.add("is-visible");
  if (mode === "success" && els.bannerSuccess) {
    if (customMessage) {
      const target = els.bannerSuccess.querySelector("[data-state-msg]");
      if (target) target.textContent = customMessage;
    }
    els.bannerSuccess.classList.add("is-visible");
  }
  if (mode === "error" && els.bannerError) {
    if (customMessage) {
      const target = els.bannerError.querySelector("[data-state-msg]");
      if (target) target.textContent = customMessage;
    }
    els.bannerError.classList.add("is-visible");
  }
}

function renderEraFilters() {
  if (!els.eraFilters) return;
  els.eraFilters.innerHTML = "";
  const allBtn = document.createElement("button");
  allBtn.type = "button";
  allBtn.className = "filter-chip" + (state.activeEra === "all" ? " is-active" : "");
  allBtn.textContent = "Tất cả giai đoạn";
  allBtn.addEventListener("click", () => {
    state.activeEra = "all";
    syncAll();
  });
  els.eraFilters.appendChild(allBtn);

  state.db.eras.forEach((era) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-chip" + (state.activeEra === era.id ? " is-active" : "");
    btn.textContent = era.shortLabel;
    btn.addEventListener("click", () => {
      state.activeEra = era.id;
      syncAll();
    });
    els.eraFilters.appendChild(btn);
  });
}

function renderEventFocus(evt) {
  if (!evt) {
    if (els.detailTitle) els.detailTitle.textContent = "Chưa có sự kiện";
    if (els.detailMeta) els.detailMeta.textContent = "";
    if (els.detailKeyPoint) els.detailKeyPoint.textContent = "Hãy chọn một giai đoạn có dữ liệu hoặc khôi phục bộ lọc.";
    return;
  }

  const isLearned = state.completedIds.has(evt.id);
  if (els.detailTitle) els.detailTitle.textContent = evt.title;
  if (els.detailMeta) els.detailMeta.textContent = "Mốc thời gian: " + evt.year + " · Địa điểm: " + evt.location;
  if (els.detailKeyPoint) els.detailKeyPoint.textContent = evt.keyPoint;

  if (els.btnMarkLearned) {
    els.btnMarkLearned.textContent = isLearned ? "✓ Đã ghi nhớ sự kiện này" : "Đánh dấu đã ghi nhớ";
  }

  if (els.flashcardQuestion) els.flashcardQuestion.textContent = evt.flashcard.question;
  if (els.flashcardAnswer) {
    els.flashcardAnswer.textContent = "Đáp án: " + evt.flashcard.answer;
    els.flashcardAnswer.style.display = state.flashcardRevealed ? "block" : "none";
  }

  if (els.quizQuestion) els.quizQuestion.textContent = evt.quiz.question;
  if (els.quizFeedback) {
    els.quizFeedback.textContent = "";
    els.quizFeedback.style.color = "";
  }
  if (els.quizOptions) {
    els.quizOptions.innerHTML = "";
    evt.quiz.options.forEach((optText, idx) => {
      const label = document.createElement("label");
      label.className = "quiz-option";

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "miniQuizChoice";
      radio.value = String(idx);

      radio.addEventListener("change", () => {
        state.quizAnswersCount += 1;
        const isCorrect = idx === evt.quiz.correctIndex;
        if (isCorrect) {
          state.quizCorrectCount += 1;
          if (els.quizFeedback) {
            els.quizFeedback.textContent = "Chính xác! " + evt.quiz.explanation;
            els.quizFeedback.style.color = "var(--ok-ink)";
          }
          setBanner("success", "Bạn đã trả lời đúng câu hỏi mini-quiz của sự kiện này.");
        } else {
          if (els.quizFeedback) {
            els.quizFeedback.textContent = "Chưa chính xác. Gợi ý: " + evt.quiz.explanation;
            els.quizFeedback.style.color = "var(--err-ink)";
          }
          setBanner("error", "Đáp án chưa đúng — hãy xem lại phần ghi nhớ nhanh và thử lại.");
        }
        renderProgressSummary();
      });

      const span = document.createElement("span");
      span.textContent = optText;

      label.appendChild(radio);
      label.appendChild(span);
      els.quizOptions.appendChild(label);
    });
  }
}

function renderProgressSummary() {
  const totalEvents = state.db.events.length;
  const doneCount = state.completedIds.size;
  if (els.kpiCompleted) els.kpiCompleted.textContent = doneCount + " / " + totalEvents;

  if (els.kpiQuizAccuracy) {
    const rate = state.quizAnswersCount === 0
      ? "—"
      : Math.round((state.quizCorrectCount / state.quizAnswersCount) * 100) + "%";
    els.kpiQuizAccuracy.textContent = rate;
  }

  const pendingCount = state.db.studentProgress.assignments.filter((a) => a.status !== "Đã nộp").length;
  if (els.kpiAssignments) els.kpiAssignments.textContent = String(pendingCount);

  if (els.progressTableBody) {
    els.progressTableBody.innerHTML = "";
    state.db.events.forEach((evt) => {
      const tr = document.createElement("tr");
      const tdTitle = document.createElement("td");
      tdTitle.textContent = evt.title;

      const tdYear = document.createElement("td");
      tdYear.textContent = evt.year;

      const tdStatus = document.createElement("td");
      const pill = document.createElement("span");
      const learned = state.completedIds.has(evt.id);
      pill.className = "badge " + (learned ? "badge-ok" : "badge-neutral");
      pill.textContent = learned ? "Đã hoàn thành" : "Chưa học";
      tdStatus.appendChild(pill);

      tr.appendChild(tdTitle);
      tr.appendChild(tdYear);
      tr.appendChild(tdStatus);
      els.progressTableBody.appendChild(tr);
    });
  }
}

function syncAll() {
  renderEraFilters();
  const filtered = filterEventsByEra(state.db.events, state.activeEra);
  if (filtered.length === 0) {
    setBanner("empty");
    renderTimelineCards(els.timelineList, [], null, null);
    renderEventFocus(null);
    return;
  }

  const current = getSelectedEvent(filtered, state.selectedEventId);
  state.selectedEventId = current.id;
  renderTimelineCards(els.timelineList, filtered, current.id, (pickedId) => {
    state.selectedEventId = pickedId;
    state.flashcardRevealed = false;
    syncAll();
  });
  renderEventFocus(current);
  renderProgressSummary();
}

async function initStudentWorkspace() {
  setBanner("loading");
  try {
    const res = await fetch("../data/db.json");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (data && Array.isArray(data.events) && Array.isArray(data.eras)) {
      state.db = data;
      state.completedIds = new Set(
        (data.studentProgress && data.studentProgress.completedEventIds) || []
      );
      state.selectedEventId = data.events[0] ? data.events[0].id : null;
    }
    setBanner("success", "Đã nạp dữ liệu dòng thời gian từ db.json cho phân hệ Sinh viên / Học sinh.");
  } catch (_) {
    setBanner("error", "Không thể đọc tệp db.json qua HTTP — đang hiển thị dữ liệu dự phòng nội bộ.");
  }
  syncAll();
}

if (els.btnMarkLearned) {
  els.btnMarkLearned.addEventListener("click", () => {
    if (!state.selectedEventId) return;
    if (state.completedIds.has(state.selectedEventId)) {
      state.completedIds.delete(state.selectedEventId);
      setBanner("success", "Đã bỏ đánh dấu hoàn thành cho sự kiện này.");
    } else {
      state.completedIds.add(state.selectedEventId);
      setBanner("success", "Đã lưu tiến độ học tập cho sự kiện được chọn.");
    }
    syncAll();
  });
}

if (els.btnToggleFlashcard) {
  els.btnToggleFlashcard.addEventListener("click", () => {
    state.flashcardRevealed = !state.flashcardRevealed;
    const filtered = filterEventsByEra(state.db.events, state.activeEra);
    renderEventFocus(getSelectedEvent(filtered, state.selectedEventId));
  });
}

document.querySelectorAll("[data-trigger-state]").forEach((btn) => {
  btn.addEventListener("click", () => {
    setBanner(btn.getAttribute("data-trigger-state"));
  });
});

initStudentWorkspace();
