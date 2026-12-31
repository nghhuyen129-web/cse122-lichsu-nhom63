/* ===== Trợ lý hỏi bài ===== */
const aiChat=[];
let aiBusy=false;
function plain(s){ return s.replace(/<[^>]+>/g,"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d"); }
function localAnswer(q){
  const docs=BOOK.map(b=>`${b[0]}: ${b[1]}. ${b[2]}`);
  Object.values(LESSONS).forEach(l=>{
    l.milestones.forEach(m=>docs.push(`${l.title}, ${m.d}: ${m.t}`));
    l.remember.forEach(r=>docs.push(`${l.title}: ${r.replace(/<[^>]+>/g,"")}`));
  });
  const skip="la gi nao khi nam cua va co trong ve ai cho em hoi the thang ngay dien ra".split(" ");
  const words=[...new Set(plain(q).split(/[^a-z0-9]+/).filter(w=>w.length>1&&!skip.includes(w)))];
  const hits=docs.map(d=>{
    const set=new Set(plain(d).split(/[^a-z0-9]+/));
    return [words.reduce((n,w)=>n+(set.has(w)?(/^\d{3,}$/.test(w)?3:1):0),0),d];
  }).filter(x=>x[0]>=2).sort((a,b)=>b[0]-a[0]).slice(0,3);
  return hits.length ? "Chưa kết nối được AI. Đây là các mục có thể liên quan trong tài liệu của trang:\n\n• "+hits.map(x=>x[1]).join("\n• ")
    : "Chưa kết nối được AI và mình không tìm thấy mục phù hợp. Em thử ghi rõ tên sự kiện hoặc năm, hoặc hỏi thầy cô nhé.";
}
async function askAI(q){
  try{
    const msgs=aiChat.slice(-7).map(m=>({role:m.role,content:m.text}));
    while(msgs.length&&msgs[0].role!=="user") msgs.shift();
    msgs[0]={role:"user",content:"Bạn là trợ lý môn Lịch sử cho học sinh phổ thông Việt Nam. Trả lời bằng tiếng Việt, ngắn gọn, dễ hiểu, văn bản thường. Nếu không chắc thì nói rõ. Với bài tập, gợi ý cách làm trước.\n\nCâu hỏi: "+msgs[0].content};
    const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({model:"claude-sonnet-4-6",max_tokens:1000,messages:msgs})});
    if(!r.ok) throw new Error(r.status);
    const d=await r.json();
    const t=d.content.map(c=>c.type==="text"?c.text:"").join("").trim();
    if(!t) throw new Error("empty");
    return t;
  }catch(e){ return localAnswer(q); }
}
function drawChat(){
  const log=$("#aiLog"); if(!log) return;
  log.innerHTML=(aiChat.length?aiChat:[{role:"assistant",text:"Chào em! Em muốn hỏi bài lịch sử nào?"}])
    .map(m=>`<div class="ai-msg ${m.role}">${esc(m.text)}</div>`).join("")+(aiBusy?'<div class="ai-msg assistant">Đang trả lời…</div>':"");
  log.scrollTop=log.scrollHeight;
}
function openAI(){
  if(document.querySelector(".ex-wrap")) return;
  openModal(`<h3>Hỏi bài lịch sử</h3><p class="csub">AI có thể trả lời sai, em nhớ đối chiếu với sách giáo khoa.</p>
    <div id="aiLog" aria-live="polite"></div>
    <form id="aiForm" class="ai-form"><input id="aiQ" aria-label="Câu hỏi" placeholder="Ví dụ: Vì sao Ngô Quyền thắng năm 938?" maxlength="500" autocomplete="off"><button class="btn btn-primary">Gửi</button></form>
    <div class="modal-actions"><button type="button" class="btn btn-light small" data-close>Đóng</button></div>`, m=>{
    drawChat();
    m.querySelector("#aiForm").addEventListener("submit", async e=>{
      e.preventDefault();
      const input=m.querySelector("#aiQ"), q=input.value.trim();
      if(!q||aiBusy) return;
      input.value=""; aiChat.push({role:"user",text:q}); aiBusy=true; drawChat();
      const a=await askAI(q);
      aiChat.push({role:"assistant",text:a}); aiBusy=false; drawChat();
    });
  });
}
document.body.insertAdjacentHTML("beforeend",'<button type="button" class="btn btn-primary ai-fab" data-action="open-ai">Hỏi bài AI</button>');

function isDemo(u){ return defaultState().users.some(d=>d.id===u.id); }
/* Một số khung xem trước chặn gửi biểu mẫu: tự phát sự kiện submit khi bấm nút hoặc nhấn Enter */
document.addEventListener("click", e=>{
  const b=e.target.closest('form button:not([type="button"])');
  if(!b) return;
  e.preventDefault();
  b.form.dispatchEvent(new Event("submit",{bubbles:true,cancelable:true}));
});

