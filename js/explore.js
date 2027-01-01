/* ===== Khám phá ===== */
const uidNow=()=>(getSession()||{}).id||"khach";
function onThisDay(){
  const now=new Date(), t=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  const ev=[[3,2,"Thành lập Đảng Cộng sản Việt Nam (1930)"],[13,3,"Mở màn chiến dịch Điện Biên Phủ (1954)"],[30,4,"Giải phóng miền Nam (1975)"],[7,5,"Chiến thắng Điện Biên Phủ (1954)"],[5,6,"Nguyễn Tất Thành ra đi tìm đường cứu nước (1911)"],[19,8,"Cách mạng tháng Tám thắng lợi ở Hà Nội (1945)"],[2,9,"Tuyên ngôn Độc lập (1945)"],[19,12,"Toàn quốc kháng chiến (1946)"],[27,1,"Ký Hiệp định Paris (1973)"]]
    .map(([d,m,n])=>{ let x=new Date(t.getFullYear(),m-1,d); if(x<t) x.setFullYear(x.getFullYear()+1); return {n,d,m,left:Math.round((x-t)/864e5)}; }).sort((a,b)=>a.left-b.left)[0];
  return `<b>${ev.left?`Còn ${ev.left} ngày đến ${ev.d}/${ev.m}`:"Ngày này năm xưa"}:</b> ${ev.n}`;
}
const FUN={
cmd(box){
  const Q=[["Địch có thuyền lớn, đang tiến vào cửa sông Bạch Đằng. Em bố trí trận địa thế nào?",["Đóng cọc ngầm, mai phục hai bên bờ","Dàn thuyền đánh trực diện ngoài biển"],"Ngô Quyền cho đóng cọc đầu bịt sắt và đặt phục binh."],
    ["Triều đang lên cao. Em làm gì?",["Cho thuyền nhẹ khiêu chiến rồi giả thua","Tổng tấn công ngay"],"Triều cao che kín cọc, thuận lợi để nhử địch vào sâu."],
    ["Triều bắt đầu rút. Lúc này em sẽ?",["Phản công từ nhiều phía","Rút hết quân về Cổ Loa"],"Cọc nhô lên làm thuyền lớn mắc kẹt, quân ta đánh ập vào."]];
  let i=0,s=0;
  const ask=()=>{
    if(i===3){ box.innerHTML=`<p><b>Em chọn giống Ngô Quyền ${s}/3 lần.</b></p><button type="button" class="btn btn-primary">Chỉ huy lại</button>`; box.querySelector("button").onclick=()=>FUN.cmd(box); return; }
    const q=Q[i];
    box.innerHTML=`<p><b>Năm 938, em là chỉ huy.</b> ${q[0]}</p><div class="gm-opts">${shuffle([...q[1]]).map(o=>`<button type="button" class="btn btn-light">${o}</button>`).join("")}</div>`;
    box.querySelectorAll(".gm-opts button").forEach(b=>b.onclick=()=>{
      const ok=b.textContent===q[1][0]; if(ok) s++;
      box.innerHTML=`<p><b>${ok?"Giống lịch sử!":"Khác lịch sử."}</b> ${q[2]}</p><button type="button" class="btn btn-primary">Tiếp</button>`;
      box.querySelector("button").onclick=()=>{ i++; ask(); };
    });
  };
  ask();
},
role(box){
  box.innerHTML=`<p>AI đóng vai, lời đáp là mô phỏng, không phải lời thật của nhân vật.</p>
    <form class="ai-form"><select aria-label="Nhân vật">${["Hai Bà Trưng","Ngô Quyền","Lý Thường Kiệt","Trần Hưng Đạo","Lê Lợi","Quang Trung"].map(n=>`<option>${n}</option>`).join("")}</select></form>
    <form class="ai-form" id="rlForm"><input aria-label="Câu hỏi" placeholder="Hỏi nhân vật điều em muốn biết" maxlength="300"><button class="btn btn-primary">Hỏi</button></form><div class="vz-story" aria-live="polite"></div>`;
  box.querySelector("#rlForm").addEventListener("submit",async e=>{
    e.preventDefault();
    const q=box.querySelector("input").value.trim(), who=box.querySelector("select").value, out=box.querySelector(".vz-story");
    if(!q) return; out.textContent="Đang trả lời…";
    try{
      const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-6",max_tokens:1000,messages:[{role:"user",content:`Hãy đóng vai ${who} để dạy sử cho học sinh, trả lời ngắn bằng tiếng Việt, đúng sự thật lịch sử, không bịa. Câu hỏi: ${q}`}]})});
      if(!r.ok) throw 0;
      out.textContent=(await r.json()).content.map(c=>c.text||"").join("");
    }catch(x){ out.textContent="Chế độ nhập vai cần kết nối AI, hiện chưa dùng được. "+localAnswer(who+" "+q); }
  });
},
order(box){
  const set=shuffle(BOOK.filter(b=>/^\d{3,4}$/.test(b[0]))).slice(0,5);
  const right=[...set].sort((a,b)=>a[0]-b[0]); let n=0, miss=0;
  box.innerHTML=`<p>Bấm các sự kiện theo thứ tự từ <b>sớm nhất đến muộn nhất</b>.</p><div class="gm-opts">${set.map(b=>`<button type="button" class="btn btn-light">${b[1]}</button>`).join("")}</div><p class="gm-msg" aria-live="polite"></p>`;
  const msg=box.querySelector(".gm-msg");
  box.querySelectorAll(".gm-opts button").forEach(b=>b.onclick=()=>{
    if(b.textContent!==right[n][1]){ miss++; msg.textContent="Chưa đúng, thử sự kiện khác."; return; }
    b.textContent=`${n+1}. ${right[n][1]} (${right[n][0]})`; b.disabled=true; b.classList.add("gm-ok"); n++; msg.textContent="Đúng!";
    if(n<5) return;
    const se=getSession(); let extra="";
    if(!miss&&se&&se.role==="hs"){ const g=((state.game||={})[se.id]||={}); if(!g.tl){ g.tl=1; save(); extra=" +1 điểm cộng."; } }
    msg.innerHTML=`Hoàn thành, sai ${miss} lần.${extra} <button type="button" class="linklike">Chơi lại</button>`;
    msg.querySelector("button").onclick=()=>FUN.order(box);
  });
},
card(box){
  const P=["Hai Bà Trưng","Ngô Quyền","Lý Thường Kiệt","Trần Hưng Đạo","Lê Lợi","Quang Trung","Hồ Chí Minh","Võ Nguyên Giáp"];
  const got=((state.cards||={})[uidNow()]||=[]);
  box.innerHTML=`<p>Đã sưu tập <b>${got.length}/8</b> thẻ${got.length===8?" 🏅 Huy hiệu Nhà sử học nhí!":". Bấm thẻ khoá và trả lời đúng để mở."}</p><div class="vz-cards">${P.map((n,i)=>`<button type="button" class="${got.includes(i)?"flip":""}">${got.includes(i)?"⭐ "+n:"🔒 Thẻ "+(i+1)}</button>`).join("")}</div><div id="cdQ"></div>`;
  box.querySelectorAll(".vz-cards button").forEach((b,i)=>b.onclick=()=>{
    if(got.includes(i)) return;
    const q=GAME_Q[i*3+(Math.random()*3|0)], a=box.querySelector("#cdQ");
    a.innerHTML=`<p><b>${q[0]}</b></p><div class="gm-opts">${shuffle(q.slice(1)).map(o=>`<button type="button" class="btn btn-light">${o}</button>`).join("")}</div>`;
    a.querySelectorAll("button").forEach(o=>o.onclick=()=>{
      if(o.textContent!==q[1]){ a.innerHTML="<p>Chưa đúng. Bấm vào thẻ để thử câu khác.</p>"; return; }
      got.push(i); save(); FUN.card(box);
    });
  });
},
map(box){
  const xy=(lat,lon)=>[((lon-102)*30+20).toFixed(0),((23.6-lat)*27+10).toFixed(0)];
  const line=[[22.4,102.2],[23.3,105.3],[21.5,108],[20.2,106.5],[18.8,105.7],[16.5,107.7],[15,109],[12.5,109.4],[10.4,107.3],[8.6,104.8],[10.4,104.5],[11.5,106],[14.5,107.5],[16.5,106.6],[19.5,104],[20.5,104.6]].map(c=>xy(...c)).join(" ");
  const P=[["Điện Biên Phủ",21.39,103.02,"Chiến thắng năm 1954. Nay thuộc tỉnh Điện Biên."],["Tân Trào",21.78,105.45,"Đại hội Quốc dân tháng 8/1945. Nay thuộc Tuyên Quang."],["Hà Nội",21.03,105.83,"Thăng Long dời đô 1010, Đống Đa 1789, Tuyên ngôn Độc lập 1945."],["Bạch Đằng",20.95,106.75,"Chiến thắng 938 và 1288. Vùng Hải Phòng – Quảng Ninh."],["Lam Sơn",19.93,105.45,"Khởi nghĩa Lam Sơn 1418. Nay thuộc Thanh Hoá."],["Huế",16.47,107.58,"Kinh đô nhà Nguyễn từ 1802."],["TP. Hồ Chí Minh",10.78,106.7,"Bến Nhà Rồng 1911 và ngày 30/4/1975."]];
  box.innerHTML=`<p>Chạm vào chấm đỏ. Bản đồ phác hoạ, không dùng để xác định biên giới, chưa vẽ biển đảo.</p><svg viewBox="0 0 250 440" class="vn"><polygon points="${line}" fill="#e3cf9d" stroke="#4E2E1B" stroke-width="2"/>${P.map((c,i)=>{const [x,y]=xy(c[1],c[2]);return `<g data-p="${i}" tabindex="0" role="button" aria-label="${c[0]}"><circle cx="${x}" cy="${y}" r="7" fill="#9C2F26"/></g>`}).join("")}</svg><div class="vz-story" aria-live="polite">Chọn một địa danh.</div>`;
  box.querySelectorAll("[data-p]").forEach(g=>g.onclick=()=>{ const c=P[g.dataset.p]; box.querySelector(".vz-story").innerHTML=`<b>${c[0]}</b><p>${c[3]}</p>`; });
}};
function openFun(){
  if(document.querySelector(".ex-wrap")) return;
  openModal(`<h3>Khám phá</h3><p class="csub">${onThisDay()}</p>
    <div class="vz-tabs">${[["cmd","⚔️ Em là chỉ huy"],["role","🗣️ Trò chuyện nhân vật"],["order","⏳ Xếp thời gian"],["card","🃏 Thẻ nhân vật"],["map","🗺️ Bản đồ"]].map(t=>`<button type="button" class="btn btn-light small" data-f="${t[0]}">${t[1]}</button>`).join("")}</div>
    <div id="funBody"></div><div class="modal-actions"><button type="button" class="btn btn-light small" data-close>Đóng</button></div>`, m=>{
    m.querySelector(".modal-card").classList.add("vz-card");
    const go=k=>{ m.querySelectorAll("[data-f]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.f===k)); FUN[k](m.querySelector("#funBody")); };
    m.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>go(b.dataset.f));
    go("cmd");
  });
}
$("#homeLessonGrid").insertAdjacentHTML("beforebegin",`<p class="vz-story">📅 ${onThisDay()}</p>`);

