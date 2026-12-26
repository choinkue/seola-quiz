/* 아빠 현황(dad.html)용 자동 기록: 구글 시트 웹앱으로 조용히 POST. 실패해도 localStorage 기록에는 영향 없음 */
const REPORT_URL="https://script.google.com/macros/s/AKfycbxmK0lwCy_wChantY4g7mjJ8H9kRVKZEUNcvBIEqNahWy1bybrqD_dx_ECwYGd8OWJcFA/exec";
function studyReport(p){
  try{
    const d=new Date(), pad=n=>String(n).padStart(2,"0");
    const payload={child:p.child||"설아", date:p.date||d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate()),
      subject:String(p.subject||""), unit:String(p.unit||""), score:+p.score||0, total:+p.total||0, xp:+p.xp||0,
      wrong:(Array.isArray(p.wrong)?p.wrong.join(" / "):String(p.wrong||"")).slice(0,1500), eval:String(p.eval||"")};
    fetch(REPORT_URL,{method:"POST",mode:"no-cors",keepalive:true,headers:{"Content-Type":"text/plain"},body:JSON.stringify(payload)}).catch(()=>{});
  }catch(e){}
}
