/* ===== Học sử qua hình ảnh ===== */
function openVisual(){
  openModal(`
    <h3>Học sử qua hình ảnh</h3>
    <div class="vz-tabs">${Object.values(LESSONS).map((l,i)=>`<button type="button" class="btn btn-light small" data-vz="${l.slug}">${l.year}: ${l.title}</button>`).join("")}</div>
    <div id="vzBody"></div>
    <div class="modal-actions"><button type="button" class="btn btn-light small" data-close>Đóng</button></div>`, m => {
    m.querySelector(".modal-card").classList.add("vz-card");
    const body=m.querySelector("#vzBody");
    function draw(slug){
      const L=LESSONS[slug], ms=L.milestones;
      m.querySelectorAll("[data-vz]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.vz===slug));
      const army=(n,label,color)=>`<div class="vz-army"><b>${label}: khoảng ${n.toLocaleString("vi-VN")} quân</b><div style="color:${color}">${"♟".repeat(Math.round(n/2000))}</div></div>`;
      body.innerHTML=`
        <h4>Sơ đồ diễn biến</h4><div id="vzScene"></div>
        <h4>Dòng chảy sự kiện (bấm vào từng mốc)</h4>
        <div class="vz-line">${ms.map((x,i)=>`<button type="button" data-i="${i}"><i>${i+1}</i>${x.d}</button>`).join("")}</div>
        <div class="vz-story" aria-live="polite"></div>
        ${slug==="dien-bien-phu"?`<h4>So sánh quân số (mỗi quân cờ ≈ 2.000 người)</h4>${army(49500,"Việt Nam","var(--red)")}${army(16200,"Pháp","var(--brown-soft)")}`:""}
        <h4>Thẻ ghi nhớ (bấm để lật)</h4>
        <div class="vz-cards">${L.remember.map((r,i)=>`<button type="button" data-r="${i}">Thẻ ${i+1}</button>`).join("")}</div>`;
      mountScene(body.querySelector("#vzScene"),slug);
      const story=body.querySelector(".vz-story"), dots=body.querySelectorAll("[data-i]");
      const show=i=>{
        dots.forEach((d,k)=>d.classList.toggle("on",k<=i));
        story.innerHTML=`<b>${ms[i].d}</b><p>${ms[i].t}</p>`;
      };
      dots.forEach(d=>d.onclick=()=>show(+d.dataset.i)); show(0);
      body.querySelectorAll("[data-r]").forEach(c=>c.onclick=()=>{
        const i=+c.dataset.r, open=c.classList.toggle("flip");
        c.innerHTML=open?L.remember[i]:"Thẻ "+(i+1);
      });
    }
    m.querySelectorAll("[data-vz]").forEach(b=>b.onclick=()=>draw(b.dataset.vz));
    draw(Object.keys(LESSONS)[0]);
  });
}

