/* planner, reading tools, badges */
const DAYS=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const plan=()=>load("plan",null)||Object.fromEntries(DAYS.map((d,i)=>[i,WEEK[i].slice()]));
const ticks=()=>load("ticks",{})[today()]||[];
const exByName=n=>EX.find(e=>e.n===n)||FOOD.find(f=>f.n===n);
function options(){return "<optgroup label='Exercises'>"+EX.map(e=>"<option>"+e.n+"</option>").join("")+"</optgroup><optgroup label='Meals'>"+FOOD.map(f=>"<option>"+f.n+"</option>").join("")+"</optgroup>"}
function item(n,day,tick){
  const x=exByName(n);if(!x)return "";
  const done=tick&&ticks().includes(n);
  return "<div class='item'>"+(tick?"<button data-x='tick' data-n=\""+n+"\" aria-label='Done "+n+"'>"+(done?"✅":"⬜")+"</button>":"")+"<button class='name' data-go='"+x.page+"'>"+(done?"<s>"+n+"</s>":n)+"</button><button data-x='remove' data-day='"+day+"' data-n=\""+n+"\" aria-label='Remove "+n+"'>✖</button></div>";
}
function addPage(id,title,col,fn){
  live[id]=fn;const i=page(title,col,()=>"<div id='"+id+"'></div>");
  const s=document.createElement("section");s.className="page";s.style.setProperty("--c",col);
  s.innerHTML="<div class='paper'>"+P[i].html()+"<div class='num'>"+(i+1)+"</div></div>";book.appendChild(s);return i;
}

const plannerAt=addPage("planner","My week planner","#c2255c",()=>{
  const p=plan(),now=new Date().getDay();
  return "<h2>🗓️ My week planner</h2><p>Choose a day and add an exercise or meal.</p><select id='pday' aria-label='Day'>"+DAYS.map((d,i)=>"<option value='"+i+"'"+(i===now?" selected":"")+">"+d+"</option>").join("")+"</select><select id='pitem' aria-label='Exercise or meal'>"+options()+"</select><button class='btn' data-x='add'>➕ Add to my plan</button>"+
  [1,2,3,4,5,6,0].map(i=>"<div class='day"+(i===now?" now":"")+"'><b>"+DAYS[i]+(i===now?" · today":"")+"</b>"+((p[i]||[]).map(n=>item(n,i)).join("")||"<p class='src'>Rest day</p>")+"</div>").join("");
});
live.today=()=>{
  const day=new Date().getDay(),list=plan()[day]||[],t=ticks(),n=list.filter(x=>t.includes(x)).length;
  return "<h2>Today: "+DAYS[day]+"</h2>"+(list.length?"<div class='bar'><i style='width:"+Math.round(n/list.length*100)+"%'></i></div><p>"+n+" of "+list.length+" done</p>"+list.map(x=>item(x,day,true)).join(""):"<p>Rest day. Easy walk or stretch.</p>")+"<button class='btn' data-go='"+plannerAt+"'>Edit my week</button><button class='btn gold' data-x='day'>"+(load("done",[]).includes(today())?"✓ Day complete":"Mark day complete")+"</button>";
};

/* reading */
const readSet=()=>load("read",[]);
const readingAt=addPage("reading","Reading","#1971c2",()=>{
  const r=readSet().filter(t=>P.some(p=>p.title===t)).length,pct=Math.round(r/P.length*100),marks=load("marks",[]);
  return "<h2>📖 Reading</h2><p><b>"+r+" of "+P.length+" pages read</b></p><div class='bar'><i style='width:"+pct+"%'></i></div><div class='two'><button class='btn' data-x='smaller'>A− Smaller</button><button class='btn' data-x='bigger'>A+ Bigger</button></div><button class='btn' data-x='night'>"+(load("night",false)?"☀️ Day reading":"🌙 Night reading")+"</button><h3>My bookmarks</h3>"+(marks.map(t=>{const i=P.findIndex(p=>p.title===t);return i<0?"":jump(i,"🔖 "+t)}).join("")||"<p>Tap 🔖 on a page to save your place.</p>");
});

/* badges */
function streak(){const d=new Set(load("done",[]));let n=0;const x=new Date();if(!d.has(x.toLocaleDateString("en-CA")))x.setDate(x.getDate()-1);while(d.has(x.toLocaleDateString("en-CA"))){n++;x.setDate(x.getDate()-1)}return n}
const badgesAt=addPage("badges","My badges","#e8590c",()=>{
  const d=load("done",[]).length,s=streak(),r=readSet().length,f=load("fav",[]).length,w=load("water",{}),g=w.day===today()?w.n:0;
  return "<h2>🏆 My badges</h2><div class='big'>🔥 "+s+"</div><p class='mid'>days in a row</p><div class='badges'>"+[["👟","First workout day",d>=1],["🔥","3 days in a row",s>=3],["🥇","7 days in a row",s>=7],["💪","20 workout days",d>=20],["📖","25 pages read",r>=25],["⭐","5 favorites",f>=5],["💧","6 glasses today",g>=6],["🏆","Read half the book",r>=P.length/2]].map(b=>"<div class='badge"+(b[2]?"":" locked")+"'><b>"+b[0]+"</b>"+b[1]+"</div>").join("")+"</div>";
});

/* shortcuts, daily tip, buttons on pages */
const TIPS=["Warm up before you train hard.","Sleep is part of training.","Good form first, heavier later.","Keep water close today.","Add one more color to your plate.","A short walk still counts.","Rest days help you grow stronger."];
book.children[1].querySelector("h2").insertAdjacentHTML("afterend",[[plannerAt,"🗓️ Week planner"],[live.today&&P.findIndex(p=>p.title==="Today"),"✅ Today's workout"],[readingAt,"📖 Reading and night mode"],[badgesAt,"🏆 My badges"]].map(x=>jump(x[0],x[1])).join(""));
book.children[0].querySelector(".frame").insertAdjacentHTML("beforeend","<p style='margin-top:12px;font-size:14px'>💡 "+TIPS[new Date().getDay()]+"</p>");
[...book.children].forEach((sec,i)=>{
  if(i<2)return;
  const e=EX.find(x=>x.page===i)||FOOD.find(x=>x.page===i);
  const num=sec.querySelector(".num");
  if(e)num.insertAdjacentHTML("beforebegin","<select aria-label='Day to plan'>"+[1,2,3,4,5,6,0].map(d=>"<option value='"+d+"'"+(d===new Date().getDay()?" selected":"")+">"+DAYS[d]+"</option>").join("")+"</select><button class='btn' data-x='plan' data-n=\""+e.n+"\">🗓️ Add to planner</button>");
  num.insertAdjacentHTML("beforebegin","<button class='btn ghost2' data-x='mark' data-t=\""+P[i].title+"\">"+(load("marks",[]).includes(P[i].title)?"🔖 Bookmarked":"🔖 Bookmark this page")+"</button>");
});

function setLook(){document.body.classList.toggle("night",load("night",false));book.style.fontSize=load("size",17)+"px"}
function confetti(){
  for(let i=0;i<24;i++){const c=document.createElement("span");c.className="confetti";c.textContent=["🎉","⭐","💛","💪"][i%4];c.style.left=Math.random()*95+"vw";c.style.animationDelay=Math.random()*.5+"s";document.body.appendChild(c);setTimeout(()=>c.remove(),2400)}
}
function addTo(day,n){const p=plan();p[day]=p[day]||[];if(!p[day].includes(n))p[day].push(n);save("plan",p)}
function dayDone(){const d=load("done",[]);if(!d.includes(today())){d.push(today());save("done",d);confetti()}}

/* a page counts as read after a few seconds on it */
let readTimer=null,timedPage=-1;
const markBefore=mark;
mark=function(){
  markBefore();
  if(cur===timedPage)return;
  timedPage=cur;clearTimeout(readTimer);
  readTimer=setTimeout(()=>{const r=readSet(),t=P[cur].title;if(!r.includes(t)){r.push(t);save("read",r)}refresh()},3000);
  refresh();
};

document.addEventListener("pointerdown",ev=>{
  const b=ev.target.closest("button,a.btn");if(!b||b.classList.contains("stage"))return;
  const r=b.getBoundingClientRect(),s=document.createElement("span");s.className="ripple";s.style.left=(ev.clientX-r.left)+"px";s.style.top=(ev.clientY-r.top)+"px";b.appendChild(s);setTimeout(()=>s.remove(),500);
},{passive:true});

document.addEventListener("click",ev=>{
  const b=ev.target.closest("button");if(!b)return;
  if(navigator.vibrate&&!b.dataset.act)navigator.vibrate(8);
  const d=b.dataset;if(!d.x)return;
  if(d.x==="add"){addTo($("pday").value,$("pitem").value);const day=$("pday").value,it=$("pitem").value;refresh();$("pday").value=day;$("pitem").value=it}
  else if(d.x==="plan"){addTo(b.previousElementSibling.value,d.n);b.textContent="✓ Added to planner";refresh()}
  else if(d.x==="remove"){const p=plan();p[d.day]=p[d.day].filter(x=>x!==d.n);save("plan",p);refresh()}
  else if(d.x==="tick"){
    const all=load("ticks",{}),t=ticks();all[today()]=t.includes(d.n)?t.filter(x=>x!==d.n):t.concat(d.n);save("ticks",all);
    const list=plan()[new Date().getDay()]||[];if(list.length&&list.every(x=>all[today()].includes(x)))dayDone();refresh();
  }
  else if(d.x==="day"){dayDone();refresh()}
  else if(d.x==="mark"){let m=load("marks",[]);m=m.includes(d.t)?m.filter(x=>x!==d.t):m.concat(d.t);save("marks",m);b.textContent=m.includes(d.t)?"🔖 Bookmarked":"🔖 Bookmark this page";refresh()}
  else if(d.x==="night"){save("night",!load("night",false));setLook();refresh()}
  else if(d.x==="bigger"||d.x==="smaller"){save("size",Math.max(15,Math.min(23,load("size",17)+(d.x==="bigger"?2:-2))));setLook()}
});
setLook();refresh();mark();
