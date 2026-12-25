/* Premium: meal plans, progress tracker, certificates */
(function(){
function add(title,col){
  const i=page(title,col,()=>""),s=document.createElement("section");
  s.className="page";s.style.setProperty("--c",col);
  s.innerHTML="<div class='paper'><div></div><div class='num'>"+(i+1)+"</div></div>";book.appendChild(s);
  return {i,body:s.querySelector(".paper>div")};
}
const meal=add("Meal plans","#2b8a3e"),prog=add("My progress","#1971c2"),cert=add("My certificate","#e8590c");
const locked=(h,text)=>h+"<div class='box'><b>🔒 Premium</b><p>"+text+"</p></div><button class='btn gold' data-go='"+window.premiumPage+"'>Unlock Premium</button>";
const DAY=["Day 1","Day 2","Day 3","Day 4","Day 5","Day 6","Day 7"];
const FIELDS=[["kg","Weight (kg)"],["waist","Waist (cm)"],["push","Push-ups in a row"],["plank","Plank (seconds)"]];

function drawMeals(){
  const h="<h2>🍲 Meal plans</h2>",m=window.premiumMeals;
  if(!window.premiumOpen||!m){meal.body.innerHTML=locked(h,"Two weeks of Filipino meals with a shopping list.");return}
  meal.body.innerHTML=h+"<div class='box warn'>General ideas. Adjust portions to your hunger and activity. With allergies or a health condition, ask a doctor first.</div>"+
  m.map((w,n)=>"<h3>"+w.name+"</h3>"+w.days.map((d,j)=>"<details><summary>"+DAY[j]+"</summary><p>🌅 <b>Breakfast:</b> "+d.b+"</p><p>🍛 <b>Lunch:</b> "+d.l+"</p><p>🍌 <b>Snack:</b> "+d.s+"</p><p>🌙 <b>Dinner:</b> "+d.n+"</p></details>").join("")+"<button class='btn' data-mp='"+n+"'>🛒 Add this week to my shopping list</button>").join("");
}
function chart(list,k,label){
  const v=list.filter(x=>x[k]).slice(-12);if(!v.length)return "";
  const n=v.map(x=>+x[k]),lo=Math.min(...n),hi=Math.max(...n),span=hi-lo||1;
  const pt=(y,i)=>[20+(v.length<2?130:i*260/(v.length-1)),80-(y-lo)/span*60];
  return "<div class='box'><b>"+label+"</b>: "+n[n.length-1]+"<svg viewBox='0 0 300 95' width='100%' role='img' aria-label='"+label+" chart'><polyline fill='none' stroke='#d6336c' stroke-width='3' points='"+n.map(pt).join(" ")+"'/>"+n.map((y,i)=>{const p=pt(y,i);return "<circle cx='"+p[0]+"' cy='"+p[1]+"' r='4' fill='#5f3dc4'/>"}).join("")+"</svg><small>"+v[0].date+" to "+v[v.length-1].date+"</small></div>";
}
function drawProg(){
  const h="<h2>📈 My progress</h2>";
  if(!window.premiumOpen){prog.body.innerHTML=locked(h,"Save your numbers and watch your charts grow.");return}
  const list=load("track",[]);
  prog.body.innerHTML=h+"<p>Fill in any box, then save. Once a week is enough.</p>"+FIELDS.map(f=>"<label>"+f[1]+"<input id='tr-"+f[0]+"' type='number' inputmode='decimal' min='0'></label>").join("")+"<button class='btn gold' data-tr='save'>Save today</button>"+
  (FIELDS.map(f=>chart(list,f[0],f[1])).join("")||"<p class='src'>No numbers yet.</p>")+(list.length?"<button class='btn ghost2' data-tr='undo'>Delete last entry</button>":"");
}
let certPlan=null;
function drawCert(){
  const h="<h2>🏆 My certificate</h2>";
  if(!window.premiumOpen){cert.body.innerHTML=locked(h,"Finish a program and get a certificate with your name.");return}
  if(certPlan===null){cert.body.innerHTML=h+"<p>Finish every workout in a program, then tap <b>Get my certificate</b> on its page.</p>";return}
  const p=PREMIUM.list[certPlan],name=load("myname","");
  cert.body.innerHTML="<div class='cert'><div class='ico'>🏆</div><p>donut4u Book of Health and Fitness</p><h1>Certificate</h1><p>This is for</p><h2 id='cname'>"+esc(name||"Your name")+"</h2><p>for finishing</p><h3>"+p.icon+" "+p.name+"</h3><p>"+p.weeks+" weeks</p></div><input id='myname' placeholder='Type your name' value=\""+esc(name)+"\"><p class='src'>Take a screenshot to share it.</p>";
}
const drawAll=()=>{drawMeals();drawProg();drawCert()};

document.addEventListener("input",ev=>{if(ev.target.id==="myname"){save("myname",ev.target.value);$("cname").textContent=ev.target.value||"Your name"}});
document.addEventListener("click",ev=>{
  const b=ev.target.closest("button");if(!b||!window.premiumOpen)return;
  const d=b.dataset;
  if(d.cert!==undefined){certPlan=+d.cert;drawCert();go(cert.i)}
  else if(d.mp!==undefined){const l=load("shop",[]);window.premiumMeals[+d.mp].buy.forEach(t=>{if(!l.some(x=>x.t===t))l.push({t,ok:false})});save("shop",l);b.textContent="✓ Added to shopping list";refresh()}
  else if(d.tr==="save"){
    const e={date:today()};FIELDS.forEach(f=>{const v=$("tr-"+f[0]).value;if(v!==""&&+v>=0)e[f[0]]=+v});
    if(Object.keys(e).length<2)return;
    const list=load("track",[]),old=list.find(x=>x.date===e.date);
    if(old)Object.assign(old,e);else list.push(e);save("track",list);drawProg();
  }
  else if(d.tr==="undo"){save("track",load("track",[]).slice(0,-1));drawProg()}
});
book.children[1].querySelector("h2").insertAdjacentHTML("afterend",jump(meal.i,"🍲 Meal plans")+jump(prog.i,"📈 My progress"));
const before=window.onPremium;
window.onPremium=()=>{if(before)before();drawAll()};
drawAll();mark();
})();
