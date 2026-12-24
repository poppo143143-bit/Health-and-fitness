/* Moving figures. A frame is 11 points (x y):
   head, shoulder, hip, knee, foot, knee2, foot2, elbow, hand, elbow2, hand2 */
const STAND="60 16,60 26,60 56,60 74,60 92,60 74,60 92,60 40,60 54,60 40,60 54";
const FRONT="60 16,60 26,60 56,53 74,49 92,67 74,71 92,50 40,44 54,70 40,76 54";
const SQ="58 34,54 43,42 66,66 70,60 92,66 70,60 92,68 50,82 46,68 50,82 46";
const PLU="24 48,34 53,66 66,84 78,102 90,84 78,102 90,34 71,34 90,34 71,34 90";
const PLD="24 68,34 73,66 77,84 84,102 90,84 84,102 90,48 80,34 90,48 80,34 90";
const PL="22 62,32 68,66 76,84 82,102 90,84 82,102 90,32 90,48 90,32 90,48 90";
const LYE="24 74,34 80,66 84,82 66,92 90,82 66,92 90";
const SIT="52 26,52 36,52 66,74 66,76 92,74 66,76 92";
const HINGE="34 36,42 42,70 56,64 74,66 92,64 74,66 92,44 56,46 70,44 56,46 70";
const TALLH="60 16,60 26,60 56,61 74,60 92,61 74,60 92,61 42,62 56,61 42,62 56";
const LUNGE="60 30,60 40,60 68,80 70,82 92,52 90,30 90,56 54,60 66,56 54,60 66";

/* name: [frame A, frame B, gear] */
const EXA={
"March in place":["60 16,60 26,60 56,76 58,72 76,60 74,60 92,50 40,44 50,72 38,80 28","60 16,60 26,60 56,60 74,60 92,76 58,72 76,72 38,80 28,50 40,44 50"],
"Arm circles":["60 16,60 26,60 56,53 74,49 92,67 74,71 92,42 24,24 18,78 24,96 18","60 16,60 26,60 56,53 74,49 92,67 74,71 92,42 34,24 42,78 34,96 42"],
"Leg swings":["60 16,60 26,60 56,76 66,90 78,60 74,60 92,44 34,30 36,62 40,64 54","60 16,60 26,60 56,46 70,30 80,60 74,60 92,44 34,30 36,62 40,64 54","W"],
"Wall push-up":["68 22,66 32,76 58,82 74,90 92,82 74,90 92,52 36,38 34,52 36,38 34","52 24,52 34,68 58,78 74,90 92,78 74,90 92,56 50,38 34,56 50,38 34","W"],
"Push-up":[PLU,PLD],
"Dumbbell bench press":[LYE+",30 60,30 44,42 60,42 44",LYE+",36 68,36 52,48 68,48 52","B d"],
"Superman":["24 76,34 80,66 82,82 84,100 86,82 84,100 86,20 84,8 86,20 84,8 86","24 66,36 76,66 82,82 80,100 70,82 80,100 70,22 72,8 62,22 72,8 62"],
"Dumbbell row":["34 36,42 42,70 52,70 72,68 92,58 70,84 90,40 58,40 74,36 54,30 68","34 36,42 42,70 52,70 72,68 92,58 70,84 90,56 38,48 54,36 54,30 68","B d1"],
"Lat pulldown":[SIT+",44 22,40 8,62 22,70 8",SIT+",38 44,42 30,66 44,66 30","S c60,2"],
"Deadlift":["34 40,42 46,68 62,70 74,60 92,70 74,60 92,46 62,48 78,46 62,48 78",TALLH,"b"],
"Overhead press":["60 16,60 26,60 56,53 74,49 92,67 74,71 92,42 40,44 24,78 40,76 24","60 18,60 28,60 58,53 75,49 92,67 75,71 92,46 14,48 2,74 14,72 2","d"],
"Biceps curl":["60 16,60 26,60 56,60 74,60 92,60 74,60 92,60 42,64 56,60 42,64 56","60 16,60 26,60 56,60 74,60 92,60 74,60 92,60 42,72 32,60 42,72 32","d1"],
"Chair dip":["46 24,46 34,48 62,70 66,86 92,70 66,86 92,34 46,38 60,34 46,38 60","46 40,46 50,48 78,70 72,86 92,70 72,86 92,28 52,38 60,28 52,38 60","H"],
"Plank":[PL,"22 60,32 66,66 73,84 81,102 90,84 81,102 90,32 90,48 90,32 90,48 90"],
"Side plank":["24 52,34 60,64 76,82 82,102 90,82 82,102 90,34 90,48 90,34 40,34 22","24 46,34 56,64 66,82 78,102 90,82 78,102 90,34 90,48 90,34 36,34 18"],
"Crunch":[LYE+",26 66,32 68,26 66,32 68","36 60,42 68,66 84,82 66,92 90,82 66,92 90,36 58,42 58,36 58,42 58"],
"Dead bug":["24 74,34 80,66 82,66 58,86 58,66 58,86 58,34 62,34 46,34 62,34 46","24 74,34 80,66 82,84 76,104 74,66 58,86 58,20 74,6 72,34 62,34 46"],
"Squat":[STAND,SQ],
"Goblet squat":["60 16,60 26,60 56,60 74,60 92,60 74,60 92,66 42,70 34,66 42,70 34","58 34,54 43,42 66,66 70,60 92,66 70,60 92,60 60,68 52,60 60,68 52","k"],
"Lunge":["60 16,60 26,60 54,70 72,74 92,50 72,46 92,56 40,60 52,56 40,60 52",LUNGE],
"Glute bridge":[LYE+",44 88,56 90,44 88,56 90","24 74,34 80,64 64,82 62,92 90,82 62,92 90,44 88,56 90,44 88,56 90"],
"Calf raise":["60 18,60 28,60 58,60 75,60 90,60 75,60 90,60 42,60 56,60 42,60 56","60 8,60 18,60 48,60 66,61 84,60 66,61 84,60 32,60 46,60 32,60 46","P"],
"Squat jump":[SQ,"60 6,60 16,60 46,62 62,58 78,62 62,58 78,66 4,72 -6,66 4,72 -6"],
"Skater hop":["46 26,48 36,46 62,36 76,34 92,56 74,72 80,34 44,26 54,60 44,70 38","74 26,72 36,74 62,64 74,48 80,84 76,86 92,60 44,50 38,86 44,94 54"],
"Short sprints":["70 18,66 28,56 54,76 64,72 86,40 70,22 72,52 36,44 48,78 40,88 30","70 18,66 28,56 54,40 70,22 72,76 64,72 86,78 40,88 30,52 36,44 48"],
"Walking":["60 16,60 26,60 56,70 73,78 92,52 74,42 90,54 40,50 53,66 40,72 52","60 16,60 26,60 56,52 74,42 90,70 73,78 92,66 40,72 52,54 40,50 53"],
"Jumping jacks":["60 16,60 26,60 56,57 74,56 92,63 74,64 92,50 40,48 54,70 40,72 54","60 12,60 22,60 52,44 68,32 86,76 68,88 86,42 16,48 2,78 16,72 2"],
"Jump rope":["60 16,60 26,60 56,58 74,58 92,62 74,62 92,46 40,36 46,74 40,84 46","60 8,60 18,60 48,56 66,58 82,64 66,62 82,46 32,36 38,74 32,84 38","r"],
"Stationary bike":["52 22,54 32,48 60,70 58,66 76,64 68,54 84,64 44,78 42,64 44,78 42","52 22,54 32,48 60,64 68,54 84,70 58,66 76,64 44,78 42,64 44,78 42","K"],
"Hamstring stretch":["62 20,60 30,54 56,66 72,80 92,50 74,52 92,66 42,68 54,66 42,68 54","76 40,68 44,48 58,64 74,80 92,48 76,52 92,72 58,76 70,72 58,76 70"],
"Quad stretch":[STAND,"60 16,60 26,60 56,60 74,60 92,64 76,44 62,44 34,30 34,54 46,44 62","W"],
"Chest stretch":["60 16,60 26,60 56,60 74,60 92,56 74,50 92,46 30,40 16,62 40,64 54","66 16,66 26,64 56,68 74,72 92,58 74,50 92,48 26,40 16,70 40,74 54","W"]
};

/* gym equipment: name: [frame A, frame B, gear, steps, safety] */
const BI=EXA["Biceps curl"],BE=EXA["Dumbbell bench press"],DL=EXA["Deadlift"],ROW=[HINGE,"34 36,42 42,70 56,64 74,66 92,64 74,66 92,58 36,52 56,58 36,52 56"];
const EQA={
"Dumbbell":[BI[0],BI[1],"d1","Choose a light weight;Stand tall, elbows by your sides;Curl up slowly;Lower slowly","Do not swing your body."],
"Barbell":[DL[0],DL[1],"b","Put the bar over the middle of your feet;Grip it, back flat;Push the floor and stand;Return with control","Learn with a coach and an empty bar."],
"Weight plates":["34 40,42 46,58 66,72 76,62 92,72 76,62 92,54 60,70 70,54 60,70 70",STAND.replace(/60 40,60 54/g,"70 40,82 42"),"b","Squat down to the plate;Hold it with both hands;Stand using your legs;Load both ends of a bar evenly","Keep fingers clear and use collars."],
"Kettlebell":["42 36,48 42,70 60,60 74,62 92,60 74,62 92,58 56,66 70,58 56,66 70","60 16,60 26,60 56,61 74,60 92,61 74,60 92,76 30,92 30,76 30,92 30","k","Stand with feet wide;Push hips back;Drive hips forward to swing;Let it swing back down","Power comes from the hips, not the arms."],
"EZ curl bar":[BI[0],BI[1],"b1","Hold the bent parts of the bar;Keep elbows still;Curl up;Lower slowly","Start light."],
"Medicine ball":["58 30,56 40,48 64,66 72,60 92,66 72,60 92,66 50,74 58,66 50,74 58","62 14,62 24,60 54,60 74,60 92,60 74,60 92,76 14,86 6,76 14,86 6","m","Hold the ball at your chest or hips;Bend your knees;Stand and throw or lift;Catch with soft arms","Keep clear of other people."],
"Smith machine":["62 24,60 34,52 62,72 72,66 92,72 72,66 92,48 42,58 34,48 42,58 34","64 16,62 26,62 56,64 74,66 92,64 74,66 92,50 34,60 26,50 34,60 26","M b","Set the safety stops;Stand under the bar;Twist to unhook;Squat and stand, then lock the hooks","Always set the stops."],
"Cable machine":[FRONT.replace("70 40,76 54","76 28,92 20"),FRONT.replace("70 40,76 54","68 42,50 52"),"R c112,6","Set the pulley height;Pick a light weight;Stand firm and pull smoothly;Return slowly","Check the pin is fully in."],
"Lat pulldown":[EXA["Lat pulldown"][0],EXA["Lat pulldown"][1],"S c60,2","Set the thigh pad;Hold the bar wide;Pull to your upper chest;Let it rise slowly","Do not pull behind your neck."],
"Leg press":["30 46,36 54,52 80,56 58,76 56,56 58,76 56,44 70,54 78,44 70,54 78","30 46,36 54,52 80,66 58,88 44,66 58,88 44,44 70,54 78,44 70,54 78","L p","Sit with back against the pad;Feet shoulder width on the platform;Push away;Return slowly","Do not lock your knees."],
"Leg extension":[SIT+",56 50,54 64,56 50,54 64","52 26,52 36,52 66,74 66,96 62,74 66,96 62,56 50,54 64,56 50,54 64","S f74,66","Line your knee with the pivot;Pad on lower shin;Straighten your legs;Lower slowly","Use moderate weight."],
"Leg curl":["52 26,52 36,52 66,74 66,96 62,74 66,96 62,56 50,54 64,56 50,54 64",SIT+",56 50,54 64,56 50,54 64","S f74,66","Line your knee with the pivot;Pad behind the ankle;Bend your knees;Return slowly","Keep hips on the seat."],
"Chest press":[SIT+",40 46,62 44,40 46,62 44",SIT+",70 40,88 40,70 40,88 40","S l100,90","Set handles at chest height;Back against the pad;Press forward;Return slowly","Do not lock your elbows hard."],
"Treadmill":["58 14,58 24,58 52,68 68,76 84,50 70,40 82,52 38,48 50,64 38,72 46","58 14,58 24,58 52,50 70,40 82,68 68,76 84,64 38,72 46,52 38,48 50","T","Clip on the safety key;Start walking slowly;Raise speed little by little;Slow down before stepping off","Never jump off a moving belt."],
"Stationary bike":[EXA["Stationary bike"][0],EXA["Stationary bike"][1],"K","Set the seat at hip height;Start with low resistance;Pedal smoothly;Cool down for 5 minutes","Knees slightly bent at the bottom."],
"Rowing machine":["52 36,54 46,48 72,72 58,86 76,72 58,86 76,68 52,86 52,68 52,86 52","26 34,30 44,42 72,64 70,86 76,64 70,86 76,24 62,42 56,24 62,42 56","O c108,56","Strap your feet;Push with legs first;Then lean back and pull;Return arms, body, then knees","Keep your back straight."],
"Elliptical":["58 14,58 24,58 52,68 68,72 84,54 70,44 88,66 34,78 30,52 40,50 52","58 14,58 24,58 52,54 70,44 88,68 68,72 84,52 40,50 52,66 34,78 30","E","Step on while holding the rails;Start slow;Move legs and arms together;Stop fully before stepping off","Stand tall."],
"Stair climber":["58 10,58 20,56 48,74 54,70 72,56 66,54 86,66 34,78 40,66 34,78 40","58 10,58 20,56 48,56 66,54 86,74 54,70 72,66 34,78 40,66 34,78 40","A","Hold the rails lightly;Start at a low level;Take full steps;Slow down before stopping","Do not lean heavily on your arms."],
"Squat rack":[EXA["Squat"][0].replace(/60 40,60 54/g,"48 36,60 28"),SQ.replace(/68 50,82 46/g,"44 54,56 44"),"M b","Set the hooks at chest height;Set the safety pins;Step under and lift the bar;Squat, then walk it back","Use pins or a spotter."],
"Flat and incline bench":[BE[0],BE[1],"B d","Check the bench is locked;Feet flat on the floor;Keep head, back and hips on it;Press with control","Ask for a spotter with heavy weight."],
"Pull-up bar":["60 34,60 44,60 70,56 82,50 92,66 82,62 92,50 28,46 10,70 28,74 10","60 12,60 24,60 52,54 66,48 78,66 66,60 78,40 30,46 10,80 30,74 10","U","Grip a little wider than shoulders;Hang with straight arms;Pull your chin toward the bar;Lower fully","Use a band for help at first."],
"Resistance bands":[FRONT,FRONT.replace("50 40,44 54","40 26,24 22").replace("70 40,76 54","80 26,96 22"),"n","Stand on the middle of the band;Hold both ends;Lift your arms;Lower slowly","Check the band for tears."],
"Foam roller":["22 58,32 68,62 74,80 68,94 90,80 68,94 90,28 90,18 90,28 90,18 90","38 58,48 68,78 74,94 66,102 90,94 66,102 90,40 90,30 90,40 90,30 90","F","Put the roller under the muscle;Support with your hands;Roll slowly;Pause on tight spots","Do not roll joints or the lower back."],
"Plyo box":["40 34,36 43,26 66,48 70,42 92,48 70,42 92,30 56,18 58,30 56,18 58","86 6,86 16,86 40,88 54,86 68,88 54,86 68,96 24,104 16,96 24,104 16","X","Start with a low box;Bend and swing your arms;Jump and land softly;Step down","Step down, do not jump down."],
"Jump rope":[EXA["Jump rope"][0],EXA["Jump rope"][1],"r","Rope length reaches your armpits;Elbows close;Turn with your wrists;Take small hops","Use a flat, clear floor."],
"Exercise mat":[LYE+",44 88,56 90,44 88,56 90",EXA["Crunch"][1],"G","Lay it flat;Keep it clean and dry;Use it for floor work;Roll it up after","Wipe it after use."]
};

/* fixed parts of the drawing */
const FIXED={
W:"M22 8V94",B:"M20 88H80M30 88V94M70 88V94",H:"M22 62H46M26 62V94M42 62V94",
S:"M42 70H62M46 70V94M42 70V42",P:"M46 94H74",K:"M48 62L60 84L94 78M60 84H30M78 42L94 78M30 84V94M94 78V94",
M:"M30 2V94M92 2V94M24 94H98",R:"M112 2V94",L:"M36 84H66M26 50L48 88",T:"M22 90H98M92 90L84 44H76",
O:"M10 90H110M108 56V90M84 70L92 82",E:"M30 94H96M90 94V30",A:"M84 94V34M30 94H90M40 94V84H56V74H70",
U:"M30 10H90M30 10V94M90 10V94",X:"M70 70H104V94H70Z",G:"M10 94H112",F:""
};
const xy=f=>f.split(",").map(p=>p.trim().split(" ").map(Number));
function limbs(p,i){const L=k=>p[k].join(" ");return "M"+L(2)+"L"+L(3+i*2)+"L"+L(4+i*2)+"M"+L(1)+"L"+L(7+i*2)+"L"+L(8+i*2)}
function body(p){return "M"+p[1].join(" ")+"L"+p[2].join(" ")+limbs(p,0)}
/* side views where the far arm and leg are drawn lighter */
const SIDE=["March in place","Short sprints","Walking","Treadmill","Stationary bike","Elliptical","Stair climber"];
const moving=()=>!matchMedia("(prefers-reduced-motion: reduce)").matches;
/* 2 frames: move, hold, move back. More frames: a smooth loop */
function an(attr,v){
  const two=v.length===2,list=two?[v[0],v[0],v[1],v[1],v[0]]:v.concat(v[0]);
  return "<animate attributeName='"+attr+"' values='"+list.join(";")+"' "+(two?"keyTimes='0;0.12;0.5;0.62;1' dur='2.8s'":"dur='"+LOOP+"s'")+" repeatCount='indefinite'/>"}
let LOOP=1.2;
function circle(F,i,r,extra){const p=F.map(f=>Array.isArray(i)?i:f[i]);return "<circle cx='"+p[0][0]+"' cy='"+p[0][1]+"' r='"+r+"' "+(extra||"")+">"+an("cx",p.map(q=>q[0]))+an("cy",p.map(q=>q[1]))+"</circle>"}
function line(A,B){return "<line x1='"+A[0][0]+"' y1='"+A[0][1]+"' x2='"+B[0][0]+"' y2='"+B[0][1]+"'>"+an("x1",A.map(p=>p[0]))+an("y1",A.map(p=>p[1]))+an("x2",B.map(p=>p[0]))+an("y2",B.map(p=>p[1]))+"</line>"}
function path(d,extra){return "<path d='"+d[0]+"' "+(extra||"")+">"+an("d",d)+"</path>"}

/* real walking, running and pedalling cycles */
const r1=n=>Math.round(n*10)/10,pt=(p,len,a)=>[r1(p[0]+len*Math.sin(a)),r1(p[1]+len*Math.cos(a))];
const str=p=>p.map(q=>q.join(" ")).join(",");
function gait(o){return Array.from({length:12},(_,n)=>{
  const t=n/12*2*Math.PI,hip=[60,r1(o.y-o.bob*Math.abs(Math.cos(t)))],sh=[hip[0]+o.lean,hip[1]-29],head=[sh[0]+o.lean/3,sh[1]-10];
  const leg=u=>{const th=o.march?o.a*Math.max(0,Math.sin(u)):o.a*Math.sin(u),k=o.march?th:o.b*Math.max(0,Math.cos(u)),kn=pt(hip,19,th);return [kn,pt(kn,19,th-k)]};
  const arm=u=>{const a=-o.c*Math.sin(u),e=pt(sh,15,a);return [e,pt(e,14,a+o.bend)]};
  return str([head,sh,hip,...leg(t),...leg(t+Math.PI),...arm(t),...arm(t+Math.PI)]);
})}
/* feet follow a circle or oval, knees are worked out from them */
function pedal(o){return Array.from({length:12},(_,n)=>{
  const t=n/12*2*Math.PI;
  const leg=u=>{const f=[r1(o.c[0]+o.rx*Math.cos(u)),r1(o.c[1]+o.ry*Math.sin(u))],dx=f[0]-o.hip[0],dy=f[1]-o.hip[1],d=Math.min(37.9,Math.hypot(dx,dy));
    const a=Math.atan2(dx,dy)+Math.acos(d/38);return [pt(o.hip,19,a),f]};
  const arm=u=>{const h=[r1(o.hand[0]+o.swing*Math.cos(u)),o.hand[1]];return [[r1((o.sh[0]+h[0])/2),r1((o.sh[1]+h[1])/2+7)],h]};
  return str([o.head,o.sh,o.hip,...leg(t),...leg(t+Math.PI),...arm(t),...arm(t+Math.PI)]);
})}
const WALK=gait({y:57,bob:1.5,lean:2,a:.45,b:.9,c:.5,bend:.35});
const CYCLE={
"Walking":[WALK,1.3],"Treadmill":[WALK,1.3],
"Short sprints":[gait({y:56,bob:3,lean:9,a:.9,b:1.7,c:1,bend:1.5}),.7],
"March in place":[gait({y:56,bob:1,lean:0,a:1.3,b:0,c:.8,bend:1.2,march:true}),1.2],
"Stationary bike":[pedal({head:[62,20],sh:[58,30],hip:[46,56],c:[64,78],rx:8,ry:8,hand:[78,44],swing:0}),1.4],
"Elliptical":[pedal({head:[60,14],sh:[58,24],hip:[58,52],c:[62,85],rx:11,ry:4,hand:[74,36],swing:8}),1.6],
"Stair climber":[pedal({head:[60,8],sh:[58,18],hip:[56,46],c:[64,72],rx:5,ry:9,hand:[70,36],swing:2}),1.6]
};
/* scenery that slides past, so walking and running go somewhere */
const OUTDOOR=["Walking","Short sprints"];
function scenery(dur){
  const item=x=>"<g transform='translate("+x+" 0)'><path d='M20 94V72' stroke='#8d7a52' stroke-width='3'/><circle cx='20' cy='64' r='12' fill='#b2f2bb' stroke='none'/><path d='M70 99h16' stroke='#b08d3c' stroke-width='3'/></g>";
  return "<circle cx='104' cy='6' r='9' fill='#ffd43b' stroke='none'/><g>"+item(0)+item(120)+item(240)+"<animateTransform attributeName='transform' type='translate' from='0 0' to='-120 0' dur='"+dur+"s' repeatCount='indefinite'/></g>";
}

function fig(data,name){
  const cyc=CYCLE[name];if(cyc)LOOP=cyc[1];
  const F=(cyc?cyc[0]:data.slice(0,2)).map(xy),col=i=>F.map(f=>f[i]);let fixed="",gear="";
  (data[2]||"").split(" ").filter(Boolean).forEach(t=>{
    const k=t[0],n=t.slice(1).split(",").map(Number),iron="fill='#495057' stroke='#212529'";
    if(FIXED[k]!==undefined)fixed+=FIXED[k];
    if(k==="d")(n[0]===1?[8]:[8,10]).forEach(i=>gear+=circle(F,i,5,iron));
    if(k==="b")gear+=circle(F,8,t==="b1"?6:10,iron)+circle(F,8,2,"fill='#fff'");
    if(k==="k"||k==="m")gear+=circle(F,8,k==="m"?9:7,k==="m"?"fill='#c92a2a'":iron);
    if(k==="c")gear+=line(F.map(()=>n),col(8))+circle(F,8,3,iron);
    if(k==="l")gear+=line(F.map(()=>n),col(8));
    if(k==="f")gear+=circle(F,4,5,iron);
    if(k==="p"){const e=(dx,dy)=>F.map(f=>[f[4][0]+dx,f[4][1]+dy]);gear+=line(e(-9,-11),e(9,11))}
    if(k==="n")gear+=line(col(8),col(4))+line(col(10),col(6));
    if(k==="r")gear+=path(F.map((p,i)=>"M"+p[8].join(" ")+"Q60 "+(i?-40:150)+" "+p[10].join(" ")),"fill='none'");
    if(k==="F")gear+="<circle cx='62' cy='85' r='9' fill='#1864ab'/>";
  });
  return "<button class='stage' data-anim aria-label='Moving drawing of "+name+". Tap to pause or play'><svg class='fig' viewBox='-4 -10 128 112'><g fill='none' stroke-linecap='round' stroke-linejoin='round'>"+(OUTDOOR.includes(name)?scenery(name==="Walking"?5:2):"")+"<path d='M-4 95H124' stroke='#d9c9a3' stroke-width='3'/><path d='"+fixed+"' stroke='#8d7a52' stroke-width='3'/><g stroke='currentColor' stroke-width='5.5'>"+path(F.map(p=>limbs(p,1)),SIDE.includes(name)?"opacity='.4'":"")+path(F.map(body))+circle(F,0,8,"fill='#fff'")+"</g><g stroke='#b08d3c' stroke-width='2.5'>"+gear+"</g></g></svg><span>▶ tap to pause or play</span></button>";
}
