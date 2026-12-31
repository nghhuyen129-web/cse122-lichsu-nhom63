/* Mở đúng màn hình cho từng trang trong thư mục pages/ */
(function(){
  const page = document.body.dataset.page;
  if(!page) return;
  if(page === "auth"){ openLogin("hs"); return; }
  const isAdmin = () => (getSession()||{}).role === "qt";
  const showSection = () => {
    if(page !== "moderation" || !isAdmin()) return;
    const h = [...document.querySelectorAll("h2")].find(x => x.textContent.trim() === "Duyệt nội dung");
    if(h) h.scrollIntoView();
  };
  window.addEventListener("hashchange", () => setTimeout(showSection, 200));
  if(isAdmin()){ location.hash = "#quan-tri"; setTimeout(showSection, 200); }
  else openLogin("qt");
})();
