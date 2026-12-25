/* Premium workout plans, opened with a code */
(function(){
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const b64=a=>btoa(String.fromCharCode(...new Uint8Array(a)));
const aes=(k,use)=>crypto.subtle.importKey("raw",k,"AES-GCM",false,[use]);
const open=async(k,box)=>crypto.subtle.decrypt({name:"AES-GCM",iv:bytes(box[0])},await aes(k,"decrypt"),bytes(box[1]));
const readPlans=async k=>{const d=JSON.parse(new TextDecoder().decode(await open(k,PREMIUM.data)));meals=d.meals;return d.plans};
let plans=null,meals=null;
/* payment box shows only when both are filled in */
const PRICE="99",CONTACT="https://www.facebook.com/share/1HPRzafb4Q/";
const pay=()=>PRICE&&CONTACT?"<div class='box'><b>Buy Premium: ₱"+PRICE+" one time</b><p>1. Pay with GCash using this QR.</p><img src='gcash.png' alt='GCash QR code' style='display:block;width:100%;max-width:300px;margin:auto'><a class='btn' href='gcash.png' download='donut4u-gcash.png'>Save QR to my phone</a><p>2. Copy your phone code.</p><textarea id='phc' readonly rows='3' aria-label='Your phone code'>"+phoneCode+"</textarea><button class='btn' data-pm='copy'>Copy phone code</button><p>3. Send your receipt photo and phone code to donut4u on Facebook.</p><a class='btn' href='"+CONTACT+"' target='_blank' rel='noopener'>Open donut4u on Facebook</a><p>4. Paste the unlock code you get below.</p></div>":"";

const url=a=>b64(a).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const unurl=t=>bytes(t.replace(/-/g,"+").replace(/_/g,"/"));
const EC={name:"ECDH",namedCurve:"P-256"};
let phoneCode="";

/* this phone's own key: the unlock code made for it works nowhere else */
async function phoneKey(){
  let jwk=load("phonekey",null);
  if(!jwk){
    const pair=await crypto.subtle.generateKey(EC,true,["deriveKey"]);
    jwk=await crypto.subtle.exportKey("jwk",pair.privateKey);save("phonekey",jwk);
  }
  const x=unurl(jwk.x),y=unurl(jwk.y),raw=new Uint8Array(65);raw[0]=4;raw.set(x,1);raw.set(y,33);
  phoneCode="PH-"+url(raw);
  return crypto.subtle.importKey("jwk",jwk,EC,false,["deriveKey"]);
}

async function unlock(code){
  const m=code.replace(/\s/g,"").match(/UL-([A-Za-z0-9_-]{151})/);
  if(!m)return false;
  try{
    const all=unurl(m[1]),mine=await phoneKey();
    const their=await crypto.subtle.importKey("raw",all.slice(0,65),EC,false,[]);
    const k=await crypto.subtle.deriveKey({name:"ECDH",public:their},mine,{name:"AES-GCM",length:256},false,["decrypt"]);
    const key=await crypto.subtle.decrypt({name:"AES-GCM",iv:new Uint8Array(12)},k,all.slice(65));
    plans=await readPlans(key);save("pk",b64(key));return true;
  }catch(e){return false}
}

function copy(t){
  const a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();
  const ok=document.execCommand("copy");a.remove();return ok;
}

function add(title,col){
  const i=page(title,col,()=>""),s=document.createElement("section");
  s.className="page";s.style.setProperty("--c",col);
  s.innerHTML="<div class='paper'><div></div><div class='num'>"+(i+1)+"</div></div>";book.appendChild(s);
  return {i,body:s.querySelector(".paper>div")};
}
const home=add("Premium plans","#ae3ec9");
const pages=PREMIUM.list.map((p,n)=>add(/plan$/.test(p.name)?p.name:p.name+" plan",["#2b8a3e","#1971c2","#e8590c","#c2255c","#0b7285","#d9480f","#6741d9","#a61e4d","#364fc7"][n%9]));

const total=()=>PREMIUM.list.length;
const sample=()=>{const w=PREMIUM.sample.workout,m=PREMIUM.sample.meal;return "<details><summary>🎁 Try free: a workout and a day of meals</summary><div class='day'><b>"+w.title+"</b>"+w.list.map(x=>"<div class='item'>"+link(x[0])+"<small>"+x[1]+"</small></button></div>").join("")+"</div><div class='day'><b>A day of meals</b><p>🌅 "+m.b+"<br>🍛 "+m.l+"<br>🍌 "+m.s+"<br>🌙 "+m.n+"</p></div></details>"};
const teaser=()=>"<div class='offer'><b>Unlock everything for ₱"+PRICE+"</b><p>One time. No monthly fee.</p><ul><li>💪 "+total()+" programs: gym, home, sports, running</li><li>🍲 2 weekly meal plans with shopping list</li><li>📈 Progress tracker with charts</li><li>🏆 Certificate for each finished program</li><li>🎵 Your own music while you train</li><li>🍩 No watermark</li></ul></div>"+sample();
function drawHome(msg){
  home.body.innerHTML="<h2>⭐ Premium plans</h2>"+(plans?"":teaser())+PREMIUM.list.map((p,n)=>jump(pages[n].i,(plans?"":"🔒 ")+p.icon+" "+p.name,p.weeks+" weeks")).join("")+
    (plans?"<div class='box'><b>✅ Premium is open on this phone.</b></div>":
    pay()+"<div class='box'><b>Have an unlock code?</b><textarea id='pcode' rows='4' placeholder='Paste it here (UL-...)' autocomplete='off' spellcheck='false' aria-label='Unlock code'></textarea><button class='btn gold' data-pm='unlock'>Unlock Premium</button><p id='pmsg' aria-live='polite'>"+(msg||"The code works only on this phone.")+"</p></div>");
}

const link=n=>{const e=EX.find(x=>x.n===n);return e?"<button class='name' data-go='"+e.page+"'>"+n:"<button class='name'>"+n};
function drawPlan(n){
  const info=PREMIUM.list[n],body=pages[n].body;
  const head="<span class='tag'>"+info.weeks+" weeks</span><h2>"+info.icon+" "+info.name+"</h2><p>"+info.who+"</p>";
  if(!plans){body.innerHTML=head+"<div class='box'><b>🔒 This is a Premium plan.</b></div>"+(n===0?sample():"")+"<button class='btn gold' data-go='"+home.i+"'>Unlock Premium</button>";return}
  const done=load("prog",{}),opened=[...body.querySelectorAll("details[open]")].map(d=>d.dataset.k);
  let h="",total=0,count=0;
  plans[n].phases.forEach(ph=>{
    for(let w=ph.from;w<=ph.to;w++){
      let inner="<p><b>"+ph.goal+"</b></p>",ok=0;
      ph.days.forEach((d,j)=>{
        const k=n+"-"+w+"-"+j;total++;if(done[k]){count++;ok++}
        inner+="<div class='day'><b>"+d.title+"</b>"+d.list.map(x=>"<div class='item'>"+link(x[0])+"<small>"+x[1]+"</small></button></div>").join("")+"<button class='btn"+(done[k]?" gold":"")+"' data-pm='done' data-k='"+k+"' data-n='"+n+"'>"+(done[k]?"✓ Done":"Mark workout done")+"</button></div>";
      });
      const id=n+"-"+w;
      h+="<details data-k='"+id+"'"+(opened.includes(id)?" open":"")+"><summary>Week "+w+" · "+ok+" of "+ph.days.length+" done</summary>"+inner+"</details>";
    }
  });
  body.innerHTML=head+(count===total?"<button class='btn gold' data-cert='"+n+"'>🏆 Get my certificate</button>":"")+"<div class='bar'><i style='width:"+Math.round(count/total*100)+"%'></i></div><p>"+count+" of "+total+" workouts done</p><div class='box warn'>Rest at least 1 day each week. Stop if something hurts. Ask a doctor first if you have a health condition.</div>"+h;
}
window.premiumPage=home.i;
const drawAll=()=>{drawHome();pages.forEach((p,n)=>drawPlan(n));window.premiumOpen=!!plans;window.premiumMeals=meals;if(window.onPremium)window.onPremium()};

book.children[1].querySelector("h2").insertAdjacentHTML("afterend",jump(home.i,"⭐ Premium plans"));
document.addEventListener("click",async ev=>{
  const b=ev.target.closest("button[data-pm]");if(!b)return;
  if(b.dataset.pm==="copy"){$("phc").select();b.textContent=copy($("phc").value)?"✓ Copied":"Press and hold the code to copy";return}
  if(b.dataset.pm==="done"){const d=load("prog",{}),k=b.dataset.k;if(d[k])delete d[k];else d[k]=1;save("prog",d);drawPlan(+b.dataset.n);return}
  const code=$("pcode").value;if(!code.trim())return;
  if(!window.crypto||!crypto.subtle){$("pmsg").textContent="Open the app from its https link to unlock.";return}
  b.disabled=true;$("pmsg").textContent="Checking…";
  try{if(await unlock(code))drawAll();else drawHome("That code does not work on this phone. Check that you pasted all of it.")}
  catch(e){drawHome("Something went wrong. Please try again.")}
});
drawAll();mark();
if(window.crypto&&crypto.subtle)phoneKey().then(()=>drawHome()).catch(()=>{});
const saved=load("pk",null);
if(saved)readPlans(bytes(saved)).then(p=>{plans=p;drawAll()}).catch(()=>{});
})();
