/* ===== Trò chơi kiếm điểm cộng (đáp án đúng viết đầu tiên, được xáo trộn khi hiện) ===== */
const GAME_Q=`Hai Bà Trưng dựng cờ khởi nghĩa ở đâu?|Hát Môn|Cổ Loa|Lam Sơn|Hoa Lư
Khởi nghĩa Hai Bà Trưng chống triều đại nào?|Đông Hán|Đường|Tống|Minh
Ai được cử sang đàn áp Hai Bà Trưng?|Mã Viện|Thoát Hoan|Liễu Thăng|Tôn Sĩ Nghị
Ngô Quyền đánh quân nào năm 938?|Nam Hán|Tống|Nguyên|Minh
Ngô Quyền dùng cách đánh nổi bật nào?|Cọc ngầm kết hợp thuỷ triều|Hoả công trên núi|Vây thành dài ngày|Dùng tượng binh
Ngô Quyền đóng đô ở đâu?|Cổ Loa|Thăng Long|Huế|Mê Linh
Ai chỉ huy trận trên sông Như Nguyệt?|Lý Thường Kiệt|Trần Quốc Tuấn|Lê Hoàn|Lê Lợi
Trận Như Nguyệt diễn ra năm nào?|1077|981|1010|1288
Trước khi lập phòng tuyến, quân Lý đánh thành nào?|Ung Châu|Đông Quan|Xương Giang|Tây Đô
Trần Quốc Tuấn là tác giả của tác phẩm nào?|Hịch tướng sĩ|Bình Ngô đại cáo|Chiếu dời đô|Tuyên ngôn Độc lập
Hội nghị nào hỏi ý kiến các bô lão?|Diên Hồng|Bình Than|Tân Trào|Lũng Nhai
Ai chỉ huy đánh đoàn thuyền lương ở Vân Đồn?|Trần Khánh Dư|Trần Bình Trọng|Lê Lai|Phạm Ngũ Lão
Ai cải trang làm Lê Lợi để giải vây?|Lê Lai|Nguyễn Trãi|Nguyễn Chích|Trần Nguyên Hãn
Tướng Minh nào tử trận ở Chi Lăng?|Liễu Thăng|Vương Thông|Mộc Thạnh|Mã Kỳ
Lê Lợi lên ngôi năm nào?|1428|1418|1407|1527
Quang Trung đại phá quân nào?|Thanh|Xiêm|Minh|Nguyên
Chiến thắng Ngọc Hồi – Đống Đa vào dịp nào?|Tết Kỷ Dậu 1789|Tết Mậu Thân 1968|Trung thu 1785|Tết Nhâm Tuất 1802
Trước khi ra Bắc, Nguyễn Huệ lấy niên hiệu gì?|Quang Trung|Gia Long|Thái Đức|Minh Mạng
Hà Nội giành chính quyền ngày nào năm 1945?|19/8|2/9|23/8|25/8
Vua Bảo Đại thoái vị ngày nào?|30/8/1945|9/3/1945|2/9/1945|19/12/1946
Nhật đảo chính Pháp ngày nào?|9/3/1945|13/8/1945|19/8/1945|22/12/1944
Chiến dịch Điện Biên Phủ kết thúc ngày nào?|7/5/1954|13/3/1954|21/7/1954|30/4/1975
Ai là Tư lệnh chiến dịch Điện Biên Phủ?|Võ Nguyên Giáp|Văn Tiến Dũng|Nguyễn Chí Thanh|Hoàng Văn Thái
Ai lấy thân mình lấp lỗ châu mai?|Phan Đình Giót|Tô Vĩnh Diện|Bế Văn Đàn|La Văn Cầu`.split("\n").map(s=>s.split("|"));
const shuffle=a=>{ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const bonus=uid=>Object.values((state.game||{})[uid]||{}).reduce((n,v)=>n+v,0);

function openGame(){
  if(document.querySelector(".ex-wrap")) return;
  const se=getSession(), isHs=!!se&&se.role==="hs";
  const ranks=state.users.filter(u=>u.role==="hs").map(u=>[u.name,bonus(u.id)]).sort((a,b)=>b[1]-a[1]);
  openModal(`<h3>Đố vui lịch sử</h3>
    <p class="csub">${isHs?`Điểm cộng của em: <b>${bonus(se.id)}</b>. Câu đúng ngay lần gặp đầu tiên được 1 điểm.`:"Chơi thử. Chỉ tài khoản học sinh đã đăng nhập mới được ghi điểm."}</p>
    <div id="gmBody"><button type="button" class="btn btn-primary" id="gmStart">Chơi 5 câu</button></div>
    ${se?`<details class="bk"><summary><b>Bảng điểm cộng</b></summary><ol>${ranks.map(r=>`<li>${esc(r[0])}: ${r[1]} điểm</li>`).join("")}</ol></details>`:""}
    <div class="modal-actions"><button type="button" class="btn btn-light small" data-close>Đóng</button></div>`, m=>{
    const body=m.querySelector("#gmBody");
    m.querySelector("#gmStart").onclick=()=>{
      const seen=isHs?((state.game||={})[se.id]||={}):{};
      const all=shuffle(GAME_Q.map((q,i)=>i));
      const round=all.filter(i=>!(i in seen)).concat(all.filter(i=>i in seen)).slice(0,5);
      let n=0, right=0;
      const ask=()=>{
        if(n>=round.length){
          body.innerHTML=`<p><b>Xong! Em đúng ${right}/5 câu.</b>${isHs?" Tổng điểm cộng: "+bonus(se.id)+".":""}</p><button type="button" class="btn btn-primary">Chơi tiếp</button>`;
          body.querySelector("button").onclick=()=>openGame(); return;
        }
        const id=round[n], q=GAME_Q[id];
        body.innerHTML=`<p><b>Câu ${n+1}/5:</b> ${q[0]}</p><div class="gm-opts">${shuffle(q.slice(1)).map(o=>`<button type="button" class="btn btn-light">${o}</button>`).join("")}</div><p class="gm-msg" aria-live="polite"></p>`;
        const btns=body.querySelectorAll(".gm-opts button");
        btns.forEach(b=>b.onclick=()=>{
          const ok=b.textContent===q[1], first=isHs&&!(id in seen);
          btns.forEach(x=>{ x.disabled=true; if(x.textContent===q[1]) x.classList.add("gm-ok"); });
          if(!ok) b.classList.add("gm-no"); else right++;
          if(first){ seen[id]=ok?1:0; save(); }
          body.querySelector(".gm-msg").textContent=ok?(first?"Đúng! +1 điểm cộng.":"Đúng rồi!"):"Chưa đúng. Đáp án: "+q[1];
          body.insertAdjacentHTML("beforeend",'<button type="button" class="btn btn-primary gm-next">Tiếp</button>');
          body.querySelector(".gm-next").onclick=()=>{ n++; ask(); };
        });
      };
      ask();
    };
  });
}

