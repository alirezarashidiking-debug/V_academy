import "./firebase-sync.js";
const destination=encodeURIComponent(location.pathname.split("/").pop()+location.search);
let logoutControl;
window.addEventListener("va-auth-state",event=>{
  const user=event.detail?.user;
  if(!user||user.isAnonymous){location.replace(`auth.html?next=${destination}`);return;}
  if(!logoutControl){logoutControl=document.createElement("button");logoutControl.type="button";logoutControl.textContent="خروج از حساب";logoutControl.setAttribute("aria-label","خروج از حساب کاربری");logoutControl.style.cssText="position:fixed;z-index:60;bottom:14px;left:14px;padding:10px 15px;border:1px solid #536a88;border-radius:12px;background:#07152b;color:#eaf5ff;font:12px Tahoma;cursor:pointer;box-shadow:0 4px 16px #0005";logoutControl.addEventListener("click",async()=>{try{await window.VACloud.studentLogout();location.replace("auth.html");}catch(e){alert("خروج انجام نشد: "+(e.message||""));}});document.body.append(logoutControl);}
});
