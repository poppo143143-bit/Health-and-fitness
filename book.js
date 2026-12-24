function load(k,d){try{return JSON.parse(localStorage.getItem("dh_"+k))??d}catch(e){return d}}
function save(k,v){try{localStorage.setItem("dh_"+k,JSON.stringify(v))}catch(e){}}
function esc(t){return String(t).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";")}
function today(){return new Date().toLocaleDateString("en-CA")}
const $=id=>document.getElementById(id);
const li=(a,t="ol")=>"<"+t+">"+a.map(x=>"<li>"+x+"</li>").join("")+"</"+t+">";

/* figures: head x,y | body | gear */
const POSE={
walk:[60,18,"M60 26V58L44 90M60 58L74 74L76 90M60 36L44 52M60 36L76 50",""],
run:[68,18,"M64 26L54 54L34 70L26 62M54 54L76 66L70 90M60 36L42 34M60 36L80 46",""],
circles:[60,18,"M60 26V60L46 90M60 60L74 90M60 36L20 36M60 36L100 36","M14 28q12-8 14 8M106 28q-12-8-14 8"],
wall:[58,22,"M62 30L74 56L90 88M64 34L42 40","M36 8V90"],
plank:[22,54,"M30 60L100 82M32 62V82H18",""],
bench:[28,52,"M36 58H74L90 72V90M46 56V30M62 56V30","M20 68H80M30 68V90M36 30H72"],
superman:[30,56,"M38 62L80 70M38 62L14 46M80 70L108 54",""],
hinge:[36,30,"M42 36L72 48L68 70V90M50 40L48 68","M36 70H60"],
pull:[60,32,"M60 40V68H84V90M60 46L38 14M60 46L82 14","M26 14H94"],
press:[60,32,"M60 40V64L46 90M60 64L74 90M60 46L42 34V14M60 46L78 34V14","M32 14H52M68 14H88"],
curl:[60,18,"M60 26V60L48 90M60 60L72 90M60 34L60 50L78 38","M74 34L84 44"],
dip:[46,22,"M46 30V58M46 36L68 50V58M46 58L82 66L96 86","M60 58H80M68 58V88"],
crunch:[36,48,"M42 54L62 78L82 56L100 80M46 58L68 62",""],
squat:[52,22,"M54 30L48 58L74 62L68 90M54 38H84",""],
lunge:[58,18,"M58 26V56L84 64V90M58 56L42 78L16 88",""],
bridge:[20,76,"M28 80L64 56L84 62V88M30 84H56",""],
stand:[60,18,"M60 26V60V90M60 34L46 56M60 34L76 46",""],
jump:[60,24,"M60 32V58L38 74L48 88M60 58L82 74L72 88M60 38L34 12M60 38L86 12",""],
bike:[50,20,"M52 28L58 50L76 62L70 78M54 36L82 38","M30 78a12 12 0 1 0 1 0M94 78a12 12 0 1 0 1 0M30 78L58 56L94 78M82 38V60"]
};
function fig(p,n){const f=POSE[p];return "<svg class='fig' viewBox='0 0 120 100' role='img' aria-label='Drawing of "+n+"'><g fill='none' stroke-linecap='round' stroke-linejoin='round'><path d='M8 94H112' stroke='#d9c9a3' stroke-width='3'/><path d='"+f[3]+"' stroke='#b08d3c' stroke-width='4'/><g stroke='currentColor' stroke-width='6'><circle cx='"+f[0]+"' cy='"+f[1]+"' r='8'/><path d='"+f[2]+"'/></g></g></svg>"}

/* flat lists */
const EX=[],FOOD=[];
CHAPTERS_EX.forEach(c=>c[3].forEach(e=>EX.push({n:e[0],pose:e[1],r:e[2],eq:e[3],s:e[4].split(";"),t:e[5],a:e[6],p:c[0],col:c[2]})));
DISHES.forEach(d=>FOOD.push({e:d[0],n:d[1],g:d[2],m:d[3],b:d[4],i:d[5].split(";"),s:d[6].split(";")}));

/* ---------- book pages ---------- */
const P=[],CH=[];
function page(title,col,html,o={}){P.push({title,col,html,...o});return P.length-1}
function chapter(name,icon,col,intro){
  CH.push({name,icon,col,at:page(name,col,()=>"<div class='chap'><div class='ico'>"+icon+"</div><h1>"+name+"</h1><p>"+intro+"</p><p class='swipe'>Swipe to read ›</p></div>",{cls:"opener"})});
}
const jump=(i,label,sub)=>"<button class='row' data-go='"+i+"'><span>"+label+(sub?"<small>"+sub+"</small>":"")+"</span><b>"+(i+1)+"</b></button>";
const star=n=>"<button class='btn gold' data-fav='"+esc(n)+"'>"+(load("fav",[]).includes(n)?"★ Saved":"☆ Save")+"</button>";

page("Cover","#5c1a1b",()=>"<div class='cover'><div class='frame'><p>DONUT4U</p><h1>The Book of<br>Health and Fitness</h1><div class='ico'>🏆</div><p>For everyday people and players</p><button class='btn gold' data-go='1'>Open the book</button>"+(load("mark",0)>1?"<button class='btn ghost' data-go='"+load("mark",0)+"'>Continue reading</button>":"")+"</div></div>",{cls:"coverpage"});
page("Contents","#5c1a1b",()=>"<h2>Contents</h2>"+CH.map(c=>jump(c.at,c.icon+" "+c.name)).join(""));

chapter("Start here","📖","#8c2f1b","How to use this book and train safely.");
page("Before you train","#8c2f1b",()=>"<h2>Before you train</h2>"+li(["Ask a doctor first if you have a health condition, injury or are pregnant.","Warm up, then train, then cool down.","Good form comes before heavy weight.","Stop if you have chest pain, faintness or hard breathing, and get medical help.","Young athletes should train with a coach."],"ul"));
page("How much to move","#8c2f1b",()=>"<h2>How much to move</h2><p class='src'>World Health Organization guidance</p><div class='box'><b>Ages 5 to 17</b><p>About 60 minutes a day. Muscle and bone work 3 days a week.</p></div><div class='box'><b>Adults</b><p>150 to 300 minutes a week of moderate activity, or 75 to 150 of hard activity. Strength 2 or more days.</p></div><div class='box'><b>65 and older</b><p>The same as adults, plus balance work.</p></div>");
page("Weekly plans","#8c2f1b",()=>"<h2>Weekly plans</h2><h3>Beginner</h3>"+li(["Mon: full body strength","Tue: walk","Wed: rest","Thu: full body strength","Fri: walk","Sat: play a sport","Sun: rest"],"ul")+"<h3>Player in season</h3>"+li(["Mon: easy recovery","Tue: strength and skills","Wed: speed and practice","Thu: light strength","Fri: short warm-up and skills","Sat: game","Sun: rest"],"ul"));

CHAPTERS_EX.forEach(c=>{
  chapter(c[0],c[1],c[2],c[3].length+" exercises, one on each page.");
  EX.forEach((e,i)=>{if(e.p===c[0])e.page=page(e.n,e.col,()=>"<span class='tag'>"+e.p+"</span><h2>"+e.n+"</h2>"+fig(e.pose,e.n)+"<div class='pills'><span>🔁 "+e.r+"</span><span>🧰 "+e.eq+"</span></div>"+li(e.s)+"<div class='box'><b>💡 Tip</b><p>"+e.t+"</p></div><div class='box'><b>🏅 For players</b><p>"+e.a+"</p></div>"+star(e.n)+"<a class='btn' target='_blank' rel='noopener' href='https://www.youtube.com/results?search_query="+encodeURIComponent("how to do "+e.n+" proper form")+"'>▶ Find videos</a>")});
});

chapter("Gym equipment","🏋️‍♀️","#364fc7","What each thing in the gym is for.");
EQUIPMENT.forEach(g=>page(g[0],g[1],()=>"<h2>"+g[0]+"</h2>"+g[2].map(x=>"<div class='box'><b>"+x[0]+"</b><p>"+x[1]+"</p></div>").join("")));

chapter("Athlete nutrition","🥇","#a61e4d","Fuel for people who train hard.");
page("The athlete's plate","#a61e4d",()=>"<h2>The athlete's plate</h2><p class='src'>General ranges from sports nutrition position papers, per kg of body weight a day</p><div class='box'><b>🍚 Carbohydrate</b><p>Light training 3 to 5 g. Moderate 5 to 7 g. Hard 6 to 10 g.</p></div><div class='box'><b>🍗 Protein</b><p>1.2 to 2.0 g, spread over the day.</p></div><div class='box'><b>🥑 Fat</b><p>About 20 to 35% of daily energy.</p></div><div class='box'><b>Note</b><p>These are for adult athletes. Teens and people with kidney or other illness need personal advice.</p></div>");
page("Game day","#a61e4d",()=>"<h2>Game day</h2><h3>3 to 4 hours before</h3><p>A familiar meal rich in carbs, with some protein. Low in heavy fat.</p><h3>30 to 60 minutes before</h3><p>A small snack such as a banana, if you like.</p><h3>During</h3><p>Sip water. In long or hot games, a sports drink can help.</p><h3>After</h3><p>Eat carbs and protein, and drink fluids.</p><div class='box'><b>Never try new food or supplements on game day.</b></div>");

chapter("Vitamins and minerals","💊","#d9480f","Get them from colorful food first.");
for(let i=0;i<VITAMINS.length;i+=3)page("Vitamins "+(i/3+1),"#d9480f",()=>VITAMINS.slice(i,i+3).map(v=>"<div class='box'><h3>"+v[0]+"</h3><p>"+v[1]+"</p><p>🥕 "+v[2]+"</p><p>🏅 "+v[3]+"</p></div>").join(""),{words:VITAMINS.slice(i,i+3).join(" ")});
page("Supplements","#d9480f",()=>"<h2>Supplements</h2>"+SUPPLEMENTS.map(s=>"<div class='box'><b>"+s[0]+"</b><p>"+s[1]+"</p></div>").join("")+"<div class='box warn'><b>Players, check first</b><p>A supplement can contain a banned substance. Ask your team doctor and check your sport's anti-doping list. Under 18: ask a doctor before any supplement.</p></div>",{words:SUPPLEMENTS.join(" ")});

chapter("Kitchen","🍽️","#2b8a3e","Premium dishes and affordable home food.");
page("Premium pantry","#2b8a3e",()=>"<h2>Premium pantry</h2><p>Each premium food has a lower-cost swap.</p>"+[["🐟 Salmon","Bangus, sardines"],["🥣 Greek yogurt","Plain yogurt, milk"],["🌾 Quinoa","Brown rice"],["🥑 Avocado and olive oil","Local avocado, peanuts"],["🌰 Almonds, chia","Peanuts, squash seeds"],["🍓 Berries","Guava, papaya"],["🥩 Lean beef","Chicken, monggo"],["🥦 Broccoli","Malunggay, kangkong"]].map(x=>"<div class='box'><b>"+x[0]+"</b><p>Swap: "+x[1]+"</p></div>").join(""));
FOOD.forEach((f,i)=>f.page=page(f.n,"#2b8a3e",()=>"<span class='tag'>"+f.g+" · "+f.m+" min</span><h2>"+f.n+"</h2><div class='dish'>"+f.e+"</div><p><b>"+f.b+"</b></p><h3>Ingredients</h3>"+li(f.i,"ul")+"<h3>How to cook</h3>"+li(f.s)+star(f.n)+"<button class='btn' data-shop='"+i+"'>🛒 Add to shopping list</button>"));

chapter("Glossary","🔤","#6741d9",GLOSSARY.length+" fitness words in simple English.");
for(let i=0;i<GLOSSARY.length;i+=9){const g=GLOSSARY.slice(i,i+9);page("Glossary: "+g[0][0]+" to "+g[g.length-1][0],"#6741d9",()=>"<h2>"+g[0][0][0]+" to "+g[g.length-1][0][0]+"</h2><dl>"+g.map(x=>"<dt>"+x[0]+"</dt><dd>"+x[1]+"</dd>").join("")+"</dl>",{words:g.join(" ")})}

chapter("My tools","🧰","#0b7285","Your timer, lists and calculators.");
const searchPage=page("Search","#0b7285",()=>"<h2>Search the book</h2><input id='q' type='search' placeholder='Exercise, food, vitamin, word'><div id='res'></div>");
page("Timer","#0b7285",()=>"<h2>Timer and counter</h2><div class='two'><label>Work (sec)<input id='work' type='number' inputmode='numeric' value='30'></label><label>Rest (sec)<input id='rest' type='number' inputmode='numeric' value='15'></label></div><div id='phase' class='mid'>Ready</div><div class='big' id='time'>0</div><div class='two'><button class='btn' data-act='start'>Start</button><button class='btn' data-act='stop'>Stop</button></div><h3>Rep counter</h3><div class='big' id='reps'>0</div><button class='btn' data-act='plus'>+1</button><button class='btn ghost2' data-act='zero'>Reset</button>");

const WEEK=[[],["Squat","Wall push-up","Plank"],["Walking","Arm circles"],["Lunge","Superman","Crunch"],["Walking","Hamstring stretch"],["Squat","Push-up","Chair dip","Plank"],["Jumping jacks","Walking"]];
const live={};
function dyn(id,title,fn){live[id]=fn;page(title,"#0b7285",()=>"<div id='"+id+"'></div>")}
dyn("today","Today",()=>{const n=WEEK[new Date().getDay()],d=load("done",[]);return "<h2>Today's workout</h2>"+(n.length?n.map(x=>{const e=EX.find(v=>v.n===x);return jump(e.page,e.n,e.r)}).join("")+"<button class='btn' data-act='done'>"+(d.includes(today())?"✓ Done today":"Mark today as done")+"</button>":"<p>Rest day. Easy walk or stretch.</p>")+"<div class='box'><b>Days done: "+d.length+"</b></div>"});
dyn("saved","Favorites",()=>{const f=load("fav",[]);return "<h2>Favorites</h2>"+(EX.concat(FOOD).filter(x=>f.includes(x.n)).map(x=>jump(x.page,x.n)).join("")||"<p>Tap ☆ Save on any exercise or dish.</p>")});
dyn("shop","Shopping list",()=>{const l=load("shop",[]);return "<h2>Shopping list</h2><input id='new' placeholder='Add an item'><button class='btn' data-act='add'>Add</button>"+l.map((x,i)=>"<button class='row' data-buy='"+i+"'><span>"+(x.ok?"☑ <s>"+esc(x.t)+"</s>":"☐ "+esc(x.t))+"</span></button>").join("")+(l.length?"<button class='btn ghost2' data-act='clear'>Remove checked</button>":"<p>Empty. Add from any dish.</p>")});

const KCAL=[["Brown rice, 1 cup",215],["White rice, 1 cup",205],["Egg, 1",78],["Banana, 1",105],["Kamote, 1 medium",115],["Bangus, 100 g",190],["Chicken breast, 100 g",165],["Salmon, 100 g",200],["Monggo, 1 cup",212],["Oats, 1/2 cup dry",150],["Milk, 1 cup",150],["Cooking oil, 1 tbsp",120]];
const meal=KCAL.map(()=>0);
dyn("cal","Calories",()=>"<h2>Calorie calculator</h2><div class='big'>"+KCAL.reduce((s,k,i)=>s+k[1]*meal[i],0)+"</div><p class='mid'>kcal, rough estimate</p>"+KCAL.map((k,i)=>"<div class='step'><span>"+k[0]+"<small>"+k[1]+" kcal</small></span><button data-less='"+i+"' aria-label='Less "+k[0]+"'>−</button><b>"+meal[i]+"</b><button data-more='"+i+"' aria-label='More "+k[0]+"'>+</button></div>").join(""));
page("BMI","#0b7285",()=>"<h2>BMI calculator</h2><label>Weight (kg)<input id='kg' type='number' inputmode='decimal'></label><label>Height (cm)<input id='cm' type='number' inputmode='decimal'></label><button class='btn' data-act='bmi'>Calculate</button><div class='box' id='out' aria-live='polite'>Enter your numbers.</div><div class='box warn'>For adults 20 and over. Not for children or pregnancy. BMI does not measure body fat, so muscular players can score high. For Asian adults, risk can start at 23.</div>");
dyn("water","Water",()=>{const w=load("water",{});return "<h2>Water</h2><div class='big'>"+(w.day===today()?w.n:0)+"</div><p class='mid'>glasses today</p><button class='btn' data-act='glass'>💧 +1 glass</button><button class='btn ghost2' data-act='remind'>"+(waterTimer?"Turn reminder off":"Remind me every hour")+"</button><p class='src'>The reminder works only while the app is open.</p>"});

/* ---------- build ---------- */
const book=$("book");
let cur=0,waterTimer=null,tick=null,sound=null,reps=0;
P.forEach((p,i)=>{
  const s=document.createElement("section");s.className="page "+(p.cls||"");s.style.setProperty("--c",p.col);
  s.innerHTML="<div class='paper'>"+p.html()+(i?"<div class='num'>"+(i+1)+"</div>":"")+"</div>";book.appendChild(s);
});
function refresh(){for(const id in live)$(id).innerHTML=live[id]()}
function mark(){$("count").textContent=(cur+1)+" / "+P.length;if(cur>1)save("mark",cur)}
function go(i){
  cur=Math.max(0,Math.min(P.length-1,i));
  book.scrollTo({left:cur*book.clientWidth,behavior:"instant"});
  const s=book.children[cur];s.scrollTop=0;s.classList.remove("turn");void s.offsetWidth;s.classList.add("turn");mark();
}
book.addEventListener("scroll",()=>{const i=Math.round(book.scrollLeft/book.clientWidth);if(i!==cur){cur=i;mark()}},{passive:true});
addEventListener("resize",()=>book.scrollTo({left:cur*book.clientWidth,behavior:"instant"}));
refresh();mark();

$("q").oninput=e=>{
  const w=e.target.value.trim().toLowerCase();let h="";
  if(w){
    h=P.map((p,i)=>{
      const x=EX.find(v=>v.page===i),f=FOOD.find(v=>v.page===i);
      const text=(p.title+" "+(p.words||"")+" "+(x?x.p+" "+x.eq:"")+" "+(f?f.i.join(" ")+" "+f.b:"")+" "+(book.children[i].id||"")).toLowerCase();
      const eq=EQUIPMENT.find(v=>v[0]===p.title);
      return (text+(eq?" "+eq[2].join(" ").toLowerCase():"")).includes(w)?jump(i,p.title):"";
    }).join("")||"<p>Nothing found.</p>";
  }
  $("res").innerHTML=h;
};

function paint(t,ph){$("time").textContent=t;$("phase").textContent=ph}
function beep(){
  if(navigator.vibrate)navigator.vibrate(400);
  if(!sound)return;
  const o=sound.createOscillator();o.connect(sound.destination);o.frequency.value=880;o.start();o.stop(sound.currentTime+.3);
}
function startTimer(){
  const A=window.AudioContext||window.webkitAudioContext;if(A){sound=sound||new A();sound.resume()}
  const work=Math.max(1,+$("work").value||30),rest=Math.max(1,+$("rest").value||15);
  clearInterval(tick);let ph="Work",end=Date.now()+work*1000;paint(work,ph);
  tick=setInterval(()=>{
    let left=Math.max(0,Math.ceil((end-Date.now())/1000));
    if(!left){beep();if(ph==="Work"){ph="Rest";left=rest;end=Date.now()+rest*1000}else{ph="Finished";clearInterval(tick)}}
    paint(left,ph);
  },250);
}

document.addEventListener("click",ev=>{
  const b=ev.target.closest("button");if(!b)return;
  const d=b.dataset;
  if(d.go!==undefined)go(+d.go);
  else if(d.nav==="prev")go(cur-1);
  else if(d.nav==="next")go(cur+1);
  else if(d.nav==="contents")go(1);
  else if(d.nav==="search")go(searchPage);
  else if(d.fav){let f=load("fav",[]);f=f.includes(d.fav)?f.filter(x=>x!==d.fav):f.concat(d.fav);save("fav",f);b.textContent=f.includes(d.fav)?"★ Saved":"☆ Save";refresh()}
  else if(d.shop){const l=load("shop",[]);FOOD[+d.shop].i.forEach(t=>{if(!l.some(x=>x.t===t))l.push({t,ok:false})});save("shop",l);b.textContent="✓ Added";refresh()}
  else if(d.buy){const l=load("shop",[]);l[+d.buy].ok=!l[+d.buy].ok;save("shop",l);refresh()}
  else if(d.more){meal[+d.more]++;refresh()}
  else if(d.less){meal[+d.less]=Math.max(0,meal[+d.less]-1);refresh()}
  else if(d.act==="done"){const l=load("done",[]);if(!l.includes(today())){l.push(today());save("done",l)}refresh()}
  else if(d.act==="start")startTimer();
  else if(d.act==="stop"){clearInterval(tick);paint(0,"Ready")}
  else if(d.act==="plus"||d.act==="zero"){reps=d.act==="plus"?reps+1:0;$("reps").textContent=reps}
  else if(d.act==="add"){const t=$("new").value.trim();if(t){const l=load("shop",[]);l.push({t,ok:false});save("shop",l);refresh()}}
  else if(d.act==="clear"){save("shop",load("shop",[]).filter(x=>!x.ok));refresh()}
  else if(d.act==="bmi"){
    const kg=+$("kg").value,cm=+$("cm").value;
    if(!(kg>=25&&kg<=300&&cm>=100&&cm<=230)){$("out").textContent="Check your numbers: kg 25 to 300, cm 100 to 230.";return}
    const v=Math.round(kg/Math.pow(cm/100,2)*10)/10;
    $("out").textContent="BMI "+v.toFixed(1)+": "+(v<18.5?"Underweight":v<25?"Normal range":v<30?"Overweight":"Obese range")+" (WHO)";
  }
  else if(d.act==="glass"){const w=load("water",{});save("water",{day:today(),n:(w.day===today()?w.n:0)+1});refresh()}
  else if(d.act==="remind"){
    if(waterTimer){clearInterval(waterTimer);waterTimer=null}
    else waterTimer=setInterval(()=>{if(navigator.vibrate)navigator.vibrate(400);alert("Time to drink water")},3600000);
    refresh();
  }
});
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
