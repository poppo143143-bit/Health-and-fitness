/* page flips, tap sparkles and the free version mark */
(function(){
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* watermark shows until Premium is open */
const before=window.onPremium;
const stamp=()=>document.body.classList.toggle("free",!window.premiumOpen);
window.onPremium=()=>{if(before)before();stamp()};
stamp();

/* the page you are on comes to life */
let shown=null;
const markOld=mark;
mark=function(){
  markOld();
  const s=book.children[cur];if(s===shown)return;
  if(shown)shown.classList.remove("here");
  shown=s;s.classList.add("here");
};
const goOld=go;
go=function(i){
  const back=i<cur;
  [...book.children].forEach(s=>s.classList.remove("turn","back"));
  const s=book.children[Math.max(0,Math.min(P.length-1,i))];if(s&&back)s.classList.add("back");
  goOld(i);
};

/* pages bend as you swipe */
let waiting=false;
function bend(){
  waiting=false;
  const w=book.clientWidth,x=book.scrollLeft,m=Math.floor(x/w);
  for(let i=Math.max(0,m-1);i<=Math.min(book.children.length-1,m+2);i++){
    const p=book.children[i].firstElementChild,d=Math.max(-1,Math.min(1,(i*w-x)/w));
    const flat=Math.abs(d)<.01;
    p.style.transformOrigin=d>0?"left center":"right center";
    p.style.transform=flat?"":"perspective(1100px) rotateY("+(-d*38)+"deg)";
    p.style.filter=flat?"":"brightness("+(1-Math.abs(d)*.22)+")";
  }
}
if(!calm)book.addEventListener("scroll",()=>{if(!waiting){waiting=true;requestAnimationFrame(bend)}},{passive:true});

/* floating things on the cover and chapter pages */
document.querySelectorAll(".coverpage .paper,.opener .paper").forEach(p=>{
  const ico=p.querySelector(".ico"),set=["✨","⭐",ico?ico.textContent:"💪","💛","🍎","💪"];
  set.forEach((t,i)=>{const b=document.createElement("span");b.className="bubble";b.setAttribute("aria-hidden","true");b.textContent=t;b.style.left=(6+i*16)+"%";b.style.animationDelay=(i*1.1)+"s";p.appendChild(b)});
});

/* sparkles and wiggles when tapped */
function burst(x,y){
  for(let i=0;i<7;i++){
    const s=document.createElement("span"),a=i/7*Math.PI*2;
    s.className="spark";s.textContent=["✨","⭐","💛","💖","💫"][i%5];
    s.style.left=(x-9)+"px";s.style.top=(y-9)+"px";
    s.style.setProperty("--x",Math.cos(a)*55+"px");s.style.setProperty("--y",Math.sin(a)*55+"px");
    document.body.appendChild(s);setTimeout(()=>s.remove(),750);
  }
}
document.addEventListener("click",ev=>{
  const t=ev.target.closest("button,a.btn,h1,h2,h3,.ico,.dish,.box,.tag,.pills span,.badge,.photo img");
  if(!t||calm)return;
  if(ev.clientX||ev.clientY)burst(ev.clientX,ev.clientY);
  if(t.matches("button,a"))return;
  t.classList.remove("wiggle");void t.offsetWidth;t.classList.add("wiggle");
  setTimeout(()=>t.classList.remove("wiggle"),650);
});
mark();
})();
