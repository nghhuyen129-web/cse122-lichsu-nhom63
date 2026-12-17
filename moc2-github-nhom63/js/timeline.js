/* Mô-đun Trực tuyến hóa Dòng thời gian (Tương tác dòng thời gian) */
export function filterEventsByEra(events, eraId) {
  if (!Array.isArray(events)) return [];
  if (!eraId || eraId === "all") return events;
  return events.filter((item) => item.eraId === eraId);
}

export function getSelectedEvent(events, selectedId) {
  if (!Array.isArray(events) || events.length === 0) return null;
  return events.find((item) => item.id === selectedId) || events[0];
}

export function renderTimelineCards(container, events, selectedId, onSelect) {
  if (!container) return;
  container.innerHTML = "";

  if (!Array.isArray(events) || events.length === 0) {
    return;
  }

  events.forEach((evt) => {
    const card = document.createElement("article");
    card.className = "event-card" + (evt.id === selectedId ? " is-selected" : "");
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");

    const yearEl = document.createElement("span");
    yearEl.className = "event-year";
    yearEl.textContent = evt.year;

    const titleEl = document.createElement("h3");
    titleEl.textContent = evt.title;

    const sumEl = document.createElement("p");
    sumEl.className = "event-summary";
    sumEl.textContent = evt.summary;

    card.appendChild(yearEl);
    card.appendChild(titleEl);
    card.appendChild(sumEl);

    const handlePick = () => {
      if (typeof onSelect === "function") onSelect(evt.id);
    };

    card.addEventListener("click", handlePick);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handlePick();
      }
    });

    container.appendChild(card);
  });
}
