const FOOD = [
 {n:"Malunggay",g:"Vegetables",b:"Has vitamins A and C.",d:"Malunggay soup",m:"15 min",i:["2 cups malunggay leaves","3 cups water","1 onion","ginger","a little salt"],s:["Boil water with onion and ginger.","Add a little salt.","Add malunggay, cook 2 minutes."]},
 {n:"Kalabasa and sitaw",g:"Vegetables",b:"Vitamin A and fiber.",d:"Ginisang kalabasa",m:"25 min",i:["2 cups kalabasa, cubed","1 bunch sitaw","garlic, onion, tomato","1 tbsp oil","1/2 cup water"],s:["Sauté garlic, onion and tomato.","Add kalabasa and water. Cover 10 minutes.","Add sitaw and cook 5 minutes."]},
 {n:"Monggo",g:"Protein",b:"Plant protein and fiber.",d:"Ginisang monggo",m:"45 min",i:["1 cup monggo","4 cups water","garlic, onion, tomato","1 tbsp oil","malunggay leaves"],s:["Boil monggo until soft.","Sauté garlic, onion and tomato.","Mix with monggo and simmer.","Add malunggay at the end."]},
 {n:"Bangus",g:"Protein",b:"Protein and healthy fats.",d:"Grilled bangus",m:"30 min",i:["1 cleaned bangus","tomato and onion","calamansi","a little salt"],s:["Fill the fish with tomato and onion.","Wrap in banana leaf or foil.","Grill each side until the meat is white and flakes."]},
 {n:"Chicken",g:"Protein",b:"Protein for muscles.",d:"Chicken tinola",m:"45 min",i:["500 g chicken","ginger, garlic, onion","green papaya or sayote","malunggay or sili leaves","5 cups water"],s:["Sauté ginger, garlic and onion.","Add chicken and cook a few minutes.","Add water and simmer 25 minutes.","Add papaya until soft, then the leaves.","Make sure no pink is left in the chicken."]},
 {n:"Egg",g:"Protein",b:"Cheap, easy protein.",d:"Boiled egg",m:"12 min",i:["eggs","water"],s:["Cover eggs with water and boil.","Cook 10 minutes.","Cool in cold water, then peel."]},
 {n:"Brown rice",g:"Energy food",b:"More fiber than white rice.",d:"Cooked brown rice",m:"50 min",i:["1 cup brown rice","2 1/2 cups water"],s:["Wash the rice.","Boil with the water.","Cover, use low heat about 40 minutes."]},
 {n:"Kamote",g:"Energy food",b:"Fiber and energy.",d:"Boiled kamote",m:"30 min",i:["kamote","water"],s:["Wash well.","Boil until a fork goes in easily.","Peel and eat."]},
 {n:"Banana",g:"Fruits",b:"Potassium and quick energy.",d:"Banana and papaya bowl",m:"5 min",i:["1 banana","1 cup ripe papaya","calamansi"],s:["Slice the fruits.","Squeeze calamansi on top."]}
];
const FGROUPS = ["All","Vegetables","Protein","Energy food","Fruits"];
let fgroup = "All", fquery = "";

function foodList(){
  app.innerHTML = "<h2>Healthy food</h2><input id='fq' type='search' placeholder='Search food or dish'>"+
    "<div class='chips'>"+FGROUPS.map(g=>"<button data-group='"+g+"' class='"+(g===fgroup?"on":"")+"'>"+g+"</button>").join("")+"</div><div id='foods'></div>";
  const q = document.getElementById("fq");
  q.value = fquery;
  q.oninput = ()=>{fquery=q.value;foodItems();};
  foodItems();
}

function foodItems(){
  const w = fquery.trim().toLowerCase();
  const found = FOOD.map((f,i)=>({f,i})).filter(x=>(fgroup==="All"||x.f.g===fgroup)&&(x.f.n+" "+x.f.d).toLowerCase().includes(w));
  document.getElementById("foods").innerHTML = found.map(x=>"<button class='card' data-food='"+x.i+"'><b>"+x.f.n+"</b><small>"+x.f.d+" · "+x.f.m+"</small></button>").join("") || "<p class='card'>No food found.</p>";
}

function recipe(i){
  const f = FOOD[i];
  app.innerHTML = "<h2>"+f.d+"</h2><p>"+f.g+" · "+f.m+"</p><p>"+f.b+"</p><h2>You need</h2><ol>"+f.i.map(x=>"<li>"+x+"</li>").join("")+"</ol><h2>How to cook</h2><ol>"+f.s.map(x=>"<li>"+x+"</li>").join("")+"</ol><button class='btn' data-go='food'>Back to food list</button>";
  scrollTo(0,0);
}

const oldShow = show;
show = function(tab){
  oldShow(tab);
  if(tab==="food") foodList();
};

document.addEventListener("click",ev=>{
  const b = ev.target.closest("button");
  if(!b) return;
  if(b.dataset.group){fgroup=b.dataset.group;foodList();}
  else if(b.dataset.food) recipe(+b.dataset.food);
});
