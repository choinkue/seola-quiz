/* 아빠 현황(dad.html)용 자동 기록: 구글 시트 웹앱으로 조용히 POST. 실패해도 localStorage 기록에는 영향 없음 */
const REPORT_URL="https://script.google.com/macros/s/AKfycbxmK0lwCy_wChantY4g7mjJ8H9kRVKZEUNcvBIEqNahWy1bybrqD_dx_ECwYGd8OWJcFA/exec";
function studyReport(p){
  try{ if(+p.total>0) goalAdd(p.child,+p.total) }catch(e){}
  try{
    const d=new Date(), pad=n=>String(n).padStart(2,"0");
    const payload={child:p.child||"설아", date:p.date||d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate()),
      subject:String(p.subject||""), unit:String(p.unit||""), score:+p.score||0, total:+p.total||0, xp:+p.xp||0,
      wrong:(Array.isArray(p.wrong)?p.wrong.join(" / "):String(p.wrong||"")).slice(0,1500), eval:String(p.eval||"")};
    fetch(REPORT_URL,{method:"POST",mode:"no-cors",keepalive:true,headers:{"Content-Type":"text/plain"},body:JSON.stringify(payload)}).catch(()=>{});
  }catch(e){}
}

/* 🎯 오늘 목표: 1세트 = 10문제, 기본 2세트. 아빠 관리자 화면에서 1~5세트로 바꿔요. */
function goalWho(c){return c==="설훈"||c==="seolhun"?"seolhun":"seola"}
function goalDate(){const d=new Date(),p=n=>String(n).padStart(2,"0");return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())}
function goalSets(c){let v=0;try{v=+localStorage.getItem(goalWho(c)+"_goal_sets")}catch(e){}return v>=1&&v<=5?Math.round(v):2}
function goalSetSets(c,n){try{localStorage.setItem(goalWho(c)+"_goal_sets",String(Math.min(5,Math.max(1,Math.round(+n)||2))))}catch(e){}}
function goalCount(c){try{const v=JSON.parse(localStorage.getItem(goalWho(c)+"_goal_day")||"null");return v&&v.date===goalDate()?+v.n||0:0}catch(e){return 0}}
function goalAdd(c,n){try{localStorage.setItem(goalWho(c)+"_goal_day",JSON.stringify({date:goalDate(),n:goalCount(c)+n}))}catch(e){}}
function goalHTML(c){
  const sets=goalSets(c),need=sets*10,n=goalCount(c),done=n>=need;
  return `<div class="tgoal${done?" done":""}"><div class="tg-h"><b>🎯 오늘 목표</b><span>${Math.min(n,need)} / ${need}문제 · ${sets}세트</span><button type="button" class="tg-set" data-goalset aria-label="목표 바꾸기 (아빠)">⚙️</button></div><div class="tg-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${need}" aria-valuenow="${Math.min(n,need)}"><i style="width:${Math.min(100,n/need*100)}%"></i></div>${done?`<div class="tg-badge">🏅 오늘 목표 달성! 참 잘했어요${n>need?` (+${n-need}문제 더!)`:""}</div>`:""}</div>`;
}
/* 아빠 관리자 화면용: 1~5세트 고르기 */
function goalPickHTML(c){const s=goalSets(c);return `<div class="tg-pick"><div>🎯 하루 목표 (1세트 = 10문제)</div><div>${[1,2,3,4,5].map(v=>`<button type="button" data-goaln="${v}" class="${v===s?"on":""}" aria-pressed="${v===s}">${v}세트</button>`).join("")}</div></div>`}
function goalPickWire(c,root){root.querySelectorAll("[data-goaln]").forEach(b=>b.onclick=()=>{goalSetSets(c,b.dataset.goaln);root.querySelectorAll("[data-goaln]").forEach(x=>{const on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)})})}
(function(){
  if(typeof document==="undefined"||!document.head) return;
  const s=document.createElement("style");
  s.textContent=`.tgoal{background:#fff;border:3px solid #ffd9a0;border-radius:20px;padding:8px 12px;margin:10px 0 0;color:#2b2a33;text-align:left}
  .tgoal.done{background:#fff7d6;border-color:#ffcf6e}
  .tgoal .tg-h{display:flex;align-items:center;gap:8px}.tgoal .tg-h b{font-size:17px;white-space:nowrap}.tgoal .tg-h span{flex:1;min-width:0;text-align:right;font-size:14px;color:#7a7584;white-space:nowrap}
  html body .tgoal .tg-set{flex:none;width:auto;margin:0;padding:2px 4px;font-size:15px;line-height:1.2;background:transparent;border:0;box-shadow:none}
  .tgoal .tg-bar{height:12px;border-radius:99px;background:#f1e8dc;overflow:hidden;margin-top:5px}.tgoal .tg-bar i{display:block;height:100%;background:linear-gradient(90deg,#ffd36e,#f07b3f)}
  .tgoal .tg-badge{margin-top:6px;text-align:center;font-weight:bold;font-size:16px;color:#8a5a00}
  .tg-pick{margin:10px 0;text-align:left;color:#2b2a33}.tg-pick>div:last-child{display:flex;gap:4px;margin-top:6px}
  html body .tg-pick button{flex:1;min-width:0;width:auto;margin:0;padding:9px 0;font-size:15px;border-radius:12px;background:#fff;color:#6b4f00;border:2px solid #f0bf2a;box-shadow:none}
  html body .tg-pick button.on{background:#ffd36e;font-weight:bold}`;
  document.head.appendChild(s);
})();
