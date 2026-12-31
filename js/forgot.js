/* ===== Quên mật khẩu (bản demo, không gửi email thật) ===== */
function openForgot(){
  let user=null, code="";
  openModal(`
    <h3>Lấy lại mật khẩu</h3>
    <p class="csub" id="fgHint">Nhập email bạn đã dùng để đăng ký.</p>
    <form id="fgForm" novalidate>
      <div class="field" id="fg1"><label for="fgEmail">Email</label><input id="fgEmail" type="email"></div>
      <div class="field hidden" id="fg2"><label for="fgCode">Mã xác nhận (6 số)</label><input id="fgCode" inputmode="numeric" maxlength="6"></div>
      <div class="hidden" id="fg3">
        <div class="field"><label for="fgP1">Mật khẩu mới</label><input id="fgP1" type="password" autocomplete="new-password"></div>
        <div class="field"><label for="fgP2">Nhập lại mật khẩu mới</label><input id="fgP2" type="password" autocomplete="new-password"></div>
      </div>
      <p class="err-msg" id="fgErr" role="alert"></p>
      <div class="modal-actions">
        <button type="button" class="btn btn-light small" data-action="open-login">Quay lại</button>
        <button type="submit" class="btn btn-primary" id="fgGo">Nhận mã</button>
      </div>
      <p class="login-note">Trong lúc chờ, <button type="button" class="linklike" data-action="open-visual">ôn sử qua hình ảnh</button> (không cần đăng nhập).</p>
    </form>`, m => {
    const q=s=>m.querySelector(s), err=q("#fgErr");
    let step=1;
    q("#fgForm").addEventListener("submit", e=>{
      e.preventDefault(); err.textContent="";
      if(step===1){
        const mail=q("#fgEmail").value.trim().toLowerCase();
        user=state.users.find(u=>u.email.toLowerCase()===mail);
        if(!user){ err.textContent="Không có tài khoản nào dùng email này."; return; }
        if(user.active===false){ err.textContent="Tài khoản đang bị khoá. Hãy liên hệ quản trị viên."; return; }
        code=String(Math.floor(100000+Math.random()*900000)); step=2;
        q("#fg1").classList.add("hidden"); q("#fg2").classList.remove("hidden");
        q("#fgHint").textContent="Bản demo chưa gửi email được. Mã của bạn là: "+code;
        q("#fgGo").textContent="Xác nhận mã";
      }else if(step===2){
        if(q("#fgCode").value.trim()!==code){ err.textContent="Mã chưa đúng. Hãy kiểm tra lại."; return; }
        step=3; q("#fg2").classList.add("hidden"); q("#fg3").classList.remove("hidden");
        q("#fgHint").textContent="Đặt mật khẩu mới, tối thiểu 6 ký tự.";
        q("#fgGo").textContent="Đổi mật khẩu";
      }else{
        const a=q("#fgP1").value, b=q("#fgP2").value;
        if(a.length<6){ err.textContent="Mật khẩu cần ít nhất 6 ký tự."; return; }
        if(a!==b){ err.textContent="Hai mật khẩu chưa khớp."; return; }
        user.pw=a; save(); addLog(`${user.name} đặt lại mật khẩu.`);
        const u=user; openLogin(u.role); 
        const pick=document.querySelector(`#loginOpts [data-pick="${u.id}"]`); if(pick) pick.click();
        document.querySelector("#loginPass").value="";
        toast("Đã đổi mật khẩu. Hãy đăng nhập lại.");
      }
    });
  });
}

