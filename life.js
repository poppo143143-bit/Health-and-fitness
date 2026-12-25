/* voice coach, photos, videos and page sounds */
const WIKI={
"Squat":"Squat (exercise)","Push-up":"Push-up","Plank":"Plank (exercise)","Side plank":"Plank (exercise)","Lunge":"Lunge (exercise)","Deadlift":"Deadlift","Crunch":"Crunch (exercise)","Overhead press":"Overhead press","Biceps curl":"Biceps curl","Chair dip":"Dip (exercise)","Jumping jacks":"Jumping jack","Walking":"Walking","Short sprints":"Sprint (running)","Calf raise":"Calf raises","Dumbbell bench press":"Bench press","Jump rope":"Jump rope","Stationary bike":"Stationary bicycle",
"Dumbbell":"Dumbbell","Barbell":"Barbell","Weight plates":"Weight plate","Kettlebell":"Kettlebell","Medicine ball":"Medicine ball","Smith machine":"Smith machine","Cable machine":"Cable machine","Lat pulldown":"Pulldown exercise","Leg press":"Leg press","Leg extension":"Leg extension","Leg curl":"Leg curl","Chest press":"Chest press","Treadmill":"Treadmill","Rowing machine":"Indoor rower","Elliptical":"Elliptical trainer","Stair climber":"Stair climber","Squat rack":"Power rack","Flat and incline bench":"Bench (weight training)","Pull-up bar":"Pull-up (exercise)","Resistance bands":"Resistance band","Foam roller":"Foam roller","Plyo box":"Plyometrics","Exercise mat":"Yoga mat",
"Salmon rice bowl":"Salmon as food","Overnight oats power jar":"Overnight oats","Quinoa chicken salad":"Quinoa","Lean beef and broccoli":"Beef and broccoli","Berry yogurt parfait":"Parfait","Chicken tinola":"Tinola","Grilled bangus":"Milkfish","Ginisang monggo":"Mung bean","Ginisang kalabasa":"Calabaza","Egg and kamote breakfast":"Sweet potato","Banana recovery shake":"Smoothie"
};
/* one video for each exercise, one tap to play */
const VIDEOS={
"March in place":"sLjB2hey-r4","Arm circles":"P3dzI9opLGE","Leg swings":"difYoBtZi2s",
"Wall push-up":"KlyFLqmbfHQ","Push-up":"WDIpL0pjun0","Dumbbell bench press":"sTYWWaunX8o",
"Superman":"J9zXkxUAfUA","Dumbbell row":"epSR-ma7BsY","Lat pulldown":"AKl1em_pH_c","Deadlift":"XxWcirHIwVo",
"Overhead press":"YI_VHFjfB-g","Biceps curl":"AynDk444XZ4","Chair dip":"AWz_7B1cch0",
"Plank":"ASdvN_XEl_c","Side plank":"N_s9em1xTqU","Crunch":"TBZAdtsoGgw","Dead bug":"bxn9FBrt4-A",
"Squat":"xqvCmoLULNY","Lunge":"krXwDPKKiSM","Glute bridge":"DmKme0glAcI","Calf raise":"k8ipHzKeAkQ","Goblet squat":"nfX7IFK9UNI",
"Squat jump":"YGGq0AE5Uyc","Skater hop":"dzVTuvRojzA","Short sprints":"nV0i5Z3qybw",
"Jumping jacks":"nGaXj3kkmrU","Jump rope":"_UTR1VWg8WY",
"Hamstring stretch":"D6e72b7-EyQ","Quad stretch":"D6e72b7-EyQ","Chest stretch":"YAtrTy1C2Fs"
};

/* ---------- voice ---------- */
/* the Android app has no web voice, so use the phone's own */
if(!("speechSynthesis" in window)&&window.AndroidVoice){
  window.SpeechSynthesisUtterance=function(t){this.text=t};
  window.speechSynthesis={speak:u=>AndroidVoice.speak(u.text),cancel:()=>AndroidVoice.stop(),get speaking(){return AndroidVoice.speaking()}};
}
let coachTimer=null;
function say(t,stop){
  if(!window.speechSynthesis)return;
  if(stop)speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(t);u.lang="en-US";u.rate=.95;speechSynthesis.speak(u);
}
function quiet(){
  clearInterval(coachTimer);coachTimer=null;
  if(window.speechSynthesis)speechSynthesis.cancel();
  document.querySelectorAll(".coach").forEach(c=>c.textContent="");
}
function coach(sec,e){
  quiet();
  const out=sec.querySelector(".coach"),svg=sec.querySelector("svg.fig");
  const timed=/second|minute|metres/.test(e.r);let n=-2;
  delete svg.dataset.off;svg.setCurrentTime(0);svg.unpauseAnimations();
  say("Get ready for "+e.n,true);out.textContent="Ready";
  const step=timed?1000:(CYCLE[e.n]?CYCLE[e.n][1]*1000:2800);
  coachTimer=setInterval(()=>{
    n++;
    if(n<=0){if(n===0){say("Go");out.textContent="Go!";svg.setCurrentTime(0)}return}
    if(timed){
      out.textContent=30-n;
      if(30-n===20||30-n===10)say((30-n)+" seconds left");
      if(n>=30){say("Well done. Rest now.");out.textContent="Well done";clearInterval(coachTimer)}
    }else{
      out.textContent=n;say(String(n));
      if(n>=10){say("Well done. Rest now.");clearInterval(coachTimer)}
    }
  },step);
}

/* ---------- photos from Wikipedia, free licences only ---------- */
async function photo(box){
  if(box.dataset.done||!navigator.onLine)return;
  box.dataset.done=1;const title=box.dataset.photo;
  try{
    let p=load("pic_"+title,null);
    if(!p){
      const r=await fetch("https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages&piprop=thumbnail%7Cname&pithumbsize=600&pilicense=free&titles="+encodeURIComponent(title));
      const q=Object.values((await r.json()).query.pages)[0];
      if(!q.thumbnail)return;
      p={src:q.thumbnail.source,file:q.pageimage};save("pic_"+title,p);
    }
    const img=new Image();img.alt="Photo: "+title;img.src=p.src;img.onerror=()=>box.textContent="";
    const a=document.createElement("a");a.target="_blank";a.rel="noopener";a.textContent="📷 "+title+" · Wikipedia photo, tap for author and licence";
    a.href="https://en.wikipedia.org/wiki/File:"+encodeURIComponent(p.file);
    box.append(img,a);
  }catch(e){delete box.dataset.done}
}

/* ---------- videos ---------- */
const videoId=t=>(t.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/)||[])[1];
function videoBox(name){
  const id=load("vid",{})[name]||VIDEOS[name];
  return "<h3>🎬 Video</h3>"+(id?"<button class='btn' data-play='"+id+"'>▶ Watch and follow</button><a class='src' target='_blank' rel='noopener' href='https://www.youtube.com/watch?v="+id+"'>Not playing? Open in YouTube</a>":"<p class='src'>No video yet. Find one, copy its link and paste it here.</p>")+
  "<input placeholder='Paste a YouTube link' aria-label='YouTube link for "+name+"'><button class='btn ghost2' data-addvid=\""+name+"\">Use this video</button>";
}

/* ---------- put it all on the pages ---------- */
[...book.children].forEach((sec,i)=>{
  const title=P[i].title,e=EX.find(x=>x.page===i),f=FOOD.find(x=>x.page===i),q=EQA[title]&&!e;
  if(!e&&!f&&!q)return;
  const h=sec.querySelector("h2");
  h.insertAdjacentHTML("afterend","<button class='btn gold' data-read>🔊 Read to me</button>"+(e?"<button class='btn' data-coach>🏅 Coach me with voice</button><div class='coach' aria-live='off'></div>":"")+(q||e?"":""));
  if(WIKI[title])sec.querySelector(".num").insertAdjacentHTML("beforebegin","<div class='photo' data-photo=\""+WIKI[title]+"\"></div>");
  if(e)sec.querySelector(".stage").insertAdjacentHTML("afterend","<div class='video'>"+videoBox(e.n)+"</div>");
});

/* ---------- page turn sound ---------- */
let soundOn=load("snd",true),ac=null;
function rustle(){
  if(!soundOn||!ac)return;
  const n=ac.sampleRate*.18,buf=ac.createBuffer(1,n,ac.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n)*.12;
  const s=ac.createBufferSource(),f=ac.createBiquadFilter();f.type="highpass";f.frequency.value=1500;s.buffer=buf;s.connect(f);f.connect(ac.destination);s.start();
}
$("snd").textContent=soundOn?"🔊":"🔇";

let last=cur;
const oldMark=mark;
mark=function(){
  oldMark();
  if(cur!==last){
    last=cur;quiet();rustle();
    document.querySelectorAll(".video iframe").forEach(v=>v.remove());
  }
  [cur,cur+1].forEach(i=>{const b=book.children[i]&&book.children[i].querySelector(".photo");if(b)photo(b)});
};
mark();

document.addEventListener("click",ev=>{
  const A=window.AudioContext||window.webkitAudioContext;
  if(!ac&&A)ac=new A();if(ac&&ac.state==="suspended")ac.resume();
  const b=ev.target.closest("button");if(!b)return;
  const sec=b.closest("section"),d=b.dataset;
  if(b.id==="snd"){soundOn=!soundOn;save("snd",soundOn);b.textContent=soundOn?"🔊":"🔇";if(!soundOn)quiet()}
  else if(d.read!==undefined){
    if(window.speechSynthesis&&speechSynthesis.speaking){quiet();return}
    quiet();
    const parts=[sec.querySelector("h2").textContent,...[...sec.querySelectorAll("li, .box p")].map(x=>x.textContent)];
    parts.forEach(t=>say(t));
  }
  else if(d.coach!==undefined){if(coachTimer)quiet();else coach(sec,EX.find(x=>x.page===cur))}
  else if(d.play){
    const v=document.createElement("iframe");v.src="https://www.youtube-nocookie.com/embed/"+d.play+"?autoplay=1&playsinline=1&rel=0";
    v.allow="autoplay; encrypted-media; fullscreen";v.allowFullscreen=true;v.title="Exercise video";v.referrerPolicy="strict-origin-when-cross-origin";
    quiet();b.replaceWith(v);
  }
  else if(d.addvid){
    const box=b.closest(".video"),id=videoId(box.querySelector("input").value.trim());
    if(!id){box.querySelector("input").value="";box.querySelector("input").placeholder="That is not a YouTube link";return}
    const all=load("vid",{});all[d.addvid]=id;save("vid",all);box.innerHTML=videoBox(d.addvid);
  }
});
