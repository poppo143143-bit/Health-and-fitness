function load(k,d){try{return JSON.parse(localStorage.getItem("dh_"+k))??d}catch(e){return d}}
function save(k,v){try{localStorage.setItem("dh_"+k,JSON.stringify(v))}catch(e){}}
function esc(t){return String(t).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";")}
function today(){return new Date().toLocaleDateString("en-CA")}
function set(h){app.innerHTML=h;scrollTo(0,0)}
function back(){return "<button class='btn' data-tab='me'>Back</button>"}

const css=document.createElement("style");
css.textContent=".row{display:flex;gap:8px}.row>*{flex:1}.big{font-size:64px;text-align:center;font-weight:700}.fig{display:block;width:170px;margin:8px auto;background:#fff;border-radius:12px}";
document.head.appendChild(css);

/* simple drawings: head x, head y, body lines */
const FIG={
"Push-up":[22,48,"M30 54L60 64L100 84M34 56L32 84"],
"Wall push-up":[58,22,"M62 30L74 56L90 88M64 34L42 40M36 8V90"],
"Superman":[30,56,"M38 62L80 70M38 62L14 46M80 70L108 54"],
"Chair dip":[46,22,"M46 30V58M46 36L68 50V58M46 58L82 66L96 86M60 58H80M68 58V88"],
"Arm circles":[60,18,"M60 26V60L46 90M60 60L74 90M60 36L20 36M60 36L100 36M14 28q12 -8 14 8M106 28q-12 -8 -14 8"],
"Plank":[22,54,"M30 60L100 82M32 62V82H18"],
"Crunch":[36,48,"M42 54L62 78L82 56L100 80M46 58L68 62"],
"Squat":[52,22,"M54 30L48 58L74 62L68 90M54 38H84"],
"Lunge":[58,18,"M58 26V56L84 64V90M58 56L42 78L16 88"],
"Walking":[60,18,"M60 26V58L44 90M60 58L74 74L76 90M60 36L44 52M60 36L76 50"],
"Jumping jacks":[60,26,"M60 34V62L36 90M60 62L84 90M60 40L34 12M60 40L86 12"]
};
function fig(n){const f=FIG[n];return "<svg class='fig' viewBox='0 0 120 96' role='img' aria-label='Drawing of "+n+"'><g fill='none' stroke='#1b7f4b' stroke-width='5' stroke-linecap='round' stroke-linejoin='round'><circle cx='"+f[0]+"' cy='"+f[1]+"' r='8'/><path d='"+f[2]+"'/></g></svg>"}

/* favorites */
function isFav(n){return load("fav",[]).includes(n)}
function favButton(n){return "<button class='btn' data-fav='"+esc(n)+"'>"+(isFav(n)?"★ Saved (tap to remove)":"☆ Save to favorites")+"</button>"}

const oldDetail=detail;
detail=function(i){
  oldDetail(i);
  app.querySelector("ol").insertAdjacentHTML("beforebegin",fig(EX[i].n));
  app.querySelector("ol").insertAdjacentHTML("afterend",favButton(EX[i].n)+"<button class='btn' data-me='timer'>Timer and counter</button>");
};
const oldRecipe=recipe;
recipe=function(i){
  oldRecipe(i);
  app.insertAdjacentHTML("beforeend",favButton(FOOD[i].d)+"<button class='btn' data-shop='"+i+"'>Add to shopping list</button>");
};

/* search everything */
const TOPICS=[
["Warm up","Walk or march for 5 minutes and move your arms and legs before exercise."],
["Water","Drink water often, more when it is hot or you sweat."],
["Sleep","Most adults need 7 to 9 hours each night."],
["Safety","Stop if you feel chest pain, dizziness or trouble breathing. Get medical help."],
["How much exercise","Adults: aim for 150 minutes a week of activity like brisk walking, plus muscle exercise 2 days."],
["BMI","BMI compares weight and height. It does not measure body fat."]
];
const oldHome=home;
home=function(){
  oldHome();
  app.insertAdjacentHTML("afterbegin","<input id='all' type='search' placeholder='Search everything'><div id='res'></div>");
  app.insertAdjacentHTML("beforeend","<button class='card' data-tab='me' style='margin-top:10px'><b>My plan and tools</b><small>Timer, BMI, favorites, shopping, calories</small></button>");
  const q=document.getElementById("all");
  q.oninput=()=>{
    const w=q.value.trim().toLowerCase();
    let h="";
    if(w){
      EX.forEach((e,i)=>{if((e.n+" "+e.p).toLowerCase().includes(w))h+="<button class='card' data-ex='"+i+"'><b>"+e.n+"</b><small>Exercise · "+e.p+"</small></button>"});
      FOOD.forEach((f,i)=>{if((f.n+" "+f.d+" "+f.g+" "+f.i.join(" ")).toLowerCase().includes(w))h+="<button class='card' data-food='"+i+"'><b>"+f.d+"</b><small>Recipe · "+f.g+"</small></button>"});
      TOPICS.forEach(t=>{if((t[0]+" "+t[1]).toLowerCase().includes(w))h+="<div class='card'><b>"+t[0]+"</b><small>"+t[1]+"</small></div>"});
      h=h||"<p class='card'>Nothing found.</p>";
    }
    document.getElementById("res").innerHTML=h;
  };
};

/* Me tab */
function me(){
  const d=load("done",[]);
  const item=(k,t,s)=>"<button class='card' data-me='"+k+"'><b>"+t+"</b><small>"+s+"</small></button>";
  set("<h2>Me</h2><div class='note' style='margin:0 0 10px'>Days done: <b>"+d.length+"</b>"+(d.length?" · Last: "+d[d.length-1]:"")+"</div>"+
  item("plan","My plan","Exercises for today")+item("timer","Timer and counter","Workout, rest and reps")+item("fav","Favorites","Saved exercises and recipes")+
  item("shop","Shopping list","Things to buy")+item("cal","Calorie calculator","Rough estimate of a meal")+item("bmi","BMI calculator","With its limits")+
  item("water","Water","Glasses and reminder")+item("safety","Health tips","Safety and basics"));
}

const WEEK=[[],["Squat","Wall push-up","Plank"],["Walking","Arm circles"],["Lunge","Superman","Crunch"],["Walking","Arm circles"],["Squat","Push-up","Chair dip","Plank"],["Jumping jacks","Walking"]];
function plan(){
  const names=WEEK[new Date().getDay()];
  const done=load("done",[]).includes(today());
  set("<h2>Today</h2>"+(names.length?names.map(n=>{const i=EX.findIndex(e=>e.n===n);return "<button class='card' data-ex='"+i+"'><b>"+n+"</b><small>"+EX[i].r+"</small></button>"}).join("")+
  "<button class='btn' data-act='done'>"+(done?"✓ Done today":"Mark today as done")+"</button>":"<p class='card'>Rest day. Enjoy an easy walk or stretch.</p>")+back());
}

/* timer */
let left=0,phase="Ready",tick=null,sound=null,reps=0,work=30,rest=15;
function beep(){
  if(navigator.vibrate)navigator.vibrate(400);
  if(!sound)return;
  const o=sound.createOscillator();o.connect(sound.destination);o.frequency.value=880;o.start();o.stop(sound.currentTime+.3);
}
function paint(){
  const t=document.getElementById("time");
  if(t){t.textContent=left;document.getElementById("phase").textContent=phase}
}
function startTimer(){
  const A=window.AudioContext||window.webkitAudioContext;
  if(A){sound=sound||new A();sound.resume()}
  work=Math.max(1,+document.getElementById("work").value||30);
  rest=Math.max(1,+document.getElementById("rest").value||15);
  clearInterval(tick);phase="Work";let end=Date.now()+work*1000;left=work;paint();
  tick=setInterval(()=>{
    left=Math.max(0,Math.ceil((end-Date.now())/1000));
    if(!left){
      beep();
      if(phase==="Work"){phase="Rest";left=rest;end=Date.now()+rest*1000}
      else{phase="Finished";clearInterval(tick)}
    }
    paint();
  },250);
}
function timer(){
  set("<h2>Timer</h2><div class='row'><label>Work (sec)<input id='work' type='number' inputmode='numeric' value='"+work+"'></label><label>Rest (sec)<input id='rest' type='number' inputmode='numeric' value='"+rest+"'></label></div>"+
  "<div id='phase' style='text-align:center'>"+phase+"</div><div class='big' id='time'>"+left+"</div>"+
  "<div class='row'><button class='btn' data-act='start'>Start</button><button class='btn' data-act='stop'>Stop</button></div>"+
  "<h2>Rep counter</h2><div class='big' id='reps'>"+reps+"</div><button class='btn' data-act='plus' style='padding:30px'>+1</button><button class='btn' data-act='zero'>Reset count</button>"+back());
}

function favs(){
  const f=load("fav",[]);
  const h=EX.map((e,i)=>f.includes(e.n)?"<button class='card' data-ex='"+i+"'><b>"+e.n+"</b><small>Exercise</small></button>":"").join("")+
  FOOD.map((x,i)=>f.includes(x.d)?"<button class='card' data-food='"+i+"'><b>"+x.d+"</b><small>Recipe</small></button>":"").join("");
  set("<h2>Favorites</h2>"+(h||"<p class='card'>Nothing saved yet. Open an exercise or recipe and tap the star.</p>")+back());
}

function shop(){
  const l=load("shop",[]);
  set("<h2>Shopping list</h2><input id='new' placeholder='Add an item'><button class='btn' data-act='add'>Add</button>"+
  l.map((x,i)=>"<button class='card' data-buy='"+i+"'>"+(x.ok?"☑ <s>"+esc(x.t)+"</s>":"☐ "+esc(x.t))+"</button>").join("")+
  (l.length?"<button class='btn' data-act='clear'>Remove checked items</button>":"<p class='card'>Empty. You can add from any recipe.</p>")+back());
}

const KCAL=[["Brown rice, 1 cup cooked",215],["White rice, 1 cup cooked",205],["Boiled egg, 1",78],["Banana, 1 medium",105],["Kamote, 1 medium boiled",115],["Bangus, 100 g cooked",190],["Chicken breast, 100 g cooked",165],["Monggo, 1 cup boiled",212],["Papaya, 1 cup",62],["Kalabasa, 1 cup cooked",50],["Cooking oil, 1 tbsp",120]];
let meal=KCAL.map(()=>0);
function total(){return KCAL.reduce((s,k,i)=>s+k[1]*meal[i],0)}
function cal(){
  const y=scrollY;
  app.innerHTML="<h2>Calorie calculator</h2><div class='big'>"+total()+"</div><p style='text-align:center'>kcal, rough estimate</p>"+
  KCAL.map((k,i)=>"<div class='card'><b>"+k[0]+"</b><small>"+k[1]+" kcal each · you have "+meal[i]+"</small><div class='row'><button class='btn' data-less='"+i+"' aria-label='Less "+k[0]+"'>−</button><button class='btn' data-more='"+i+"' aria-label='More "+k[0]+"'>+</button></div></div>").join("")+
  "<div class='note'>Real calories change with size and cooking.</div>"+back();
  scrollTo(0,y);
}

function bmi(){
  set("<h2>BMI calculator</h2><label>Weight (kg)<input id='kg' type='number' inputmode='decimal'></label><label>Height (cm)<input id='cm' type='number' inputmode='decimal'></label><button class='btn' data-act='bmi'>Calculate</button><p class='card' id='out' aria-live='polite'>Enter your weight and height.</p>"+
  "<div class='note'>For adults 20 and over. Not for children or pregnancy. BMI does not measure body fat, and muscular people can score high. For Asian adults, health risk can start at 23. Ask a health worker about your result.</div>"+back());
}
function calcBmi(){
  const kg=+document.getElementById("kg").value,cm=+document.getElementById("cm").value,o=document.getElementById("out");
  if(!(kg>=25&&kg<=300&&cm>=100&&cm<=230)){o.textContent="Check your numbers: kg 25 to 300, cm 100 to 230.";return}
  const b=Math.round(kg/Math.pow(cm/100,2)*10)/10;
  o.textContent="BMI "+b.toFixed(1)+": "+(b<18.5?"Underweight":b<25?"Normal range":b<30?"Overweight":"Obese range")+" (WHO)";
}

let waterTimer=null;
function water(){
  const w=load("water",{});const n=w.day===today()?w.n:0;
  set("<h2>Water</h2><div class='big'>"+n+"</div><p style='text-align:center'>glasses today</p><button class='btn' data-act='glass'>+1 glass</button>"+
  "<button class='btn' data-act='remind'>"+(waterTimer?"Turn reminder off":"Remind me every hour")+"</button><div class='note'>The reminder works only while the app is open on your screen.</div>"+back());
}

function safety(){set("<h2>Health tips</h2>"+TOPICS.map(t=>"<div class='card'><b>"+t[0]+"</b><small>"+t[1]+"</small></div>").join("")+back())}

const PAGES={plan,timer,fav:favs,shop,cal,bmi,water,safety};
const prevShow=show;
show=function(tab){prevShow(tab);if(tab==="me")me()};

document.addEventListener("click",ev=>{
  const b=ev.target.closest("button");
  if(!b)return;
  const d=b.dataset;
  if(d.me)PAGES[d.me]();
  else if(d.fav){
    let f=load("fav",[]);f=f.includes(d.fav)?f.filter(x=>x!==d.fav):f.concat(d.fav);save("fav",f);
    b.textContent=f.includes(d.fav)?"★ Saved (tap to remove)":"☆ Save to favorites";
  }
  else if(d.shop){
    const l=load("shop",[]);
    FOOD[+d.shop].i.forEach(t=>{if(!l.some(x=>x.t===t))l.push({t,ok:false})});
    save("shop",l);b.textContent="✓ Added to shopping list";
  }
  else if(d.buy){const l=load("shop",[]);l[+d.buy].ok=!l[+d.buy].ok;save("shop",l);shop()}
  else if(d.more){meal[+d.more]++;cal()}
  else if(d.less){meal[+d.less]=Math.max(0,meal[+d.less]-1);cal()}
  else if(d.act==="done"){const l=load("done",[]);if(!l.includes(today())){l.push(today());save("done",l)}plan()}
  else if(d.act==="start")startTimer();
  else if(d.act==="stop"){clearInterval(tick);phase="Ready";left=0;paint()}
  else if(d.act==="plus"||d.act==="zero"){reps=d.act==="plus"?reps+1:0;document.getElementById("reps").textContent=reps}
  else if(d.act==="add"){const t=document.getElementById("new").value.trim();if(t){const l=load("shop",[]);l.push({t,ok:false});save("shop",l);shop()}}
  else if(d.act==="clear"){save("shop",load("shop",[]).filter(x=>!x.ok));shop()}
  else if(d.act==="bmi")calcBmi();
  else if(d.act==="glass"){const w=load("water",{});save("water",{day:today(),n:(w.day===today()?w.n:0)+1});water()}
  else if(d.act==="remind"){
    if(waterTimer){clearInterval(waterTimer);waterTimer=null}
    else waterTimer=setInterval(()=>{if(navigator.vibrate)navigator.vibrate(400);alert("Time to drink water")},3600000);
    water();
  }
});

if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
show("home");
