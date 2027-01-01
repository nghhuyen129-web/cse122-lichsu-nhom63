let signupRole = "hs";
function openSignup(preselect){
  signupRole = preselect === "gv" ? "gv" : "hs";
  openModal(`
    <h3>Tạo tài khoản Sử Việt</h3>
    <p class="csub">Chọn vai trò rồi điền thông tin. Tài khoản được lưu cục bộ trong trình duyệt này.</p>
    <form id="signupForm">
      <div class="login-tabs" style="grid-template-columns:1fr 1fr">
        <button type="button" class="login-tab ${signupRole==="hs"?"sel":""}" data-signup-role="hs">Học sinh<small>Học bài, làm bài tập</small></button>
        <button type="button" class="login-tab ${signupRole==="gv"?"sel":""}" data-signup-role="gv">Giáo viên<small>Giáo án, giao bài, chấm điểm</small></button>
      </div>
      <div class="field"><label for="suName">Họ và tên</label><input id="suName" type="text" placeholder="Nguyễn Văn A" autocomplete="off"></div>
      <div class="field"><label for="suEmail">Email</label><input id="suEmail" type="email" placeholder="ten@svhh.edu" autocomplete="off"></div>
      <div class="field" id="suClsField"><label for="suCls">Lớp</label><select id="suCls"><option>11A1</option><option>11A2</option><option>11C1</option></select></div>
      <div class="field"><label for="suPass">Mật khẩu</label><input id="suPass" type="password" placeholder="Tối thiểu 6 ký tự" autocomplete="new-password"></div>
      <div class="field"><label for="suPass2">Nhập lại mật khẩu</label><input id="suPass2" type="password" autocomplete="new-password"></div>
      <p class="err-msg" id="suErr"></p>
      <div class="modal-actions">
        <button type="button" class="btn btn-light small" data-close>Huỷ</button>
        <button type="submit" class="btn btn-primary">Tạo tài khoản</button>
      </div>
      <p class="login-note">Đã có tài khoản? <button type="button" class="linklike" data-action="open-login">Đăng nhập</button>. Tài khoản demo dùng mật khẩu <b>123456</b>.</p>
    </form>`, modal => {
    const clsField = modal.querySelector("#suClsField");
    const syncRole = () => {
      clsField.style.display = signupRole === "hs" ? "" : "none";
      $$("[data-signup-role]", modal).forEach(x => x.classList.toggle("sel", x.dataset.signupRole === signupRole));
    };
    syncRole();
    $$("[data-signup-role]", modal).forEach(b => b.addEventListener("click", () => {
      signupRole = b.dataset.signupRole;
      modal.querySelector("#suErr").textContent = "";
      syncRole();
    }));
  });
}

function logout(){
  const se = getSession();
  if(se) addLog(`${se.name} đăng xuất.`);
  clearSession();
  renderHeader();
  if(location.hash && location.hash !== "#home") location.hash = "#home"; else route();
  toast("Đã đăng xuất.");
}

/* ===================== Tìm kiếm ===================== */
function searchIndex(){
  const items = [];
  Object.values(LESSONS).forEach(l => items.push({ label:l.title, meta:"Bài học · " + l.tag, href:"#bai-hoc/" + l.slug }));
  items.push({ label:"Khởi nghĩa Hai Bà Trưng", meta:"Dấu mốc · 40 – 43", href:"#bai-hoc/hai-ba-trung" });
  items.push({ label:"Chiến thắng Bạch Đằng 938", meta:"Dấu mốc · 938", href:"#bai-hoc/bach-dang" });
  items.push({ label:"Dời đô Thăng Long", meta:"Dấu mốc · 1010", href:"#chang-duong" });
  items.push({ label:"Chiến thắng Ngọc Hồi – Đống Đa", meta:"Dấu mốc · 1789", href:"#chang-duong" });
  items.push({ label:"Võ Nguyên Giáp", meta:"Nhân vật · 1911 – 2013", href:"#bai-hoc/dien-bien-phu" });
  items.push({ label:"Ngô Quyền", meta:"Nhân vật · 898 – 944", href:"#bai-hoc/bach-dang" });
  return items;
}
function doSearch(q){
  const box = $("#searchResults");
  const k = norm(q.trim());
  if(!k){ box.innerHTML = ""; return; }
  const hits = searchIndex().filter(x => norm(x.label + " " + x.meta).includes(k)).slice(0, 7);
  box.innerHTML = hits.length
    ? hits.map(h => `<a class="search-item" href="${h.href}">${esc(h.label)}<span>${esc(h.meta)}</span></a>`).join("")
    : `<div class="search-empty">Không tìm thấy kết quả phù hợp.</div>`;
}

/* ===================== Vai trò Khách (công khai) ===================== */
function guestHomeHTML(){
  const se = getSession();
  const enter = se
    ? `<a class="btn btn-light small" href="${ROLE_INFO[se.role].hash}">Vào không gian của bạn</a>`
    : `<button class="btn btn-light small" data-action="open-signup">Đăng ký tài khoản</button>`;
  const enterCard = se
    ? `<a class="btn btn-light small" href="${ROLE_INFO[se.role].hash}" style="margin-top:12px">Vào không gian của bạn</a>`
    : `<button class="btn btn-primary small" data-action="open-signup" style="margin-top:12px">Tạo tài khoản miễn phí</button>`;
  return `
  <div class="workspace">
    <div class="dash-band">
      <div class="grow">
        <p class="overline">Không gian công khai · Khách</p>
        <h1>Chào người khách của lịch sử,</h1>
        <p class="sub">Xem tổng quan khoá Lịch sử Việt Nam và trải nghiệm một trục thời gian mẫu — miễn phí, không cần đăng nhập. Tạo tài khoản khi bạn muốn lưu tiến độ và làm bài tập.</p>
        <div class="guest-actions">
          <a class="btn btn-primary small" href="#xem-thu">Xem thử trục thời gian →</a>
          ${enter}
        </div>
      </div>
      <span class="badge open" style="padding:6px 12px">Chế độ khách · Xem công khai</span>
    </div>

    <div class="kpis">
      <div class="kpi"><b>4</b><span>Chặng lịch sử</span></div>
      <div class="kpi"><b>3</b><span>Bài học mẫu</span></div>
      <div class="kpi"><b>12+</b><span>Dấu mốc tiêu biểu</span></div>
    </div>

    <div class="two-col">
      <div class="stack">
        <div class="panel">
          <h2>Tổng quan khoá Lịch sử</h2>
          <p class="psub">Bốn chặng lớn từ buổi đầu dựng nước đến hiện đại — mỗi chặng gắn với những giai đoạn nổi bật.</p>
          <div class="guest-era">
            <div class="era-card">
              <div class="era-years">TRƯỚC CN – 40</div>
              <h3>Hồng Bàng &amp; Bắc thuộc</h3>
              <p>Từ truyền thuyết Lạc Long Quân – Âu Cơ đến hơn một nghìn năm đấu tranh chống đô hộ phương Bắc.</p>
              <span class="era-count">7 dấu mốc</span>
            </div>
            <div class="era-card">
              <div class="era-years">938 – 1009</div>
              <h3>Ngô – Đinh – Tiền Lê</h3>
              <p>Kỷ nguyên độc lập mở ra từ chiến thắng Bạch Đằng; thống nhất đất nước và giữ yên bờ cõi.</p>
              <span class="era-count">5 dấu mốc</span>
            </div>
            <div class="era-card">
              <div class="era-years">1010 – 1407</div>
              <h3>Lý – Trần – Hồ</h3>
              <p>Thăng Long thành kinh đô, văn hiến rạng ngời và ba lần đánh tan quân Nguyên – Mông.</p>
              <span class="era-count">8 dấu mốc</span>
            </div>
            <div class="era-card">
              <div class="era-years">1428 – NAY</div>
              <h3>Lê – Nguyễn &amp; Cận hiện đại</h3>
              <p>Từ Lam Sơn tụ nghĩa đến Điện Biên Phủ và công cuộc đổi mới — dòng chảy vẫn tiếp tục.</p>
              <span class="era-count">9 dấu mốc</span>
            </div>
          </div>
        </div>

        <div class="panel">
          <h2>Giai đoạn nổi bật</h2>
          <p class="psub">Những dấu son tiêu biểu mà học sinh thường tìm hiểu đầu tiên.</p>
          <div class="log-line"><span class="log-time">40 – 43</span><span>Khởi nghĩa Hai Bà Trưng — hạ 65 thành, đóng đô Mê Linh.</span></div>
          <div class="log-line"><span class="log-time">938</span><span>Ngô Quyền thắng Bạch Đằng, kết thúc hơn 1.000 năm Bắc thuộc.</span></div>
          <div class="log-line"><span class="log-time">7/5/1954</span><span>Chiến thắng Điện Biên Phủ — “lừng lẫy năm châu, chấn động địa cầu”.</span></div>
        </div>
      </div>

      <div class="stack">
        <div class="panel">
          <h2>Xem thử trục thời gian</h2>
          <p class="psub">Một trục thời gian mẫu được mở công khai — không cần tài khoản.</p>
          <div class="gate-row"><span class="lk">1</span><div><b>13/3/1954</b><div class="mini-note">Mở màn chiến dịch Điện Biên Phủ.</div></div></div>
          <div class="gate-row"><span class="lk">2</span><div><b>7/5/1954</b><div class="mini-note">Cờ chiến thắng tung bay trên đồi A1.</div></div></div>
          <div class="gate-row"><span class="lk">3</span><div><b>13/3 – 7/5</b><div class="mini-note">Trọn vẹn 56 ngày đêm của trục thời gian mẫu.</div></div></div>
          <a class="btn btn-primary small" href="#xem-thu" style="margin-top:12px">Mở bản xem thử →</a>
        </div>

        <div class="panel">
          <h2>Đăng ký tài khoản</h2>
          <p class="psub">Chọn vai trò phù hợp — mỗi không gian có chức năng riêng.</p>
          <div class="gate-row"><span class="lk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m5 13 4 4L19 7"/></svg></span><div><b>Học sinh</b><div class="mini-note">Lưu tiến độ, nhận bài tập, xem điểm và nhận xét.</div></div></div>
          <div class="gate-row"><span class="lk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m5 13 4 4L19 7"/></svg></span><div><b>Giáo viên</b><div class="mini-note">Giáo án, giao bài theo lớp và chấm điểm.</div></div></div>
          ${enterCard}
        </div>
      </div>
    </div>
  </div>`;
}

function previewTimelineHTML(){
  const l = LESSONS["dien-bien-phu"];
  const lock = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>`;
  const se = getSession();
  const gateActions = se
    ? `<a class="btn btn-primary small" href="${ROLE_INFO[se.role].hash}" style="margin-top:12px">Vào không gian của bạn</a>`
    : `<div class="row" style="margin-top:12px"><button class="btn btn-primary small" data-action="open-signup">Đăng ký miễn phí</button><button class="btn btn-light small" data-action="open-login">Đăng nhập</button></div>`;
  return `
  <div class="workspace">
    <a class="guest-back" href="#khach">← Về không gian Khách</a>
    <div class="dash-band">
      <div class="grow">
        <p class="overline">Xem thử công khai · Trục thời gian mẫu</p>
        <h1>Điện Biên Phủ — 56 ngày đêm</h1>
        <p class="sub">Trục thời gian mẫu trích từ bài học “${esc(l.title)}”. Bản xem thử mở công khai cho mọi người, không cần đăng nhập.</p>
      </div>
      <span class="badge open" style="padding:6px 12px">Bản xem thử</span>
    </div>

    <div class="panel" style="margin-top:18px">
      <h2>Trục thời gian mẫu</h2>
      <p class="psub">Các mốc chính của chiến dịch — vuốt ngang để xem đủ.</p>
      <div class="timeline-row">
        ${l.milestones.map(m => `<div class="tl-stop"><b>${esc(m.d)}</b><span>${esc(m.t)}</span></div>`).join("")}
      </div>
      <div class="preview-note">Bản xem thử gồm trục thời gian và ba ý ghi nhớ. Đăng ký để mở đầy đủ 6 phần học, lưu tiến độ và làm bài tập.</div>
    </div>

    <div class="two-col">
      <div class="panel">
        <h2>Ghi nhớ nhanh</h2>
        <p class="psub">Trích từ phần “Ghi nhớ” của bài học.</p>
        <div class="remember-box">
          <ul>${l.remember.slice(0,3).map(x => `<li>${x}</li>`).join("")}</ul>
        </div>
        <div class="row" style="margin-top:16px">
          <a class="btn btn-light small" href="#bai-hoc/${l.slug}">Đọc bài công khai →</a>
        </div>
      </div>
      <div class="panel">
        <h2>Mở khoá cùng tài khoản</h2>
        <p class="psub">Những chức năng chỉ có khi bạn đăng nhập.</p>
        <div class="gate-row"><span class="lk">${lock}</span><div><b>Lưu tiến độ đọc</b><div class="mini-note">Đánh dấu đã học từng bài.</div></div></div>
        <div class="gate-row"><span class="lk">${lock}</span><div><b>Bài tập &amp; hạn nộp</b><div class="mini-note">Nhận bài từ giáo viên phụ trách lớp.</div></div></div>
        <div class="gate-row"><span class="lk">${lock}</span><div><b>Điểm và nhận xét</b><div class="mini-note">Xem kết quả chấm ngay trên trang.</div></div></div>
        ${gateActions}
      </div>
    </div>
  </div>`;
}

function renderGuest(kind){
  $("#appView").innerHTML = kind === "preview" ? previewTimelineHTML() : guestHomeHTML();
}

/* ===================== Điều hướng ===================== */
const ROLE_HASHES = { "hoc-sinh":"hs", "giao-vien":"gv", "quan-tri":"qt" };
const HOME_ANCHORS = ["dau-moc","chang-duong","nhan-vat","thu-vien","khong-gian","home"];

function showHome(){
  $("#appPage").classList.add("hidden");
  $("#homePage").classList.remove("hidden");
}
function showApp(){
  $("#homePage").classList.add("hidden");
  $("#appPage").classList.remove("hidden");
  window.scrollTo(0,0);
}
function route(){
  const raw = decodeURIComponent(location.hash.replace(/^#/, ""));
  const hash = raw || "home";
  const se = getSession();

  if(hash.startsWith("bai-hoc/")){
    const slug = hash.split("/")[1];
    if(!LESSONS[slug]){ location.hash = "#home"; return; }
    showApp();
    renderLesson(slug);
    return;
  }
  if(ROLE_HASHES[hash]){
    const need = ROLE_HASHES[hash];
    if(!se){ showHome(); if(!$("#modalHost").children.length) openLogin(need); return; }
    if(se.role !== need){
      toast("Tài khoản hiện tại không có quyền vào khu vực này.");
      location.hash = ROLE_INFO[se.role].hash;
      return;
    }
    showApp();
    renderWorkspace();
    return;
  }
  if(hash === "khach"){ showApp(); renderGuest("home"); return; }
  if(hash === "xem-thu"){ showApp(); renderGuest("preview"); return; }
  if(hash === "dang-ky" || hash === "dang-nhap"){
    if(!$("#modalHost").children.length){
      if(hash === "dang-ky") openSignup(); else openLogin();
    }
    return;
  }
  if(hash.startsWith("lb-") && !$("#appPage").classList.contains("hidden")){
    const el = document.getElementById(hash);
    if(el) el.scrollIntoView({behavior:"smooth"});
    return;
  }
  if(hash === "home"){
    showHome();
    window.scrollTo({top:0, behavior:"smooth"});
    return;
  }
  showHome();
  if(HOME_ANCHORS.includes(hash)){
    const el = document.getElementById(hash);
    if(el) setTimeout(()=>el.scrollIntoView({behavior:"smooth"}), 10);
  }
}

/* ===================== Khởi động ===================== */
function boot(){
  const params = new URLSearchParams(location.search);
  if(!getSession() && params.has("demo")){
    const h = location.hash.replace("#","");
    if(ROLE_HASHES[h]) setSession(ACCOUNTS[ROLE_HASHES[h]]);
  }
  renderHeader();
  route();
  $("#searchInput").addEventListener("input", e => doSearch(e.target.value));
  addEventListener("hashchange", () => { $("#searchPanel").classList.add("hidden"); route(); });
}

/* ===================== Không gian theo vai trò ===================== */
let teacherTab = "plan";
let teacherLesson = "dien-bien-phu";
let adminTab = "users";

function roleLabel(role){ return ROLE_INFO[role] ? ROLE_INFO[role].label : role; }
function lessonTitle(slug){ return LESSONS[slug] ? LESSONS[slug].title : slug; }

function renderWorkspace(){
  const se = getSession();
  if(!se){ route(); return; }
  if(se.role === "hs") $("#appView").innerHTML = studentHTML(se);
  else if(se.role === "gv") $("#appView").innerHTML = teacherHTML(se);
  else $("#appView").innerHTML = adminHTML(se);
}

/* ---------- Học sinh ---------- */
function studentHTML(se){
  const done = state.done[se.id] || [];
  const mySubs = state.submissions.filter(s => s.uid === se.id);
  const assigned = state.assignments.filter(a => a.cls === "11A1");
  const submittedCount = assigned.filter(a => mySubs.some(s => s.lesson === a.lesson)).length;
  const graded = mySubs.filter(s => s.score !== null);
  const lastScore = graded.length ? Math.max(...graded.map(s => s.score)) : null;
  const pct = Math.round(done.length / Object.keys(LESSONS).length * 100);

  return `
  <div class="workspace">
    <div class="dash-band">
      <div class="grow">
        <p class="overline">Không gian học tập · Học sinh</p>
        <h1>Chào ${esc(se.name)},</h1>
        <p class="sub">Mỗi ngày một trang sử. Bạn đã hoàn thành ${done.length}/${Object.keys(LESSONS).length} bài học — hãy tiếp tục hành trình ngàn năm.</p>
      </div>
      <div class="dash-progress">
        <div class="lbl"><span>Tiến độ lộ trình</span><b>${pct}%</b></div>
        <div class="bar"><i style="width:${pct}%"></i></div>
      </div>
    </div>

    <div class="kpis">
      <div class="kpi"><b>${done.length}/${Object.keys(LESSONS).length}</b><span>Bài đã học</span></div>
      <div class="kpi"><b>${submittedCount}/${assigned.length}</b><span>Bài tập đã nộp</span></div>
      <div class="kpi"><b>${lastScore !== null ? lastScore.toFixed(1) : "—"}</b><span>Điểm cao nhất</span></div>
    </div>

    <div class="two-col">
      <div class="stack">
        <div class="panel">
          <h2>Lộ trình học của bạn</h2>
          <p class="psub">Ba bài học hoàn chỉnh · đọc xong có thể đánh dấu để lưu tiến độ.</p>
          ${Object.values(LESSONS).map((l, i) => {
            const isDone = done.includes(l.slug);
            return `
            <div class="lp-row">
              <span class="lp-idx">${String(i+1).padStart(2,"0")}</span>
              <div>
                <div class="t">${esc(l.title)}</div>
                <div class="m">${esc(l.tag)} · ${esc(l.year)} · ${esc(l.minutes)}</div>
              </div>
              <div class="act">
                ${isDone ? '<span class="badge done">Đã học</span> ' : ""}
                <a class="btn btn-light small" href="#bai-hoc/${l.slug}">${isDone ? "Ôn lại" : "Học bài"}</a>
              </div>
            </div>`;
          }).join("")}
        </div>
        ${examStudentPanel(se)}
        <div class="panel">
          <h2>Ghi nhớ nhanh</h2>
          <p class="psub">Ba dấu mốc dễ xuất hiện trong đề kiểm tra.</p>
          <div class="log-line"><span class="log-time">40 – 43</span><span>Khởi nghĩa Hai Bà Trưng — hạ 65 thành, đóng đô Mê Linh. <a href="#bai-hoc/hai-ba-trung" style="color:var(--red)">xem bài</a></span></div>
          <div class="log-line"><span class="log-time">938</span><span>Ngô Quyền thắng Bạch Đằng, kết thúc hơn 1.000 năm Bắc thuộc. <a href="#bai-hoc/bach-dang" style="color:var(--red)">xem bài</a></span></div>
          <div class="log-line"><span class="log-time">7/5/1954</span><span>Cờ Quyết chiến – Quyết thắng tung bay trên đồi A1. <a href="#bai-hoc/dien-bien-phu" style="color:var(--red)">xem bài</a></span></div>
        </div>
      </div>

      <div class="panel">
        <h2>Bài tập của lớp 11A1</h2>
        <p class="psub">Nộp bài ngay trên trang; giáo viên sẽ chấm và gửi nhận xét.</p>
        ${assigned.length ? assigned.map(a => {
          const sub = mySubs.find(s => s.lesson === a.lesson);
          let status = '<span class="badge open">Chưa nộp</span>';
          let extra = "";
          if(sub && sub.score === null){ status = '<span class="badge blue">Chờ chấm</span>'; extra = `<div class="mini-note" style="margin-top:6px">Đã nộp ngày ${fmtISO(sub.at)}.</div>`; }
          if(sub && sub.score !== null){
            status = `<span class="badge done">Đã chấm ${sub.score}</span>`;
            extra = `<div class="mini-note" style="margin-top:6px">Nhận xét: ${esc(sub.feedback || "—")}</div>`;
          }
          return `
          <div style="padding:12px 0;border-top:1px dashed var(--line-soft)">
            <div style="display:flex;gap:8px;align-items:baseline;flex-wrap:wrap">
              <b style="font-family:var(--serif);color:var(--brown)">${esc(a.title)}</b>
              ${status}
            </div>
            <div class="mini-note">Hạn nộp ${fmtISO(a.deadline)} · ${esc(a.note)}</div>
            ${extra}
            ${!sub ? `<button class="btn btn-light small" style="margin-top:8px" data-action="open-submit" data-id="${a.id}">Nộp bài →</button>` : ""}
          </div>`;
        }).join("") : '<div class="empty">Chưa có bài tập nào.</div>'}
      </div>
    </div>
  </div>`;
}

/* ---------- Giáo viên ---------- */
function teacherHTML(se){
  const pendingGrades = state.submissions.filter(s => s.score === null).length;
  return `
  <div class="workspace">
    <div class="dash-band">
      <div class="grow">
        <p class="overline">Không gian giảng dạy · Giáo viên</p>
        <h1>Chào ${esc(se.name)},</h1>
        <p class="sub">Ba giáo án hoàn chỉnh, giao bài theo lớp và chấm điểm ngay tại đây. Hôm nay có ${pendingGrades} bài đang chờ chấm.</p>
      </div>
      <span class="badge open" style="padding:6px 12px">Tổ Lịch sử · 3 lớp</span>
    </div>

    <div class="kpis">
      <div class="kpi"><b>3</b><span>Lớp đang dạy</span></div>
      <div class="kpi"><b>96</b><span>Học sinh</span></div>
      <div class="kpi"><b>${pendingGrades}</b><span>Bài chờ chấm</span></div>
    </div>

    <div class="tabs">
      <button class="tab ${teacherTab==="plan"?"active":""}" data-action="tab" data-group="gv" data-tab="plan">Giáo án</button>
      <button class="tab ${teacherTab==="assign"?"active":""}" data-action="tab" data-group="gv" data-tab="assign">Giao bài</button>
      <button class="tab ${teacherTab==="grade"?"active":""}" data-action="tab" data-group="gv" data-tab="grade">Chấm bài ${pendingGrades ? `<span class="badge red" style="margin-left:4px">${pendingGrades}</span>` : ""}</button>
      <button class="tab ${teacherTab==="exam"?"active":""}" data-action="tab" data-group="gv" data-tab="exam">Giám sát thi ${examFlagCount() ? `<span class="badge red" style="margin-left:4px">${examFlagCount()}</span>` : ""}</button>
    </div>

    ${teacherTab==="plan" ? teacherPlanHTML() : teacherTab==="assign" ? teacherAssignHTML() : teacherTab==="exam" ? teacherExamHTML() : teacherGradeHTML()}
  </div>`;
}

function teacherPlanHTML(){
  const p = PLANS[teacherLesson];
  const lesson = LESSONS[teacherLesson];
  return `
  <div class="panel">
    <div class="row" style="margin-bottom:10px">
      <div class="grow">
        <h2 style="margin:0">Giáo án: ${esc(lesson.title)}</h2>
        <p class="psub" style="margin:4px 0 0">${esc(p.grade)} · ${esc(p.duration)} · Bám sát SGK, có hoạt động nhóm và luyện tập.</p>
      </div>
      <button class="btn btn-light small" data-action="export-plan">Xuất giáo án (.txt)</button>
      <a class="btn btn-light small" href="#bai-hoc/${lesson.slug}">Mở bài học</a>
    </div>
    <div class="row" style="margin-bottom:14px">
      ${Object.values(LESSONS).filter(l=>PLANS[l.slug]).map(l => `
        <button class="btn ${l.slug===teacherLesson?"btn-primary":"btn-light"} small" data-action="pick-plan" data-lesson="${l.slug}">${esc(l.title)}</button>
      `).join("")}
    </div>

    <div class="plan-block">
      <h3><span class="tag">MỤC TIÊU</span> Sau tiết học, học sinh có thể</h3>
      <ul>${p.objectives.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    </div>
    <div class="plan-block">
      <h3><span class="tag">CHUẨN BỊ</span> Thiết bị &amp; học liệu</h3>
      <ul>${p.prep.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    </div>
    <div class="plan-block">
      <h3><span class="tag">TIẾN TRÌNH</span> ${esc(p.duration)}</h3>
      ${p.flow.map(f => `
        <div class="flow-item">
          <div class="flow-time">${esc(f.time)}</div>
          <div><b>${esc(f.name)}</b><p>${esc(f.desc)}</p></div>
        </div>`).join("")}
    </div>
    <div class="plan-block">
      <h3><span class="tag">ĐÁNH GIÁ</span> Câu hỏi kiểm tra nhanh</h3>
      <ul>${p.questions.map((q,i) => `<li>Câu ${i+1}: ${esc(q)}</li>`).join("")}</ul>
    </div>
    <div class="plan-block">
      <h3><span class="tag">DẶN DÒ</span> Nhiệm vụ về nhà</h3>
      <p style="margin:0;font-family:var(--sans);font-size:.86rem;color:var(--ink-soft)">${esc(p.homework)}</p>
    </div>
  </div>`;
}

function teacherAssignHTML(){
  const list = state.assignments;
  return `
  <div class="two-col">
    <div class="panel">
      <h2>Giao bài mới</h2>
      <p class="psub">Chọn bài học, lớp nhận và hạn nộp. Học sinh sẽ thấy bài trong không gian của mình.</p>
      <form id="assignForm">
        <div class="field">
          <label for="asgTitle">Tên bài tập</label>
          <input id="asgTitle" required placeholder="Ví dụ: Phân tích nghệ thuật trận Bạch Đằng">
        </div>
        <div class="field">
          <label for="asgLesson">Gắn với bài học</label>
          <select id="asgLesson">
            ${Object.values(LESSONS).map(l => `<option value="${l.slug}">${esc(l.title)}</option>`).join("")}
          </select>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          <div class="field">
            <label for="asgCls">Lớp</label>
            <select id="asgCls"><option>11A1</option><option>11A2</option><option>11C1</option></select>
          </div>
          <div class="field">
            <label for="asgDeadline">Hạn nộp</label>
            <input id="asgDeadline" type="date" required value="2026-12-12">
          </div>
        </div>
        <div class="field">
          <label for="asgNote">Lời dặn</label>
          <textarea id="asgNote" rows="3" placeholder="Yêu cầu cụ thể cho học sinh…"></textarea>
        </div>
        <button class="btn btn-primary" type="submit" style="width:100%">Giao bài</button>
      </form>
    </div>
    <div class="panel">
      <h2>Bài đã giao</h2>
      <p class="psub">${list.length} bài đang mở · hạn nộp rõ ràng cho từng lớp.</p>
      ${list.length ? list.map(a => `
        <div style="padding:12px 0;border-top:1px dashed var(--line-soft)">
          <div class="row" style="gap:8px">
            <b style="font-family:var(--serif);color:var(--brown)">${esc(a.title)}</b>
            <span class="badge open" style="margin-left:auto">${esc(a.cls)}</span>
          </div>
          <div class="mini-note">${esc(lessonTitle(a.lesson))} · Hạn nộp ${fmtISO(a.deadline)}</div>
          ${a.note ? `<div class="mini-note">${esc(a.note)}</div>` : ""}
          <button class="btn danger small" style="margin-top:8px" data-action="del-asg" data-id="${a.id}">Thu hồi</button>
        </div>`).join("") : '<div class="empty">Chưa giao bài nào.</div>'}
    </div>
  </div>`;
}

function teacherGradeHTML(){
  const subs = state.submissions;
  return `
  <div class="panel">
    <h2>Chấm bài &amp; phản hồi</h2>
    <p class="psub">${subs.filter(s => s.score === null).length} bài chờ chấm · điểm từ 0 đến 10, kèm nhận xét gửi học sinh.</p>
    ${subs.length ? subs.map(s => `
      <div class="sub-card">
        <div class="sub-head">
          <b>${esc(s.name)}</b>
          <span class="m">${esc(lessonTitle(s.lesson))} · Nộp ${fmtISO(s.at)}</span>
          ${s.score !== null ? `<span class="badge done">Đã chấm ${s.score}</span>` : '<span class="badge open">Chờ chấm</span>'}
        </div>
        <div class="sub-answer">${esc(s.answer)}</div>
        <div class="grade-grid">
          <input id="score-${s.id}" type="number" min="0" max="10" step="0.5" value="${s.score!==null?s.score:""}" placeholder="Điểm">
          <textarea id="fb-${s.id}" placeholder="Nhận xét cho học sinh…">${esc(s.feedback)}</textarea>
          <button class="btn btn-primary small" data-action="grade" data-id="${s.id}">Lưu điểm</button>
        </div>
      </div>`).join("") : '<div class="empty">Chưa có bài nộp.</div>'}
  </div>`;
}

/* ---------- Quản trị ---------- */
function adminHTML(se){
  const pending = state.pending.filter(p => p.status === "pending").length;
  const approved = state.pending.filter(p => p.status === "approved").length;
  return `
  <div class="workspace">
    <div class="dash-band">
      <div class="grow">
        <p class="overline">Không gian quản trị · Quản trị viên</p>
        <h1>Chào ${esc(se.name)},</h1>
        <p class="sub">Quản lý tài khoản, duyệt nội dung gửi lên và theo dõi nhật ký hoạt động của Sử Việt Hào Hùng.</p>
      </div>
      <span class="badge open" style="padding:6px 12px">Hệ thống ổn định</span>
    </div>

    <div class="kpis">
      <div class="kpi"><b>${state.users.length}</b><span>Người dùng</span></div>
      <div class="kpi"><b>${pending}</b><span>Nội dung chờ duyệt</span></div>
      <div class="kpi"><b>${approved}</b><span>Đã duyệt</span></div>
    </div>

    <div class="tabs">
      <button class="tab ${adminTab==="users"?"active":""}" data-action="tab" data-group="qt" data-tab="users">Người dùng</button>
      <button class="tab ${adminTab==="pending"?"active":""}" data-action="tab" data-group="qt" data-tab="pending">Duyệt nội dung ${pending ? `<span class="badge red" style="margin-left:4px">${pending}</span>` : ""}</button>
      <button class="tab ${adminTab==="logs"?"active":""}" data-action="tab" data-group="qt" data-tab="logs">Nhật ký</button>
    </div>

    ${adminTab==="users" ? adminUsersHTML(se) : adminTab==="pending" ? adminPendingHTML() : adminLogsHTML()}
  </div>`;
}

function adminUsersHTML(se){
  const roleMap = { hs:"Học sinh", gv:"Giáo viên", qt:"Quản trị viên" };
  return `
  <div class="panel">
    <h2>Quản lý người dùng</h2>
    <p class="psub">Khoá tài khoản vi phạm, mở lại khi đã xử lý. Mọi thao tác đều được ghi vào nhật ký.</p>
    <div style="overflow-x:auto">
      <table class="admin">
        <thead><tr><th>Họ tên</th><th>Email</th><th>Vai trò</th><th>Lớp</th><th>Trạng thái</th><th></th></tr></thead>
        <tbody>
          ${state.users.map(u => `
          <tr>
            <td><b>${esc(u.name)}</b>${u.id===se.id ? ' <span class="badge blue">Bạn</span>' : ""}</td>
            <td class="muted">${esc(u.email)}</td>
            <td>${roleMap[u.role] || u.role}</td>
            <td>${u.cls || "—"}</td>
            <td>${u.active === false ? '<span class="badge red">Đã khoá</span>' : '<span class="badge done">Hoạt động</span>'}</td>
            <td style="text-align:right">
              ${u.id!==se.id ? `<button class="btn ${u.active===false?"btn-light":"danger"} small" data-action="toggle-user" data-id="${u.id}">${u.active===false?"Mở khoá":"Khoá"}</button>` : ""}
            </td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>
  </div>`;
}

function adminPendingHTML(){
  return `
  <div class="panel">
    <h2>Duyệt nội dung</h2>
    <p class="psub">Nội dung do học sinh, giáo viên gửi lên cần được kiểm tra trước khi xuất bản.</p>
    ${state.pending.map(p => {
      const badge = p.status === "approved" ? '<span class="badge done">Đã duyệt</span>'
        : p.status === "rejected" ? '<span class="badge red">Từ chối</span>'
        : '<span class="badge open">Chờ duyệt</span>';
      return `
      <div class="pending-card">
        <div class="meta">${esc(p.type)} · ${esc(p.author)} (${esc(p.role)}) · ${esc(p.at)}</div>
        <div class="row"><h3 style="margin:0">${esc(p.title)}</h3><span style="margin-left:auto">${badge}</span></div>
        <p style="margin-top:6px">Nội dung gửi từ không gian học tập. Kiểm tra tính chính xác của số liệu, mốc thời gian và cách diễn đạt trước khi duyệt.</p>
        ${p.status === "pending" ? `
        <div class="row">
          <button class="btn btn-primary small" data-action="review" data-id="${p.id}" data-decision="approved">Duyệt</button>
          <button class="btn danger small" data-action="review" data-id="${p.id}" data-decision="rejected">Từ chối</button>
        </div>` : ""}
      </div>`;
    }).join("")}
  </div>`;
}

function adminLogsHTML(){
  return `
  <div class="panel">
    <h2>Nhật ký hệ thống</h2>
    <p class="psub">Ghi nhận đăng nhập, duyệt nội dung, khoá tài khoản và các thao tác quản trị.</p>
    ${state.logs.length ? state.logs.map(l => `
      <div class="log-line"><span class="log-time">${esc(l.at)}</span><span>${esc(l.text)}</span></div>
    `).join("") : '<div class="empty">Chưa có hoạt động nào.</div>'}
  </div>`;
}

/* ===================== Trình đọc bài học ===================== */
function compareTable(c){
  if(!c) return "";
  const headCol = c.head.length === 3;
  return `
  <table>
    <thead><tr>${c.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead>
    <tbody>
      ${c.rows.map(r => `<tr>${
        r.map((cell, i) => i === 0 && headCol ? `<th>${cell}</th>` : `<td>${cell}</td>`).join("")
      }</tr>`).join("")}
    </tbody>
  </table>`;
}

function renderLesson(slug){
  const l = LESSONS[slug];
  if(!l){ route(); return; }
  const se = getSession();
  const done = se && se.role === "hs" ? (state.done[se.id] || []) : [];
  const isDone = done.includes(slug);
  const order = LESSON_ORDER;
  const idx = order.indexOf(slug);
  const prev = idx > 0 ? order[idx-1] : null;
  const next = idx < order.length-1 ? order[idx+1] : null;
  const backHash = se ? (se.role === "hs" ? "#hoc-sinh" : se.role === "gv" ? "#giao-vien" : "#quan-tri") : "#home";
  const backLabel = se ? "← Về không gian của bạn" : "← Về trang chủ";

  $("#appView").innerHTML = `
  <header class="lesson-hero">
    <div class="wrap">
      <div class="crumb"><a href="${backHash}">${backLabel}</a> / Bài học / ${esc(l.tag)}</div>
      <div class="badges">
        <span class="badge">Chặng: ${esc(l.tag)}</span>
        <span class="badge">${esc(l.year)}</span>
        <span class="badge">${esc(l.minutes)}</span>
        ${isDone ? '<span class="badge">✓ Đã học</span>' : ""}
      </div>
      <h1>${esc(l.title)}</h1>
      <p class="sub">${esc(l.sub)}</p>
    </div>
  </header>

  <div class="lesson-layout">
    <nav class="lesson-toc" aria-label="Mục lục bài học">
      <div class="tt">MỤC LỤC BÀI HỌC</div>
      <a href="#lb-boi-canh"><span class="no">1</span>Bối cảnh</a>
      <a href="#lb-moc-thoi-gian"><span class="no">2</span>Mốc thời gian</a>
      <a href="#lb-dien-bien"><span class="no">3</span>Diễn biến chính</a>
      <a href="#lb-so-sanh"><span class="no">4</span>So sánh</a>
      <a href="#lb-ghi-nho"><span class="no">5</span>Ghi nhớ nhanh</a>
      <a href="#lb-tu-kiem"><span class="no">6</span>Tự kiểm tra</a>
    </nav>

    <div>
      <section class="lesson-block" id="lb-boi-canh">
        <h2><span class="step">1</span> Bối cảnh</h2>
        <div class="context-box">${l.context}</div>
      </section>

      <section class="lesson-block" id="lb-moc-thoi-gian">
        <h2><span class="step">2</span> Các mốc cần khắc cốt</h2>
        <div class="timeline-row">
          ${l.milestones.map(m => `<div class="tl-stop"><b>${esc(m.d)}</b><span>${esc(m.t)}</span></div>`).join("")}
        </div>
      </section>

      <section class="lesson-block" id="lb-dien-bien">
        <h2><span class="step">3</span> Diễn biến chính</h2>
        ${l.steps.map(s => `<div class="step-note"><h3>${esc(s.h)}</h3><p>${s.p}</p></div>`).join("")}
      </section>

      <section class="lesson-block" id="lb-so-sanh">
        <h2><span class="step">4</span> ${slug === "bach-dang" ? "Ba trận Bạch Đằng" : "Hai bên trận tuyến"}</h2>
        ${compareTable(l.compare)}
      </section>

      <section class="lesson-block" id="lb-ghi-nho">
        <h2><span class="step">5</span> Ghi nhớ nhanh</h2>
        <div class="remember-box">
          <ul>${l.remember.map(x => `<li>${x}</li>`).join("")}</ul>
        </div>
        <div class="confuse-box">
          <b>Đừng nhầm</b>
          <ul>${l.confuse.map(x => `<li>${x}</li>`).join("")}</ul>
        </div>
      </section>

      <section class="lesson-block" id="lb-tu-kiem">
        <h2><span class="step">6</span> Tự kiểm tra (bấm để xem đáp án)</h2>
        ${l.quiz.map((q,i) => `
        <div class="quiz-item">
          <button class="quiz-q" type="button">
            <span class="q-no">Câu ${i+1}</span>
            ${esc(q.q)}
            <span class="chev">▾</span>
          </button>
          <div class="quiz-a">${q.a}</div>
        </div>`).join("")}

        <div class="lesson-actions">
          ${se && se.role === "hs" ? `
            <button class="btn btn-primary" data-action="mark-done" data-lesson="${slug}"
              style="${isDone ? "background:#3F6B3A;border-color:#3F6B3A" : ""}">
              ${isDone ? "✓ Đã học xong bài này" : "Đánh dấu đã học"}
            </button>` : se ? `
            <a class="btn btn-primary" href="#home">Về trang chủ</a>` : `
            <button class="btn btn-primary" data-action="open-login">Đăng nhập để lưu tiến độ</button>`}
          <span class="mini-note">Bài học thuộc chặng ${esc(l.tag)} · cập nhật 2026</span>
        </div>

        <div class="row" style="margin-top:18px;justify-content:space-between">
          ${prev ? `<a class="btn btn-light small" href="#bai-hoc/${prev}">← ${esc(LESSONS[prev].title)}</a>` : "<span></span>"}
          ${next ? `<a class="btn btn-light small" href="#bai-hoc/${next}">${esc(LESSONS[next].title)} →</a>` : "<span></span>"}
        </div>
      </section>
    </div>
  </div>`;
}

/* ===================== Hành động ===================== */
function toggleDone(slug){
  const se = getSession();
  if(!se || se.role !== "hs"){ openLogin("hs"); return; }
  const arr = state.done[se.id] || (state.done[se.id] = []);
  const i = arr.indexOf(slug);
  if(i >= 0){ arr.splice(i,1); toast("Đã bỏ đánh dấu bài học."); }
  else { arr.push(slug); toast("Đã đánh dấu hoàn thành bài học!"); }
  save();
  renderLesson(slug);
}

function openSubmitModal(aid){
  const a = state.assignments.find(x => x.id === aid);
  if(!a) return;
  openModal(`
    <h3>Nộp bài tập</h3>
    <p class="csub">${esc(a.title)} · Lớp ${esc(a.cls)} · Hạn nộp ${fmtISO(a.deadline)}</p>
    <form id="submitForm" data-aid="${a.id}">
      <div class="field">
        <label for="subAnswer">Nội dung bài làm (tóm tắt hoặc dàn ý)</label>
        <textarea id="subAnswer" rows="6" required placeholder="Trình bày ngắn gọn nội dung em đã chuẩn bị…"></textarea>
      </div>
      <p class="login-note">Sau khi nộp, bài sẽ chuyển đến giáo viên để chấm điểm và gửi nhận xét.</p>
      <div class="modal-actions">
        <button type="button" class="btn btn-light small" data-close>Huỷ</button>
        <button type="submit" class="btn btn-primary">Nộp bài</button>
      </div>
    </form>`);
}

function exportPlan(){
  const p = PLANS[teacherLesson];
  const lines = [
    `GIÁO ÁN: ${p.title}`,
    `${p.grade} · ${p.duration}`,
    "",
    "I. MỤC TIÊU",
    ...p.objectives.map(x => " - " + x),
    "",
    "II. CHUẨN BỊ",
    ...p.prep.map(x => " - " + x),
    "",
    "III. TIẾN TRÌNH DẠY HỌC",
    ...p.flow.map(f => ` - ${f.time} | ${f.name}: ${f.desc}`),
    "",
    "IV. CÂU HỎI ĐÁNH GIÁ",
    ...p.questions.map((q,i) => ` ${i+1}. ${q}`),
    "",
    "V. DẶN DÒ",
    " " + p.homework,
    "",
    "Nguồn: Sử Việt Hào Hùng — Không gian giáo viên."
  ];
  const blob = new Blob(["\uFEFF" + lines.join("\n")], {type:"text/plain;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Giao-an-${teacherLesson}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url), 2000);
  toast("Đã xuất giáo án ra file .txt");
}

document.addEventListener("click", e => {
  const quizQ = e.target.closest(".quiz-q");
  if(quizQ){ quizQ.closest(".quiz-item").classList.toggle("open"); return; }

  const searchBtn = e.target.closest('[data-action="toggle-search"]');
  if(searchBtn){
    const panel = $("#searchPanel");
    panel.classList.toggle("hidden");
    if(!panel.classList.contains("hidden")) $("#searchInput").focus();
    return;
  }
  if(!e.target.closest("#searchPanel")) $("#searchPanel").classList.add("hidden");

  const el = e.target.closest("[data-action]");
  if(!el) return;
  const act = el.dataset.action;
  const se = getSession();

  if(act === "open-forgot"){ openForgot(); return; }
  if(act === "open-fun"){ openFun(); return; }
  if(act === "open-game"){ openGame(); return; }
  if(act === "open-book"){ openBook(); return; }
  if(act === "open-ai"){ openAI(); return; }
  if(act === "open-visual"){ openVisual(); return; }
  if(act === "open-login"){ openLogin(el.dataset.role || null, el.dataset.mode || null); return; }
  if(act === "open-signup"){ openSignup(el.dataset.role || null); return; }
  if(act === "logout"){ logout(); return; }
  if(act === "go-workspace"){
    if(se) location.hash = ROLE_INFO[se.role].hash;
    return;
  }
  if(act === "tab"){
    if(el.dataset.group === "gv"){ teacherTab = el.dataset.tab; renderWorkspace(); }
    if(el.dataset.group === "qt"){ adminTab = el.dataset.tab; renderWorkspace(); }
    return;
  }
  if(act === "pick-plan"){ teacherLesson = el.dataset.lesson; renderWorkspace(); return; }
  if(act === "export-plan"){ exportPlan(); return; }
  if(act === "grade"){
    const s = state.submissions.find(x => x.id === el.dataset.id);
    if(!s) return;
    const sc = $("#score-" + s.id).value;
    const fb = $("#fb-" + s.id).value.trim();
    if(sc === ""){ toast("Vui lòng nhập điểm trước khi lưu."); return; }
    const val = Number(sc);
    if(isNaN(val) || val < 0 || val > 10){ toast("Điểm phải trong khoảng 0 – 10."); return; }
    s.score = Math.round(val * 2) / 2;
    s.feedback = fb;
    save();
    if(se) addLog(`${se.name} chấm ${s.name}: ${s.score} điểm (${lessonTitle(s.lesson)}).`);
    toast(`Đã lưu điểm ${s.score} cho ${s.name}.`);
    renderWorkspace();
    return;
  }
  if(act === "toggle-user"){
    const u = state.users.find(x => x.id === el.dataset.id);
    if(!u || !se) return;
    u.active = u.active === false ? true : false;
    save();
    addLog(`${se.name} ${u.active ? "mở khoá" : "khoá"} tài khoản ${u.name}.`);
    toast(`${u.active ? "Đã mở khoá" : "Đã khoá"} tài khoản ${u.name}.`);
    renderWorkspace();
    return;
  }
  if(act === "review"){
    const p = state.pending.find(x => x.id === el.dataset.id);
    if(!p || !se) return;
    p.status = el.dataset.decision;
    save();
    addLog(`${se.name} ${p.status === "approved" ? "duyệt" : "từ chối"} nội dung “${p.title}”.`);
    toast(p.status === "approved" ? "Đã duyệt nội dung." : "Đã từ chối nội dung.");
    renderWorkspace();
    return;
  }
  if(act === "del-asg"){
    const a = state.assignments.find(x => x.id === el.dataset.id);
    if(!a) return;
    if(el.dataset.arm!=="1"){ el.dataset.arm="1"; el.textContent="Bấm lần nữa để thu hồi"; setTimeout(()=>{ el.dataset.arm=""; el.textContent="Thu hồi"; },3500); return; }
    {
      state.assignments = state.assignments.filter(x => x.id !== a.id);
      save();
      if(se) addLog(`${se.name} thu hồi bài “${a.title}”.`);
      toast("Đã thu hồi bài giao.");
      renderWorkspace();
    }
    return;
  }
  if(act === "open-submit"){ openSubmitModal(el.dataset.id); return; }
  if(act === "mark-done"){ toggleDone(el.dataset.lesson); return; }
});

document.addEventListener("submit", e => {
  if(e.target.id === "signupForm"){
    e.preventDefault();
    const err = $("#suErr");
    const name = $("#suName").value.trim();
    const email = $("#suEmail").value.trim();
    const pass = $("#suPass").value;
    const pass2 = $("#suPass2").value;
    if(name.length < 2){ err.textContent = "Vui lòng nhập họ và tên."; return; }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ err.textContent = "Email chưa đúng định dạng."; return; }
    if(state.users.some(u => u.email.toLowerCase() === email.toLowerCase())){ err.textContent = "Email này đã được sử dụng — hãy đăng nhập hoặc dùng email khác."; return; }
    if(pass.length < 6){ err.textContent = "Mật khẩu cần ít nhất 6 ký tự."; return; }
    if(pass !== pass2){ err.textContent = "Mật khẩu nhập lại chưa khớp."; return; }
    const u = { id:"u_" + Date.now().toString(36), name, email, role:signupRole, active:true, pw:pass };
    if(signupRole === "hs") u.cls = $("#suCls").value;
    state.users.push(u);
    state.done[u.id] = [];
    save();
    setSession(u);
    addLog(`${name} đăng ký tài khoản ${ROLE_INFO[u.role].label.toLowerCase()}.`);
    closeModal();
    renderHeader();
    location.hash = ROLE_INFO[u.role].hash;
    route();
    toast(`Tạo tài khoản thành công — chào ${name}!`);
    return;
  }
  if(e.target.id === "assignForm"){
    e.preventDefault();
    const title = $("#asgTitle").value.trim();
    const lesson = $("#asgLesson").value;
    const cls = $("#asgCls").value;
    const deadline = $("#asgDeadline").value;
    if(!title || !deadline){ toast("Cần nhập tên bài và hạn nộp."); return; }
    state.assignments.unshift({
      id: "a_" + Date.now(), lesson, title, cls, deadline,
      note: $("#asgNote").value.trim()
    });
    save();
    const se = getSession();
    if(se) addLog(`${se.name} giao bài “${title}” cho lớp ${cls}.`);
    toast("Đã giao bài cho lớp " + cls);
    renderWorkspace();
    return;
  }
  if(e.target.id === "submitForm"){
    e.preventDefault();
    const se = getSession();
    if(!se){ return; }
    const aid = e.target.dataset.aid;
    const a = state.assignments.find(x => x.id === aid);
    const answer = $("#subAnswer").value.trim();
    if(!a || answer.length < 10){ toast("Bài làm cần ít nhất 10 ký tự."); return; }
    const today = new Date().toISOString().slice(0,10);
    state.submissions.push({
      id: "s_" + Date.now(), uid: se.id, name: se.name,
      lesson: a.lesson, at: today, answer, score: null, feedback: ""
    });
    save();
    addLog(`${se.name} nộp bài “${a.title}”.`);
    closeModal();
    toast("Đã nộp bài — chờ giáo viên chấm điểm.");
    renderWorkspace();
  }
});

/* ===== Bụi vàng bay ===== */
(function(){
  const box=document.getElementById("ambient"); if(!box) return;
  for(let i=0;i<30;i++){
    const d=document.createElement("i"); d.className="mote";
    const sz=4+Math.random()*10; d.style.width=d.style.height=sz+"px";
    d.style.left=(Math.random()*100)+"%";
    d.style.animationDuration=(16+Math.random()*18)+"s";
    d.style.animationDelay=(-Math.random()*30)+"s";
    box.appendChild(d);
  }
})();
/* ===== Giấy cổ bay + cuộn hiện + parallax ===== */
(function(){
  const box=document.getElementById("ambient");
  if(box) for(let i=0;i<9;i++){
    const d=document.createElement("i"); d.className="page";
    d.style.left=(Math.random()*95)+"%";
    d.style.animationDuration=(20+Math.random()*16)+"s";
    d.style.animationDelay=(-Math.random()*34)+"s";
    box.appendChild(d);
  }
  const sel=".section-head,.ms-card,.era-card,.person,.lesson-card,.role-card,.quote-card";
  const els=$$(sel);
  els.forEach(el=>el.classList.add("rv"));
  if("IntersectionObserver" in window){
    const io=new IntersectionObserver(es=>es.forEach(e=>{
      if(e.isIntersecting){
        const sib=Array.from(e.target.parentElement.children).indexOf(e.target);
        e.target.style.animationDelay=Math.min(sib,6)*90+"ms";
        e.target.classList.add("in"); io.unobserve(e.target);
      }
    }),{threshold:.12});
    els.forEach(el=>io.observe(el));
  } else els.forEach(el=>el.classList.add("in"));
  const hero=$(".hero"), bg=$(".hero-bg svg");
  if(hero&&bg&&!matchMedia("(prefers-reduced-motion:reduce)").matches){
    hero.addEventListener("mousemove",e=>{
      const r=hero.getBoundingClientRect();
      bg.style.setProperty("--px",((e.clientX-r.left)/r.width-.5)*-26+"px");
      bg.style.setProperty("--py",((e.clientY-r.top)/r.height-.5)*-14+"px");
    });
  }
})();
/* ===================== Chống gian lận khi thi ===================== */
const EXAM = {
  id:"kt15-su", title:"Kiểm tra 15 phút — Dòng chảy lịch sử",
  qs:[
    {id:"q0",q:"Chiến dịch Điện Biên Phủ kéo dài bao lâu?",o:["36 ngày đêm","46 ngày đêm","56 ngày đêm","66 ngày đêm"],a:2},
    {id:"q1",q:"Phương án tác chiến được chọn ở Điện Biên Phủ là gì?",o:["Đánh nhanh, thắng nhanh","Đánh chắc, thắng chắc","Vườn không nhà trống","Đánh du kích kéo dài"],a:1},
    {id:"q2",q:"Hiệp định Genève được ký vào ngày nào?",o:["7/5/1954","8/5/1954","21/7/1954","13/3/1954"],a:2},
    {id:"q3",q:"Trận Bạch Đằng do Ngô Quyền chỉ huy diễn ra năm nào?",o:["40","938","981","1288"],a:1},
    {id:"q4",q:"Yếu tố then chốt giúp thắng lợi ở Bạch Đằng 938 là gì?",o:["Pháo binh hạng nặng","Bãi cọc bịt sắt kết hợp thủy triều","Kỵ binh đột kích","Viện binh nước ngoài"],a:1},
    {id:"q5",q:"Năm 939, Ngô Quyền xưng vương và đóng đô ở đâu?",o:["Hoa Lư","Thăng Long","Cổ Loa","Mê Linh"],a:2},
    {id:"q6",q:"Khởi nghĩa Hai Bà Trưng bùng nổ năm 40 tại đâu?",o:["Hát Môn","Cấm Khê","Cổ Loa","Bạch Đằng"],a:0},
    {id:"q7",q:"Hai Bà Trưng đã hạ bao nhiêu thành trì?",o:["45 thành","55 thành","65 thành","75 thành"],a:2},
    {id:"q8",q:"Hai Bà Trưng hy sinh năm 43 ở đâu?",o:["Hát Môn","Mê Linh","Cấm Khê","Cổ Loa"],a:2}
  ]
};
const EXAM_KEY="svhh_exam_active_v1";
const V_SEV={high:1,low:.5};

function examSeed(){
  const mk=(id,uid,name,cls,wrong,viol,mins,day)=>{
    const ans={}; EXAM.qs.forEach(q=>{ans[q.id]=wrong.includes(q.id)?(q.a+1)%4:q.a;});
    const total=EXAM.qs.length, correct=total-wrong.length;
    const weight=viol.reduce((a,v)=>a+V_SEV[v.sev],0);
    return {id,uid,name,cls,at:day,dur:mins*60000,score:Math.round(correct/total*100)/10,correct,total,ans,viol,weight,reason:"manual",status:weight>=3?"review":"ok"};
  };
  return [
    mk("r1","u_qk","Phạm Quốc Khánh","11A1",[],[],8.2,"2026-12-03"),
    mk("r2","u_hn","Trần Gia Hân","11A1",["q5","q8"],[{t:310000,type:"blur",msg:"Cửa sổ làm bài mất tiêu điểm",sev:"low"}],11.4,"2026-12-03"),
    mk("r3","u_bt","Bảo Trâm","11A1",["q1","q3","q5","q7"],[{t:95000,type:"tab",msg:"Rời khỏi tab / cửa sổ làm bài",sev:"high"},{t:210000,type:"tab",msg:"Rời khỏi tab / cửa sổ làm bài",sev:"high"},{t:305000,type:"copy",msg:"Cố sao chép nội dung",sev:"low"},{t:402000,type:"fs",msg:"Thoát chế độ toàn màn hình",sev:"high"}],12.5,"2026-12-03"),
    mk("r4","u_lh","Lê Thu Hà","11C1",["q1","q3","q5","q7"],[{t:240000,type:"tab",msg:"Rời khỏi tab / cửa sổ làm bài",sev:"high"}],7.1,"2026-12-03")
  ];
}
if(!state.examResults){ state.examResults=examSeed(); }
if(!state.examCfg){ state.examCfg={open:true,minutes:15,maxWarn:3}; }
save();

const mmss=ms=>{ms=Math.max(0,Math.round(ms/1000));return String(Math.floor(ms/60)).padStart(2,"0")+":"+String(ms%60).padStart(2,"0");};
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function shuf(arr,r){const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function hashStr(t){let h=7;for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))|0;return h;}
function riskOf(w){return w===0?["Sạch","done"]:w<1.5?["Thấp","blue"]:w<3?["Trung bình","open"]:["Cao","red"];}
function statusBadge(st){return st==="void"?'<span class="badge red">Đã huỷ</span>':st==="review"?'<span class="badge open">Cần xem xét</span>':'<span class="badge done">Hợp lệ</span>';}
function examFlagCount(){return (state.examResults||[]).filter(r=>r.status==="review").length;}

/* ---------- Giao diện học sinh ---------- */
function examStudentPanel(se){
  const cfg=state.examCfg, r=state.examResults.find(x=>x.uid===se.id);
  let body;
  if(r){
    const rk=riskOf(r.weight);
    body=r.status==="void"
      ? `<p class="psub" style="color:var(--red)">Kết quả bài kiểm tra chưa được công nhận. Hãy liên hệ giáo viên để được xem xét hoặc thi lại.</p>`
      : `<div class="row"><div class="ex-score" style="font-size:2.2rem">${r.score.toFixed(1)}</div><div class="grow"><b style="font-family:var(--serif);color:var(--brown)">${r.correct}/${r.total} câu đúng</b><div class="mini-note">Thời gian ${mmss(r.dur)} · ${r.viol.length} lần bị ghi nhận · ${statusBadge(r.status)}</div></div></div>`;
  } else if(cfg.open){
    body=`<p class="psub">${EXAM.qs.length} câu trắc nghiệm · ${cfg.minutes} phút · làm bài ở chế độ có giám sát trong trình duyệt.</p><button class="btn btn-primary" data-ex="start">Làm bài kiểm tra →</button>`;
  } else body=`<p class="psub">Kỳ kiểm tra hiện chưa mở. Giáo viên sẽ mở khi đến giờ thi.</p>`;
  return `<div class="panel"><h2>Bài kiểm tra có giám sát</h2><p class="psub" style="margin-bottom:8px">${esc(EXAM.title)}</p>${body}</div>`;
}

/* ---------- Giao diện giáo viên ---------- */
let exDetail=null;
function collusionPairs(){
  const rs=state.examResults.filter(r=>r.status!=="void"), out=[];
  for(let i=0;i<rs.length;i++)for(let j=i+1;j<rs.length;j++){
    const same=EXAM.qs.filter(q=>rs[i].ans[q.id]!==q.a&&rs[j].ans[q.id]!==q.a&&rs[i].ans[q.id]===rs[j].ans[q.id]).length;
    if(same>=3)out.push({a:rs[i].name,b:rs[j].name,n:same});
  }
  return out;
}
function teacherExamHTML(){
  const cfg=state.examCfg, rs=state.examResults, pairs=collusionPairs();
  const avg=rs.length?(rs.reduce((a,r)=>a+r.score,0)/rs.length).toFixed(1):"—";
  return `
  <div class="ex-note" style="margin-top:0">Giám sát chạy ngay trong trình duyệt của học sinh: ghi nhận chuyển tab, thoát toàn màn hình, sao chép/dán, phím tắt bị cấm, mở công cụ nhà phát triển, tải lại trang. Hệ thống <b>răn đe và lưu bằng chứng</b> để giáo viên xem xét — không thể ngăn tuyệt đối (ví dụ dùng điện thoại thứ hai), nên hãy kết hợp coi thi trực tiếp. Không quay camera hay ghi âm.</div>
  <div class="kpis">
    <div class="kpi"><b>${rs.length}</b><span>Lượt đã nộp</span></div>
    <div class="kpi"><b>${avg}</b><span>Điểm trung bình</span></div>
    <div class="kpi"><b>${examFlagCount()}</b><span>Cần xem xét</span></div>
  </div>
  <div class="two-col">
   <div class="stack">
    <div class="panel">
      <div class="row"><div class="grow"><h2 style="margin:0">Kết quả &amp; báo cáo gian lận</h2><p class="psub" style="margin:4px 0 0">${esc(EXAM.title)}</p></div><button class="btn btn-light small" data-ex="csv">Xuất báo cáo (.csv)</button></div>
      <div style="overflow-x:auto;margin-top:12px"><table class="admin">
        <thead><tr><th>Học sinh</th><th>Điểm</th><th>Thời gian</th><th>Vi phạm</th><th>Rủi ro</th><th>Trạng thái</th><th></th></tr></thead>
        <tbody>${rs.length?rs.map(r=>{const rk=riskOf(r.weight);return `
          <tr><td><b>${esc(r.name)}</b><div class="mini-note">${esc(r.cls||"")}</div></td><td>${r.score.toFixed(1)}</td><td>${mmss(r.dur)}</td><td>${r.viol.length}</td>
          <td><span class="badge ${rk[1]}">${rk[0]}</span></td><td>${statusBadge(r.status)}</td>
          <td style="text-align:right;white-space:nowrap"><button class="btn btn-light small" data-ex="detail" data-id="${r.id}">${exDetail===r.id?"Ẩn":"Chi tiết"}</button></td></tr>
          ${exDetail===r.id?`<tr><td colspan="7" style="background:var(--bg-soft)">
            ${r.viol.length?`<ul class="vlist">${r.viol.map(v=>`<li><span class="tm">${mmss(v.t)}</span><span>${esc(v.msg)} <span class="badge ${v.sev==="high"?"red":"open"}">${v.sev==="high"?"nặng":"nhẹ"}</span></span></li>`).join("")}</ul>`:'<div class="mini-note">Không ghi nhận vi phạm nào.</div>'}
            <div class="row" style="margin-top:10px"><button class="btn btn-primary small" data-ex="approve" data-id="${r.id}">Công nhận kết quả</button><button class="btn danger small" data-ex="void" data-id="${r.id}">Huỷ kết quả</button><button class="btn btn-light small" data-ex="retake" data-id="${r.id}">Cho thi lại</button></div>
          </td></tr>`:""}`;}).join(""):'<tr><td colspan="7" class="empty">Chưa có bài nộp.</td></tr>'}</tbody></table></div>
    </div>
    <div class="panel">
      <h2>Phát hiện đáp án giống nhau</h2>
      <p class="psub">So sánh các câu <b>sai giống hệt nhau</b> giữa từng cặp học sinh (đề đã xáo trộn riêng cho mỗi người nên trùng nhiều là điều đáng ngờ).</p>
      ${pairs.length?pairs.map(x=>`<div class="collide"><b>${esc(x.a)}</b> và <b>${esc(x.b)}</b> cùng chọn đáp án sai giống nhau ở <b>${x.n}</b> câu — nên đối chiếu thêm.</div>`).join(""):'<div class="empty">Chưa phát hiện cặp nào đáng ngờ.</div>'}
    </div>
   </div>
   <div class="panel">
    <h2>Cài đặt kỳ thi</h2>
    <p class="psub">Áp dụng cho lượt thi mới.</p>
    <label class="ex-check" style="margin-top:0"><input type="checkbox" id="exCfgOpen" ${cfg.open?"checked":""}> Mở kỳ thi cho học sinh</label>
    <div class="field"><label for="exCfgMin">Thời gian làm bài (phút)</label><input id="exCfgMin" type="number" min="5" max="60" value="${cfg.minutes}"></div>
    <div class="field"><label for="exCfgWarn">Số điểm cảnh báo tối đa trước khi tự nộp bài</label><input id="exCfgWarn" type="number" min="1" max="10" step="0.5" value="${cfg.maxWarn}"><div class="mini-note" style="margin-top:4px">Vi phạm nặng = 1 điểm, nhẹ = 0,5 điểm.</div></div>
    <button class="btn btn-primary" data-ex="save-cfg" style="width:100%">Lưu cài đặt</button>
   </div>
  </div>`;
}

/* ---------- Bộ máy giám sát ---------- */
let ex=null, exTimer=null, exLastTick=0, exLastDev=0, exLastVis=0, exArm=false;
const exLast={}, exH={};
const exHost=()=>$("#examHost");
function exPersist(){try{localStorage.setItem(EXAM_KEY,JSON.stringify(ex));}catch(e){}}
function exShell(inner){
  const u=state.users.find(x=>x.id===(ex?ex.uid:(getSession()||{}).id))||{name:"",email:""};
  const svg=`<svg xmlns='http://www.w3.org/2000/svg' width='380' height='210'><text x='190' y='105' text-anchor='middle' transform='rotate(-22 190 105)' font-family='Arial' font-size='15' fill='rgba(78,46,27,0.09)'>${esc(u.name)} · ${esc(u.email)}</text></svg>`;
  exHost().innerHTML=`<div class="ex-wrap" style="background-image:url(&quot;data:image/svg+xml,${encodeURIComponent(svg)}&quot;)">${inner}</div>`;
}
function exIntro(){
  const cfg=state.examCfg;
  exShell(`<div class="ex-card">
    <p class="overline" style="margin-top:6px">Bài kiểm tra có giám sát</p>
    <h1 style="font-size:1.9rem;margin-bottom:6px">${esc(EXAM.title)}</h1>
    <p class="psub">${EXAM.qs.length} câu trắc nghiệm · ${cfg.minutes} phút · câu hỏi và đáp án được xáo trộn riêng cho bạn.</p>
    <div class="panel"><h3 style="margin-bottom:6px">Hệ thống sẽ ghi nhận</h3><ul>
      <li>Chuyển sang tab/cửa sổ khác, hoặc cửa sổ làm bài mất tiêu điểm.</li>
      <li>Thoát chế độ toàn màn hình (bài thi yêu cầu toàn màn hình nếu thiết bị hỗ trợ).</li>
      <li>Sao chép, cắt, dán, chuột phải, phím tắt bị cấm, PrintScreen, mở công cụ nhà phát triển.</li>
      <li>Tải lại hoặc rời trang giữa chừng. Đồng hồ vẫn chạy khi bạn quay lại.</li></ul>
      <h3 style="margin-bottom:6px">Quy định</h3><ul>
      <li>Mỗi vi phạm nặng tính 1 điểm cảnh báo, vi phạm nhẹ tính 0,5. Đủ <b>${cfg.maxWarn}</b> điểm bài sẽ tự động nộp và gắn cờ cho giáo viên xem xét.</li>
      <li>Chỉ được thi một lần. Tên và email của bạn hiện mờ trên màn hình làm bài.</li></ul>
      <div class="ex-note">Hệ thống chỉ theo dõi hành vi <b>trong trình duyệt này</b>. Không bật camera, không ghi âm, không đọc tệp hay ứng dụng khác trên máy của bạn. Giáo viên là người quyết định cuối cùng — ghi nhận chỉ là căn cứ để xem xét.</div>
      <label class="ex-check"><input type="checkbox" id="exAgree"> Tôi đã đọc và đồng ý với các quy định giám sát nêu trên.</label>
      <div class="modal-actions"><button class="btn btn-light" data-ex="cancel">Quay lại</button><button class="btn btn-primary" id="exGo" data-ex="begin" disabled>Bắt đầu làm bài</button></div>
    </div></div>`);
}
function exRun(){
  const items=ex.order.map((qid,i)=>{
    const q=EXAM.qs.find(z=>z.id===qid), oo=ex.opts[qid];
    return `<section class="ex-q"><div class="ex-qh"><span class="q-no">Câu ${i+1}</span><span>${esc(q.q)}</span></div>${oo.map((oi,k)=>`<label class="ex-opt"><input type="radio" name="${qid}" value="${oi}" ${ex.ans[qid]===oi?"checked":""}><span class="ex-key">${"ABCD"[k]}</span>${esc(q.o[oi])}</label>`).join("")}</section>`;
  }).join("");
  exShell(`<div class="ex-bar"><span class="ttl">${esc(EXAM.title)}</span><span>Đã trả lời <b id="exAns">0</b>/${EXAM.qs.length}</span><span>Cảnh báo <b id="exWarn">0</b>/${ex.maxWarn}</span><span class="ex-time" id="exTime">--:--</span></div>
    <div class="ex-alert hidden" id="exAlert"></div>
    <div class="ex-card">${ex.needFS===false&&ex.fsTried?'<div class="ex-note">Thiết bị/trình duyệt không bật được toàn màn hình — hệ thống vẫn giám sát việc chuyển tab và các thao tác khác.</div>':""}${items}
      <div class="ex-submit"><span class="mini-note" id="exSubHint">Kiểm tra kỹ trước khi nộp.</span><button class="btn btn-primary" data-ex="submit" id="exSubmit">Nộp bài</button></div></div>
    <div class="ex-block hidden" id="exBlock"><div class="box"><h2>Bạn đã thoát toàn màn hình</h2><p>Đồng hồ vẫn đang chạy và hành vi này đã được ghi nhận. Hãy quay lại chế độ toàn màn hình để tiếp tục làm bài.</p><button class="btn btn-primary" data-ex="fsback">Quay lại làm bài</button></div></div>`);
  exBar();
}
function exBar(){
  if(!ex)return;
  const set=(id,t)=>{const el=document.getElementById(id);if(el)el.textContent=t;};
  set("exAns",Object.keys(ex.ans).length); set("exWarn",ex.weight);
  const left=ex.end-Date.now(); set("exTime",mmss(left));
  const t=document.getElementById("exTime"); if(t)t.classList.toggle("low",left<60000);
}
let exFlashT=null;
function exFlash(msg){
  const el=document.getElementById("exAlert"); if(!el)return;
  el.textContent="⚠ "+msg+" — đã được ghi nhận ("+ex.weight+"/"+ex.maxWarn+")"; el.classList.remove("hidden");
  clearTimeout(exFlashT); exFlashT=setTimeout(()=>el.classList.add("hidden"),4500);
}
function exViolate(type,msg,sev){
  if(!ex||ex.done)return;
  const now=Date.now(); if(exLast[type]&&now-exLast[type]<1500)return; exLast[type]=now;
  ex.viol.push({t:now-ex.start,type,msg,sev}); ex.weight+=V_SEV[sev]; exPersist(); exBar(); exFlash(msg);
  if(ex.weight>=ex.maxWarn)exFinish("auto");
}
function exFS(){const el=document.documentElement;return el.requestFullscreen?el.requestFullscreen().then(()=>true).catch(()=>false):Promise.resolve(false);}
function exAttach(){
  exH.vis=()=>{if(document.hidden){exLastVis=Date.now();exViolate("tab","Rời khỏi tab / cửa sổ làm bài","high");}};
  exH.blur=()=>{setTimeout(()=>{if(ex&&!document.hidden&&!document.hasFocus()&&Date.now()-exLastVis>900)exViolate("blur","Cửa sổ làm bài mất tiêu điểm","low");},250);};
  exH.fs=()=>{if(!ex)return;const lost=!!ex.needFS&&!document.fullscreenElement;if(lost)exViolate("fs","Thoát chế độ toàn màn hình","high");const b=document.getElementById("exBlock");if(b)b.classList.toggle("hidden",!lost);};
  exH.block=e=>{e.preventDefault();exViolate(e.type,{copy:"Cố sao chép nội dung",cut:"Cố cắt nội dung",paste:"Cố dán nội dung",contextmenu:"Bấm chuột phải",dragstart:"Cố kéo thả nội dung"}[e.type],"low");};
  exH.key=e=>{
    const k=(e.key||"").toLowerCase(), c=e.ctrlKey||e.metaKey;
    if(e.key==="F12"||(c&&e.shiftKey&&["i","j","c"].includes(k))){e.preventDefault();exViolate("devtools","Cố mở công cụ nhà phát triển","high");}
    else if(c&&["c","v","x","a","u","s","p"].includes(k)){e.preventDefault();exViolate("key-"+k,"Dùng phím tắt bị cấm (Ctrl+"+k.toUpperCase()+")","low");}
    else if(e.key==="PrintScreen"){exViolate("shot","Bấm PrintScreen","low");try{navigator.clipboard.writeText("");}catch(_){}}
  };
  exH.unload=e=>{e.preventDefault();e.returnValue="";};
  document.addEventListener("visibilitychange",exH.vis); addEventListener("blur",exH.blur);
  document.addEventListener("fullscreenchange",exH.fs);
  ["copy","cut","paste","contextmenu","dragstart"].forEach(t=>document.addEventListener(t,exH.block));
  document.addEventListener("keydown",exH.key,true); addEventListener("beforeunload",exH.unload);
  exLastTick=Date.now(); exTimer=setInterval(exTick,500);
}
function exDetach(){
  clearInterval(exTimer);
  document.removeEventListener("visibilitychange",exH.vis); removeEventListener("blur",exH.blur);
  document.removeEventListener("fullscreenchange",exH.fs);
  ["copy","cut","paste","contextmenu","dragstart"].forEach(t=>document.removeEventListener(t,exH.block));
  document.removeEventListener("keydown",exH.key,true); removeEventListener("beforeunload",exH.unload);
}
function exTick(){
  if(!ex)return; const now=Date.now();
  if(now<exLastTick-2000)exViolate("clock","Phát hiện thay đổi đồng hồ hệ thống","high");
  exLastTick=now;
  if((Math.abs(outerWidth-innerWidth)>200||Math.abs(outerHeight-innerHeight)>260)&&now-exLastDev>15000){exLastDev=now;exViolate("devtools2","Phát hiện cửa sổ công cụ nhà phát triển","high");}
  exBar(); if(now>=ex.end)exFinish("time");
}
function exStart(){
  const se=getSession(), cfg=state.examCfg;
  if(!se||se.role!=="hs")return;
  if(!cfg.open){toast("Kỳ thi hiện chưa mở.");return;}
  if(state.examResults.some(r=>r.uid===se.id)){toast("Bạn đã hoàn thành bài kiểm tra này.");return;}
  document.body.classList.add("exam-on"); exIntro();
}
function exBegin(){
  const se=getSession(), cfg=state.examCfg, u=state.users.find(x=>x.id===se.id)||{};
  const r=rng(Date.now()^hashStr(se.id));
  const order=shuf(EXAM.qs.map(q=>q.id),r), opts={};
  EXAM.qs.forEach(q=>{opts[q.id]=shuf([0,1,2,3],r);});
  ex={uid:se.id,name:se.name,cls:u.cls||"",start:Date.now(),end:Date.now()+cfg.minutes*60000,minutes:cfg.minutes,maxWarn:cfg.maxWarn,order,opts,ans:{},viol:[],weight:0,needFS:false,fsTried:false};
  exPersist(); addLog(`${se.name} bắt đầu bài kiểm tra có giám sát.`);
  exAttach(); exRun();
  exFS().then(ok=>{if(!ex)return;ex.needFS=ok;ex.fsTried=true;exPersist();if(!ok)exRun();});
}
function exFinish(reason){
  if(!ex||ex.done)return; ex.done=true;
  const total=EXAM.qs.length; let correct=0; EXAM.qs.forEach(q=>{if(ex.ans[q.id]===q.a)correct++;});
  const res={id:"r_"+Date.now(),uid:ex.uid,name:ex.name,cls:ex.cls,at:new Date().toISOString().slice(0,10),dur:Math.min(Date.now(),ex.end)-ex.start,score:Math.round(correct/total*100)/10,correct,total,ans:ex.ans,viol:ex.viol,weight:ex.weight,reason,status:ex.weight>=ex.maxWarn?"review":"ok"};
  state.examResults=state.examResults.filter(r=>r.uid!==ex.uid); state.examResults.push(res); save();
  addLog(`${ex.name} nộp bài kiểm tra (${res.score.toFixed(1)} điểm, ${res.viol.length} vi phạm${reason==="auto"?", tự động nộp do vượt ngưỡng":""}).`);
  exDetach(); try{localStorage.removeItem(EXAM_KEY);}catch(_){}
  if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(()=>{});
  ex=null; exDone(res,reason);
}
function exDone(r,reason){
  const msg=reason==="auto"?"Bài đã được tự động nộp vì số cảnh báo đạt ngưỡng. Giáo viên sẽ xem xét các ghi nhận."
    :reason==="time"?"Hết giờ — bài đã được nộp tự động.":"Bài làm đã được nộp.";
  exShell(`<div class="ex-card" style="text-align:center;padding-top:40px"><p class="overline" style="justify-content:center">Đã nộp bài</p>
    <div class="ex-score">${r.score.toFixed(1)}<span style="font-size:1.2rem;color:var(--muted)"> / 10</span></div>
    <p class="psub" style="margin-top:8px">${r.correct}/${r.total} câu đúng · Thời gian ${mmss(r.dur)}</p>
    <div class="panel" style="text-align:left"><p style="font-family:var(--sans);font-size:.88rem;margin:0 0 6px">${msg}</p>
    <p class="mini-note" style="margin:0">Số lần bị ghi nhận: ${r.viol.length} · Trạng thái: ${statusBadge(r.status)}</p></div>
    <button class="btn btn-primary" data-ex="close">Đóng</button></div>`);
}
function exClose(){
  exHost().innerHTML=""; document.body.classList.remove("exam-on");
  const h=location.hash; if(h==="#hoc-sinh"||h==="#giao-vien")renderWorkspace();
}
function exResumeCheck(){
  let raw=null; try{raw=localStorage.getItem(EXAM_KEY);}catch(_){}
  if(!raw)return; const se=getSession(); let a; try{a=JSON.parse(raw);}catch(_){return;}
  if(!a||!se||se.id!==a.uid)return;
  ex=a; document.body.classList.add("exam-on");
  if(Date.now()>=ex.end){exViolate0("Tải lại / rời trang giữa chừng");exFinish("time");return;}
  exShell(`<div class="ex-card" style="padding-top:50px"><div class="panel"><h2>Bạn đang có bài kiểm tra chưa nộp</h2>
    <p class="psub">Việc tải lại hoặc rời trang giữa chừng sẽ được ghi nhận. Đồng hồ vẫn chạy: còn <b>${mmss(ex.end-Date.now())}</b>.</p>
    <button class="btn btn-primary" data-ex="resume">Tiếp tục làm bài</button></div></div>`);
}
function exViolate0(msg){ex.viol.push({t:Date.now()-ex.start,type:"reload",msg,sev:"high"});ex.weight+=1;}
function exCsv(){
  const rows=[["Học sinh","Lớp","Điểm","Thời gian","Số vi phạm","Điểm cảnh báo","Mức rủi ro","Trạng thái"]];
  state.examResults.forEach(r=>rows.push([r.name,r.cls||"",r.score.toFixed(1),mmss(r.dur),r.viol.length,r.weight,riskOf(r.weight)[0],r.status==="void"?"Đã huỷ":r.status==="review"?"Cần xem xét":"Hợp lệ"]));
  const csv="\uFEFF"+rows.map(r=>r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(",")).join("\n");
  const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
  a.download="bao-cao-giam-sat-thi.csv"; document.body.appendChild(a); a.click(); a.remove(); toast("Đã xuất báo cáo giám sát.");
}
document.addEventListener("change",e=>{
  if(e.target.id==="exAgree"){const g=document.getElementById("exGo");if(g)g.disabled=!e.target.checked;return;}
  if(ex&&e.target.matches('#examHost input[type="radio"]')){ex.ans[e.target.name]=Number(e.target.value);exPersist();exBar();}
});
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-ex]"); if(!b)return;
  const a=b.dataset.ex, se=getSession();
  if(a==="start"){exStart();return;}
  if(a==="cancel"){exClose();return;}
  if(a==="begin"){const g=document.getElementById("exAgree");if(g&&g.checked)exBegin();return;}
  if(a==="fsback"){exFS();return;}
  if(a==="close"){exClose();return;}
  if(a==="resume"&&ex){
    exViolate("reload","Tải lại / rời trang giữa chừng","high"); if(!ex)return;
    exAttach(); exRun(); exFS().then(ok=>{if(ex){ex.needFS=ok;ex.fsTried=true;exPersist();if(!ok)exRun();}}); return;
  }
  if(a==="submit"){
    if(!exArm){exArm=true;b.textContent="Bấm lần nữa để nộp bài";const h=document.getElementById("exSubHint");if(h)h.textContent=EXAM.qs.length-Object.keys(ex.ans).length+" câu chưa trả lời.";setTimeout(()=>{exArm=false;const x=document.getElementById("exSubmit");if(x)x.textContent="Nộp bài";},4000);return;}
    exArm=false; exFinish("manual"); return;
  }
  /* giáo viên */
  if(!se||se.role!=="gv")return;
  if(a==="detail"){exDetail=exDetail===b.dataset.id?null:b.dataset.id;renderWorkspace();return;}
  if(a==="csv"){exCsv();return;}
  if(a==="save-cfg"){
    const m=Number($("#exCfgMin").value), w=Number($("#exCfgWarn").value);
    if(!(m>=5&&m<=60)||!(w>=1&&w<=10)){toast("Thời gian 5–60 phút, cảnh báo 1–10 điểm.");return;}
    state.examCfg={open:$("#exCfgOpen").checked,minutes:m,maxWarn:w}; save();
    addLog(`${se.name} cập nhật cài đặt kỳ thi (${m} phút, ngưỡng ${w}).`); toast("Đã lưu cài đặt kỳ thi."); renderWorkspace(); return;
  }
  const r=state.examResults.find(x=>x.id===b.dataset.id); if(!r)return;
  if(a==="approve"){r.status="ok";addLog(`${se.name} công nhận kết quả thi của ${r.name}.`);toast("Đã công nhận kết quả.");}
  if(a==="void"){r.status="void";addLog(`${se.name} huỷ kết quả thi của ${r.name}.`);toast("Đã huỷ kết quả.");}
  if(a==="retake"){state.examResults=state.examResults.filter(x=>x.id!==r.id);exDetail=null;addLog(`${se.name} cho ${r.name} thi lại.`);toast("Đã mở lượt thi lại.");}
  save(); renderWorkspace();
});
setTimeout(exResumeCheck,0);

/* ===== Hiệu ứng bổ sung ===== */
(function(){
  const box=document.getElementById("ambient");
  if(box){
    ["b1","b2","b3"].forEach(c=>{const d=document.createElement("div");d.className="blob "+c;box.prepend(d);});
    for(let i=0;i<24;i++){
      const d=document.createElement("i"); d.className="mote";
      const sz=5+Math.random()*12; d.style.width=d.style.height=sz+"px";
      d.style.left=(Math.random()*100)+"%";
      d.style.animationDuration=(12+Math.random()*16)+"s";
      d.style.animationDelay=(-Math.random()*26)+"s";
      box.appendChild(d);
    }
  }
  const bar=document.getElementById("progress");
  const upd=()=>{const h=document.documentElement;const m=h.scrollHeight-h.clientHeight;bar.style.width=(m>0?h.scrollTop/m*100:0)+"%";};
  addEventListener("scroll",upd,{passive:true}); upd();
  if(matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  let last=0;
  addEventListener("mousemove",e=>{
    const t=performance.now(); if(t-last<45) return; last=t;
    const d=document.createElement("i"); d.className="trail";
    d.style.left=e.clientX+"px"; d.style.top=e.clientY+"px";
    document.body.appendChild(d); setTimeout(()=>d.remove(),800);
  });
  addEventListener("click",e=>{
    const cols=["#FFD36A","#F2842C","#D8392B","#F6E3A1","#7FD1E8"];
    for(let i=0;i<14;i++){
      const d=document.createElement("i"); d.className="burst";
      const a=Math.PI*2*i/14, r=36+Math.random()*34;
      d.style.left=e.clientX+"px"; d.style.top=e.clientY+"px";
      d.style.background=cols[i%cols.length];
      d.style.setProperty("--dx",Math.cos(a)*r+"px"); d.style.setProperty("--dy",Math.sin(a)*r+"px");
      document.body.appendChild(d); setTimeout(()=>d.remove(),800);
    }
  });
})();
boot();

const baseLesson=renderLesson;
renderLesson=function(slug){
  baseLesson(slug);
  const at=$("#lb-ghi-nho"); if(!at||!SCENES[slug]) return;
  at.insertAdjacentHTML("beforebegin",`<section class="lesson-block"><h2>Sơ đồ diễn biến</h2><div id="scBox"></div></section>
    <section class="lesson-block ${MORE[slug]?"":"hidden"}"><h2>Tìm hiểu sâu hơn</h2>${(MORE[slug]||[]).map(m=>`<h3 class="more-h">${m[0]}</h3><p>${m[1]}</p>`).join("")}</section>`);
  mountScene($("#scBox"),slug);
};


route();
