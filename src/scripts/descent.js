// منطق التمرير: تقدّم التمرير (0 إلى 1) يحرّك الكاميرا داخل الرسم (viewBox)،
// ويغيّر لون السماء ومكان الشمس، ويُظهر العناوين ويحدّث عدّاد العمق.
(()=>{
const $=s=>document.querySelector(s),track=$("#track"),svg=$("#world");
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
/* مفاتيح الكاميرا: [تقدّم، x، y، ارتفاع، أدنى عرض] */
const KF=[[0,880,450,900,1000],[.16,1000,520,700,800],[.3,1130,650,340,420],[.4,1130,860,320,420],[.54,1130,1240,420,500],[.66,1130,1570,620,700],[.78,1050,1950,760,900],[.9,900,2250,820,1000],[1,800,2600,900,1000]];
const ss=t=>t*t*(3-2*t);
function cam(p){let i=0;while(i<KF.length-2&&p>KF[i+1][0])i++;const a=KF[i],b=KF[i+1],t=ss(Math.min(1,Math.max(0,(p-a[0])/(b[0]-a[0]))));return a.slice(1).map((v,j)=>v+(b[j+1]-v)*t)}
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),mix=(a,b,t)=>"#"+hex(a).map((v,i)=>Math.round(v+(hex(b)[i]-v)*t).toString(16).padStart(2,"0")).join("");
const par=[...svg.querySelectorAll("[data-k]")],sun=$("#sun"),s1=$("#s1"),s2=$("#s2"),win=$("#win"),chs=[...document.querySelectorAll(".ch")];
const chapNames=["01 · Dusk","02 · The cabin","03 · Beneath","04 · The hidden world"];
let target=0,cur=0;
function scroll(){const m=track.offsetHeight-innerHeight;target=Math.min(1,Math.max(0,scrollY/m))}
function draw(){
  const asp=innerWidth/innerHeight,[cx,cy,h0,mw]=cam(cur),w=Math.max(h0*asp,mw),h=w/asp;
  svg.setAttribute("viewBox",`${cx-w/2} ${cy-h/2} ${w} ${h}`);
  par.forEach(g=>{const k=+g.dataset.k,x=(cx-g.dataset.cx)*k,y=(cy-g.dataset.cy)*k;g.setAttribute("transform",`translate(${x.toFixed(1)} ${y.toFixed(1)})`)});
  const t=Math.min(1,cur/.42);
  s1.setAttribute("stop-color",mix("#5a3dd4","#1a1050",t));s2.setAttribute("stop-color",mix("#ff9a6b","#8a2a6a",t));
  sun.setAttribute("transform",`translate(0 ${(t*230).toFixed(1)})`);
  win.setAttribute("fill",mix("#ffc070","#fff0b0",t));
  chs.forEach(c=>{const [a,b,d,e]=c.dataset.r.split(",").map(Number);let o=cur<a||cur>e?0:cur<b?(cur-a)/(b-a):cur<=d?1:1-(cur-d)/(e-d);c.style.opacity=o.toFixed(2);c.style.transform=`translateY(${((1-o)*24).toFixed(0)}px)`;c.style.visibility=o>.01?"visible":"hidden"});
  const ci=cur<.19?0:cur<.4?1:cur<.8?2:3;$("#chap").textContent=chapNames[ci];
  $("#dep").textContent=Math.round(Math.max(0,cy-800)*.12)+" m";$("#dot").style.top=(cur*152)+"px";
  $("#hint").style.opacity=cur<.03?1:0;
}
function loop(){const d=target-cur;cur=reduce||Math.abs(d)<.0003?target:cur+d*.1;draw();requestAnimationFrame(loop)}
addEventListener("scroll",scroll,{passive:true});addEventListener("resize",scroll);scroll();cur=target;loop();
})();
