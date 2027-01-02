/* Trang kiểm duyệt nằm trong trang chủ */
(function(){
  const page = document.querySelector("#modPage");
  const link = document.querySelector("#modLink");
  if(!page || !link) return;
  let hidden = [];
  function close(){
    if(page.hidden) return;
    page.hidden = true;
    hidden.forEach(el => el.hidden = false);
  }
  link.addEventListener("click", () => {
    if(!page.hidden) return;
    hidden = [...document.querySelectorAll("#homePage, #appView")].filter(el => !el.hidden);
    hidden.forEach(el => el.hidden = true);
    page.hidden = false;
    const band = page.querySelector(".dash-band"), drum = document.querySelector(".drum");
    if(band && drum && !band.querySelector(".drum")) band.prepend(drum.cloneNode(true));
    window.scrollTo(0, 0);
  });
  document.addEventListener("click", e => {
    const a = e.target.closest("a, [data-action]");
    if(a && a !== link) close();
  }, true);
  window.addEventListener("hashchange", close);
})();
