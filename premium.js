/* Premium workout plans, opened with a code */
(function(){
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const b64=a=>btoa(String.fromCharCode(...new Uint8Array(a)));
const aes=(k,use)=>crypto.subtle.importKey("raw",k,"AES-GCM",false,[use]);
const open=async(k,box)=>crypto.subtle.decrypt({name:"AES-GCM",iv:bytes(box[0])},await aes(k,"decrypt"),bytes(box[1]));
const readPlans=async k=>JSON.parse(new TextDecoder().decode(await open(k,PREMIUM.data)));
let plans=null;
/* payment box shows only when both are filled in */
const PRICE="99",CONTACT="https://www.facebook.com/share/1HPRzafb4Q/";
const pay=()=>PRICE&&CONTACT?"<div class='box'><b>Buy Premium: ₱"+PRICE+" one time</b><p>1. Pay with GCash using this QR.</p><img src='gcash.png' alt='GCash QR code' style='display:block;width:100%;max-width:300px;margin:auto'><a class='btn' href='gcash.png' download='donut4u-gcash.png'>Save QR to my phone</a><p>2. Send your receipt to donut4u on Facebook.</p><a class='btn' href='"+CONTACT+"' target='_blank' rel='noopener'>Open donut4u on Facebook</a><p>3. You get your code. Type it below.</p></div>":"";

async function unlock(code){
  const clean=code.toUpperCase().replace(/[^A-Z0-9]/g,"");
  const base=await crypto.subtle.importKey("raw",new TextEncoder().encode(clean),"PBKDF2",false,["deriveBits"]);
  const kek=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:bytes(PREMIUM.salt),iterations:PREMIUM.iter},base,256);
  for(const box of PREMIUM.keys){
    let key;try{key=await open(kek,box)}catch(e){continue}
    plans=await readPlans(key);save("pk",b64(key));return true;
  }
  return false;
}

function add(title,col){
  const i=page(title,col,()=>""),s=document.createElement("section");
  s.className="page";s.style.setProperty("--c",col);
  s.innerHTML="<div class='paper'><div></div><div class='num'>"+(i+1)+"</div></div>";book.appendChild(s);
  return {i,body:s.querySelector(".paper>div")};
}
const home=add("Premium plans","#ae3ec9");
const pages=PREMIUM.list.map((p,n)=>add(/plan$/.test(p.name)?p.name:p.name+" plan",["#2b8a3e","#1971c2","#e8590c","#c2255c"][n%4]));

function drawHome(msg){
  home.body.innerHTML="<h2>⭐ Premium plans</h2>"+PREMIUM.list.map((p,n)=>jump(pages[n].i,(plans?"":"🔒 ")+p.icon+" "+p.name,p.weeks+" weeks")).join("")+
    (plans?"<div class='box'><b>✅ Premium is open on this phone.</b></div>":
    pay()+"<div class='box'><b>Have a code?</b><input id='pcode' placeholder='DH-XXXX-XXXX-XXXX' autocomplete='off' autocapitalize='characters' spellcheck='false' aria-label='Premium code'><button class='btn gold' data-pm='unlock'>Unlock Premium</button><p id='pmsg' aria-live='polite'>"+(msg||"No code yet? Pay, then send your receipt.")+"</p></div>");
}

const link=n=>{const e=EX.find(x=>x.n===n);return e?"<button class='name' data-go='"+e.page+"'>"+n:"<button class='name'>"+n};
function drawPlan(n){
  const info=PREMIUM.list[n],body=pages[n].body;
  const head="<span class='tag'>"+info.weeks+" weeks</span><h2>"+info.icon+" "+info.name+"</h2><p>"+info.who+"</p>";
  if(!plans){body.innerHTML=head+"<div class='box'><b>🔒 This is a Premium plan.</b></div><button class='btn gold' data-go='"+home.i+"'>Unlock Premium</button>";return}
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
  body.innerHTML=head+"<div class='bar'><i style='width:"+Math.round(count/total*100)+"%'></i></div><p>"+count+" of "+total+" workouts done</p><div class='box warn'>Rest at least 1 day each week. Stop if something hurts. Ask a doctor first if you have a health condition.</div>"+h;
}
const drawAll=()=>{drawHome();pages.forEach((p,n)=>drawPlan(n))};

book.children[1].querySelector("h2").insertAdjacentHTML("afterend",jump(home.i,"⭐ Premium plans"));
document.addEventListener("click",async ev=>{
  const b=ev.target.closest("button[data-pm]");if(!b)return;
  if(b.dataset.pm==="done"){const d=load("prog",{}),k=b.dataset.k;if(d[k])delete d[k];else d[k]=1;save("prog",d);drawPlan(+b.dataset.n);return}
  const code=$("pcode").value;if(!code.trim())return;
  if(!window.crypto||!crypto.subtle){$("pmsg").textContent="Open the app from its https link to unlock.";return}
  b.disabled=true;$("pmsg").textContent="Checking…";
  try{if(await unlock(code))drawAll();else drawHome("That code is not correct. Please check it.")}
  catch(e){drawHome("Something went wrong. Please try again.")}
});
drawAll();mark();
const saved=load("pk",null);
if(saved)readPlans(bytes(saved)).then(p=>{plans=p;drawAll()}).catch(()=>{});
})();
