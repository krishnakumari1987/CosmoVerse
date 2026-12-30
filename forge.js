const canvas=document.getElementById("forgeCanvas");
const ctx=canvas.getContext("2d");
const recipesEl=document.getElementById("recipes");
const starCountEl=document.getElementById("starCount");
const heatReadout=document.getElementById("heatReadout");
const missionStatus=document.getElementById("missionStatus");
const recipeReadout=document.getElementById("recipeReadout");
const fusionMarker=document.getElementById("fusionMarker");
const heatButton=document.getElementById("heatButton");
const resetButton=document.getElementById("resetButton");
const recipes=[
 {id:"red",name:"Red dwarf",tag:"Low mass",color:"#ff9d72",heat:38,size:.62},
 {id:"yellow",name:"Yellow star",tag:"Solar mass",color:"#ffe18a",heat:68,size:.82},
 {id:"blue",name:"Blue giant",tag:"High mass",color:"#78cfff",heat:84,size:1.05},
 {id:"white",name:"White dwarf",tag:"Dense core",color:"#eff7ff",heat:74,size:.48}
];
let width=0,height=0,dpr=1,selected=null,heat=20,heating=false,stars=0,forged=[],last=0;

function resize(){
 const rect=canvas.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);width=rect.width;height=rect.height;canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
}
function renderRecipes(){
 recipesEl.replaceChildren();
 recipes.forEach(r=>{
  const b=document.createElement("button");b.type="button";b.className=`recipe ${selected===r.id?"selected":""}`;b.innerHTML=`<strong>${r.name}</strong><small>${r.tag}</small>`;
  b.onclick=()=>{selected=r.id;heat=20;heatReadout.textContent="20%";recipeReadout.textContent=`RECIPE: ${r.name.toUpperCase()}`;missionStatus.textContent=`${r.name} selected. Hold the heat control until the marker enters the fusion window.`;renderRecipes()};
  recipesEl.append(b);
 });
}
function reset(){selected=null;heat=20;heating=false;stars=0;forged=[];heatReadout.textContent="20%";starCountEl.textContent="0";recipeReadout.textContent="RECIPE: NONE";missionStatus.textContent="Select a stellar recipe and begin heating.";fusionMarker.style.left="20%";renderRecipes()}
function update(dt){
 if(!selected||!heating)return;
 heat=Math.min(100,heat+dt*28);
 heatReadout.textContent=`${Math.ceil(heat)}%`;fusionMarker.style.left=`${heat}%`;
 if(heat>=100){heat=100;heating=false;attemptForge()}
}
function attemptForge(){
 const recipe=recipes.find(r=>r.id===selected);
 const inWindow=heat>=58&&heat<=76;
 if(recipe.id==="yellow"&&inWindow||recipe.id==="red"&&heat>=30&&heat<=48||recipe.id==="white"&&heat>=68&&heat<=84||recipe.id==="blue"&&heat>=78&&heat<=94){
  stars++;starCountEl.textContent=stars;forged.push({recipe,x:Math.random()*.2+.4,y:Math.random()*.18+.38,life:1});
  missionStatus.textContent=`${recipe.name} forged successfully. Fusion has stabilized.`;heating=false;
 }else{
  missionStatus.textContent=`Fusion missed the ${recipe.name} window. Lower the heat and try again.`;
  heat=20;heatReadout.textContent="20%";fusionMarker.style.left="20%";
 }
}
function draw(){
 ctx.clearRect(0,0,width,height);
 const bg=ctx.createRadialGradient(width*.5,height*.5,20,width*.5,height*.5,width*.75);bg.addColorStop(0,"#49301f");bg.addColorStop(.24,"#17101a");bg.addColorStop(1,"#050711");ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
 const cx=width*.5,cy=height*.5,time=performance.now()/1000;
 ctx.save();ctx.translate(cx,cy);
 ctx.strokeStyle="rgba(255,173,104,.12)";ctx.lineWidth=2;for(let i=0;i<4;i++){ctx.beginPath();ctx.ellipse(0,0,Math.min(width,height)*(.19+i*.08),Math.min(width,height)*(.06+i*.028),time*.05+i,.1,Math.PI*1.8);ctx.stroke()}
 const recipe=recipes.find(r=>r.id===selected);
 const active=recipe?heat/100:0.2,coreRadius=Math.min(width,height)*(.09+.05*active);
 ctx.shadowBlur=35+heat*.35;ctx.shadowColor=recipe?recipe.color:"#ffad68";
 const core=ctx.createRadialGradient(-coreRadius*.25,-coreRadius*.25,2,0,0,coreRadius);core.addColorStop(0,"#fffef2");core.addColorStop(.25,recipe?recipe.color:"#fff1a4");core.addColorStop(.7,"#ff7e43");core.addColorStop(1,"rgba(255,90,55,.12)");
 ctx.fillStyle=core;ctx.beginPath();ctx.arc(0,0,coreRadius*(1+Math.sin(time*8)*.025),0,Math.PI*2);ctx.fill();
 ctx.strokeStyle="rgba(255,220,158,.38)";
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2+time*(i%2?.4:-.25),r=coreRadius*(.75+Math.sin(time*3+i)*.14);ctx.beginPath();ctx.moveTo(Math.cos(a)*r,Math.sin(a)*r);ctx.quadraticCurveTo(Math.cos(a+.5)*r*1.35,Math.sin(a+.5)*r*1.35,Math.cos(a+1)*r*.7,Math.sin(a+1)*r*.7);ctx.stroke()}
 ctx.restore();
 forged.forEach(s=>{
  const x=s.x*width,y=s.y*height,r=Math.min(width,height)*.025*s.recipe.size;
  ctx.save();ctx.shadowBlur=18;ctx.shadowColor=s.recipe.color;ctx.fillStyle=s.recipe.color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.restore();
 });
}
function loop(now){const dt=Math.min(.035,(now-last)/1000||0);last=now;update(dt);draw();requestAnimationFrame(loop)}
heatButton.addEventListener("pointerdown",()=>{if(selected){heating=true;missionStatus.textContent="Heating core. Watch the fusion stability marker.";}});
heatButton.addEventListener("pointerup",()=>{if(selected&&heating){heating=false;attemptForge()}});
heatButton.addEventListener("pointerleave",()=>{if(heating){heating=false;attemptForge()}});
heatButton.addEventListener("pointercancel",()=>{if(heating){heating=false;attemptForge()}});
heatButton.addEventListener("click",()=>{if(!selected)missionStatus.textContent="Select a stellar recipe first.";});
resetButton.onclick=reset;
window.addEventListener("keydown",e=>{if(e.key===" "&&selected&&!e.repeat){heating=true;e.preventDefault()}});
window.addEventListener("keyup",e=>{if(e.key===" "&&heating){heating=false;attemptForge()}});
window.addEventListener("resize",resize);resize();reset();last=performance.now();requestAnimationFrame(loop);
