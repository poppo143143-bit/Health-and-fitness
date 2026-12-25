/* Premium: play your own songs while you exercise */
(function(){
const audio=new Audio();
let songs=[],at=0;
const i=page("My music","#c2255c",()=>""),sec=document.createElement("section");
sec.className="page";sec.style.setProperty("--c","#c2255c");
sec.innerHTML="<div class='paper'><div></div><div class='num'>"+(i+1)+"</div></div>";book.appendChild(sec);
const body=sec.querySelector(".paper>div");
const picker=document.createElement("input");picker.type="file";picker.accept="audio/*";picker.multiple=true;picker.style.display="none";picker.id="songs";document.body.appendChild(picker);
const mini=document.createElement("button");mini.id="mini";mini.hidden=true;mini.setAttribute("aria-label","Play or pause music");mini.dataset.mu="toggle";document.querySelector("nav").appendChild(mini);

function draw(){
  const head="<h2>🎵 My music</h2>";
  if(!window.premiumOpen){
    audio.pause();mini.hidden=true;
    body.innerHTML=head+"<div class='box'><b>🔒 This is a Premium feature.</b><p>Play your own songs while you exercise.</p></div><button class='btn gold' data-go='"+window.premiumPage+"'>Unlock Premium</button>";return;
  }
  body.innerHTML=head+"<p>Pick songs saved on your phone. They keep playing while you turn pages.</p><button class='btn gold' data-mu='pick'>➕ Choose songs</button>"+
    (songs.length?"<div class='two'><button class='btn' data-mu='prev'>⏮</button><button class='btn' data-mu='toggle'>"+(audio.paused?"▶ Play":"⏸ Pause")+"</button><button class='btn' data-mu='next'>⏭</button></div>"+
    songs.map((s,n)=>"<button class='row' data-mu='song' data-n='"+n+"'><span>"+(n===at?"🎶 ":"")+esc(s.name)+"</span></button>").join(""):"<p class='src'>No songs yet. Choose them again each time you open the app.</p>");
  mini.hidden=!songs.length;mini.textContent=audio.paused?"▶🎵":"⏸🎵";
}
function play(n){
  if(!songs.length)return;
  at=(n+songs.length)%songs.length;audio.src=songs[at].url;audio.play().catch(()=>draw());
}
picker.onchange=()=>{
  if(!picker.files.length)return;
  songs.forEach(s=>URL.revokeObjectURL(s.url));
  songs=[...picker.files].map(f=>({name:f.name.replace(/\.[^.]+$/,""),url:URL.createObjectURL(f)}));
  picker.value="";play(0);draw();
};
audio.onplay=audio.onpause=draw;
audio.onended=()=>play(at+1);
/* turn the music down while the coach is talking */
setInterval(()=>{if(!audio.paused)audio.volume=window.speechSynthesis&&speechSynthesis.speaking?.2:1},300);

document.addEventListener("click",ev=>{
  const b=ev.target.closest("button");if(!b)return;
  if(b.dataset.play!==undefined){audio.pause();return}
  const m=b.dataset.mu;if(!m||!window.premiumOpen)return;
  if(m==="pick")picker.click();
  else if(m==="toggle"){if(audio.paused)audio.play().catch(()=>{});else audio.pause()}
  else if(m==="prev")play(at-1);
  else if(m==="next")play(at+1);
  else if(m==="song")play(+b.dataset.n);
});
book.children[1].querySelector("h2").insertAdjacentHTML("afterend",jump(i,"🎵 My music"));
window.onPremium=draw;draw();mark();
})();
