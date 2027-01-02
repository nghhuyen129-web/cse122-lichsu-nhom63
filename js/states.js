/* Trang quản lý tài khoản: tìm kiếm, trạng thái Rỗng và Thành công */
(function(){
  const view = document.querySelector("#appView");
  if(!view) return;
  let keyword = "", note = "";
  const plain = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");
  function filter(){
    let count = 0;
    view.querySelectorAll("tbody tr").forEach(tr => {
      const ok = plain(tr.textContent).includes(plain(keyword));
      tr.hidden = !ok;
      if(ok) count++;
    });
    const msg = view.querySelector(".live-state");
    const text = count ? note : "Rỗng: Không tìm thấy tài khoản nào.";
    const cls = "live-state " + (count ? "is-success" : "is-empty");
    if(msg.textContent !== text) msg.textContent = text;
    if(msg.className !== cls) msg.className = cls;
    msg.hidden = !text;
  }
  function setup(){
    const table = view.querySelector("table");
    const title = [...view.querySelectorAll("h2")].some(h => h.textContent.includes("Quản lý người dùng"));
    if(!table || !title) return;
    if(!view.querySelector(".live-search")){
      table.insertAdjacentHTML("beforebegin", '<input type="search" class="live-search" aria-label="Tìm tài khoản" placeholder="Tìm tài khoản theo tên..."><p class="live-state" role="status" hidden></p>');
      const input = view.querySelector(".live-search");
      input.value = keyword;
      input.addEventListener("input", () => { keyword = input.value.trim(); note = ""; filter(); });
    }
    filter();
  }
  view.addEventListener("click", e => {
    const b = e.target.closest("button");
    if(!b) return;
    const label = b.textContent.trim();
    if(label === "Khoá" || label === "Mở khoá"){
      note = label === "Khoá" ? "Thành công: Đã khoá tài khoản." : "Thành công: Đã mở khoá tài khoản.";
      setTimeout(setup, 100);
    }
  }, true);
  new MutationObserver(setup).observe(view, {childList:true, subtree:true});
  setup();
})();
