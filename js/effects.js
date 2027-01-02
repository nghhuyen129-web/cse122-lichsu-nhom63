/* ===== Họa tiết: trống đồng ===== */
(function(){
  const spots=document.querySelectorAll(".dash-band"); if(!spots.length) return;
  const ring=(r,w,dash="")=>`<circle r="${r}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
  const around=(n,el)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${i*360/n})">${el}</g>`).join("");
  spots.forEach(s=>s.insertAdjacentHTML("afterbegin",`<svg class="drum" viewBox="-200 -200 400 400" aria-hidden="true" fill="none" stroke="currentColor">
    ${ring(196,3)}${ring(184,10,"2 6")}${ring(170,1.5)}${ring(128,1.5)}${ring(96,8,"1 5")}${ring(82,1.5)}${ring(54,1.5)}
    ${around(16,'<path d="M-14 -148q14 -14 30 -4l14 -6-8 11q-8 14-26 8l-18 5z" fill="currentColor" stroke="none"/>')}
    ${around(24,'<path d="M0 -126l10 24h-20z"/>')}
    ${around(14,'<path d="M-9 -20L0 -78L9 -20z" fill="currentColor"/>')}
    <circle r="22" fill="currentColor"/></svg>`));
})();

/* ===== Hiệu ứng nổi bật ===== */
(function(){
  const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let on=!still;
  const layer=document.createElement("div"); layer.className="fx-layer"; layer.setAttribute("aria-hidden","true");
  document.body.appendChild(layer);
  const rnd=(a,b)=>a+Math.random()*(b-a);
  function petals(){
    layer.innerHTML="";
    if(!on) return;
    for(let i=0;i<22;i++){
      const s=document.createElement("span"); s.className=i%3?"petal":"petal star"; if(!(i%3)) s.textContent="✦";
      s.style.cssText=`left:${rnd(0,100)}%;animation-duration:${rnd(8,16)}s;animation-delay:-${rnd(0,16)}s;scale:${rnd(.6,1.4)}`;
      layer.appendChild(s);
    }
  }
  function burst(x,y,n){
    if(!on) return;
    const colors=["#d4a017","#c0392b","#ff7a59","#2f8f5b","#f4c542"];
    for(let i=0;i<n;i++){
      const d=document.createElement("i"); d.className="spark";
      d.style.cssText=`left:${x}px;top:${y}px;background:${colors[i%colors.length]}`;
      document.body.appendChild(d);
      const a=i/n*6.283, r=rnd(50,n*3.5);
      d.animate([{transform:"translate(0,0) scale(1.3)",opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r+60}px) scale(0)`,opacity:0}],
        {duration:rnd(700,1200),easing:"cubic-bezier(.1,.8,.3,1)"}).onfinish=()=>d.remove();
    }
  }
  document.addEventListener("click",e=>{
    const b=e.target.closest("button, .btn"); if(!b) return;
    const x=e.clientX, y=e.clientY;
    setTimeout(()=>{
      if(b.classList.contains("gm-ok") && !b.classList.contains("gm-no")){ burst(x,y,40); burst(innerWidth*.25,innerHeight*.35,36); burst(innerWidth*.75,innerHeight*.3,36); }
      else burst(x,y,10);
    },0);
  },true);
  const cards=".kpi, .pending-card, .state-box";
  const seen=new IntersectionObserver(list=>list.forEach((x,i)=>{
    if(!x.isIntersecting) return;
    seen.unobserve(x.target);
    if(on) x.target.animate([{opacity:0,translate:"0 50px",scale:".9"},{opacity:1,translate:"0 0",scale:"1"}],{duration:650,delay:(i%4)*110,easing:"cubic-bezier(.2,1.4,.4,1)",fill:"backwards"});
  }),{threshold:.15});
  document.querySelectorAll(cards).forEach(c=>{
    seen.observe(c);
    c.addEventListener("pointermove",e=>{
      if(!on||e.pointerType!=="mouse") return;
      const r=c.getBoundingClientRect(), px=(e.clientX-r.left)/r.width-.5, py=(e.clientY-r.top)/r.height-.5;
      c.style.transform=`perspective(700px) rotateX(${-py*12}deg) rotateY(${px*12}deg) translateY(-6px)`;
    });
    c.addEventListener("pointerleave",()=>c.style.transform="");
  });
  const t=document.createElement("button"); t.type="button"; t.className="btn btn-light small fx-toggle";
  const label=()=>{ t.textContent=on?"✨ Tắt hiệu ứng":"✨ Bật hiệu ứng"; document.body.classList.toggle("fx-on",on); };
  t.onclick=()=>{ on=!on; label(); petals(); };
  document.body.appendChild(t); label(); petals();
})();

