const canvas=document.getElementById("stringsCanvas");
const ctx=canvas.getContext("2d");
const galaxyCount=document.getElementById("galaxyCount");
const harmonyEl=document.getElementById("harmony");
const harmonyBar=document.getElementById("harmonyBar");
const missionStatus=document.getElementById("missionStatus");
const modeReadout=document.getElementById("modeReadout");
const resonateButton=document.getElementById("resonateButton");
let width=0,height=0,dpr=1,galaxies=0,harmony=50,strings=[],particles=[],drag=null;
let anchors=[
 {x:.18,y:.22},{x:.78,y:.18},{x:.28,y:.72},{x:.72,y:.68},{x:.48,y:.46}
];

function resize(){
 const rect=canvas.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);width=rect.width;height=rect.height;canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
 for(let i=0;i<30;i++)particles.push({x:Math.random()*width,y:Math.random()*height,r:Math.random()*1.4+.2,a:Math.random()*.7+.15});
}
function point(a){return{x:a.x*width,y:a.y*height}}
function distance(a,b){const pa=point(a),pb=point(b);return Math.hypot(pa.x-pb.x,pa.y-pb.y)}
function reset(){
 strings=[];galaxies=0;harmony=50;drag=null;
 galaxyCount.textContent="0";harmonyEl.textContent="50%";harmonyBar.style.width="50%";modeReadout.textContent="MODE: STANDARD";
 missionStatus.textContent="Create a resonant string between two anchors.";
}
function pointerPosition(event){
 const rect=canvas.getBoundingClientRect();
 return{x:event.clientX-rect.left,y:event.clientY-rect.top};
}
function nearestAnchor(pos,max=32){
 let nearest=-1,best=max;
 anchors.forEach((a,i)=>{const p=point(a),d=Math.hypot(p.x-pos.x,p.y-pos.y);if(d<best){nearest=i;best=d}});
 return nearest;
}
canvas.addEventListener("pointerdown",event=>{
 const pos=pointerPosition(event),index=nearestAnchor(pos);
 if(index>=0){drag={from:index,to:index};canvas.setPointerCapture(event.pointerId)}
});
canvas.addEventListener("pointermove",event=>{
 if(!drag)return;const pos=pointerPosition(event);const index=nearestAnchor(pos,28);drag.to=index>=0?index:pos;
});
canvas.addEventListener("pointerup",event=>{
 if(!drag)return;
 const pos=pointerPosition(event),to=nearestAnchor(pos);
 if(typeof drag.to==="number"&&drag.to!==drag.from&&to===drag.to){
  const exists=strings.some(s=>(s.a===drag.from&&s.b===drag.to)||(s.a===drag.to&&s.b===drag.from));
  if(!exists){strings.push({a:drag.from,b:drag.to,resonance:0,life:1});updateComposition()}
 }else{missionStatus.textContent="Stretch between two separate anchors."}
 drag=null;
});
canvas.addEventListener("pointercancel",()=>{drag=null});
function updateComposition(){
 harmony=Math.min(100,50+strings.length*9);
 strings.forEach(s=>harmony+=Math.min(12,Math.round(distance(anchors[s.a],anchors[s.b])/20)));
 harmony=Math.min(100,harmony);
 harmonyEl.textContent=`${harmony}%`;harmonyBar.style.width=`${harmony}%`;
 missionStatus.textContent=strings.length?`${strings.length} string${strings.length===1?"":"s"} stable. Resonate to form galaxies.`:"Create a resonant string between two anchors.";
 modeReadout.textContent=harmony>80?"MODE: HIGH HARMONY":harmony>65?"MODE: RESONANT":"MODE: STANDARD";
}
function resonate(){
 if(!strings.length){missionStatus.textContent="Connect at least two anchors before resonating.";return}
 galaxies=0;
 strings.forEach(s=>{s.resonance=1;s.life=1;const pa=point(anchors[s.a]),pb=point(anchors[s.b]),length=Math.hypot(pb.x-pa.x,pb.y-pa.y);if(length>90){galaxies++;createGalaxy((pa.x+pb.x)/2,(pa.y+pb.y)/2,length)}});
 galaxyCount.textContent=galaxies;
 harmony=Math.min(100,harmony+galaxies*5);harmonyEl.textContent=`${harmony}%`;harmonyBar.style.width=`${harmony}%`;
 missionStatus.textContent=galaxies?`${galaxies} galaxy${galaxies===1?"":"ies"} formed. The vacuum has a new shape.`:"The strings vibrated, but no galaxy reached resonance.";
}
function createGalaxy(x,y,length){
 const count=Math.min(90,Math.round(length*.45));
 for(let i=0;i<count;i++){const angle=i*.55+Math.random()*.4,r=Math.random()*Math.min(55,length*.16);particles.push({x:x+Math.cos(angle)*r,y:y+Math.sin(angle)*r,r:Math.random()*1.8+.5,a:Math.random(),galaxy:true,life:1,angle,radius:r,spin:(Math.random()-.5)*.3})}
}
function drawString(a,b,resonance){
 const pa=point(a),pb=point(b),time=performance.now()/1000,dx=pb.x-pa.x,dy=pb.y-pa.y,len=Math.hypot(dx,dy),nx=-dy/len,ny=dx/len;
 ctx.save();ctx.beginPath();
 for(let i=0;i<=28;i++){const t=i/28,x=pa.x+dx*t,y=pa.y+dy*t,wave=Math.sin(t*Math.PI*4+time*5*(1+resonance*2))*3*(1-Math.abs(t-.5)*.3)*(1+resonance);ctx.lineTo(x+nx*wave,y+ny*wave)}
 ctx.strokeStyle=resonance?"#dfc17a":"#78ddec";ctx.lineWidth=2+resonance*2;ctx.shadowBlur=resonance?24:10;ctx.shadowColor=resonance?"#dfc17a":"#78ddec";ctx.stroke();ctx.restore();
}
function draw(){
 ctx.clearRect(0,0,width,height);
 const bg=ctx.createRadialGradient(width*.5,height*.48,20,width*.5,height*.48,width*.72);bg.addColorStop(0,"#28204a");bg.addColorStop(.45,"#11122c");bg.addColorStop(1,"#050615");ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
 const time=performance.now()/1000;
 particles.forEach(p=>{
  ctx.globalAlpha=p.a;
  if(p.galaxy&&p.life){p.angle+=p.spin*.012;p.x+=Math.cos(p.angle)*.08;p.y+=Math.sin(p.angle)*.08}
  ctx.fillStyle=p.galaxy?"#dfc17a":"#b9c9ff";ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
 });ctx.globalAlpha=1;
 strings.forEach(s=>{drawString(anchors[s.a],anchors[s.b],s.resonance);if(s.resonance)s.resonance=Math.max(0,s.resonance-.012)});
 if(drag){const from=point(anchors[drag.from]),to=typeof drag.to==="number"?point(anchors[drag.to]):drag.to;ctx.save();ctx.setLineDash([7,7]);ctx.strokeStyle="rgba(120,221,236,.7)";ctx.beginPath();ctx.moveTo(from.x,from.y);ctx.lineTo(to.x,to.y);ctx.stroke();ctx.restore()}
 anchors.forEach((a,i)=>{
  const p=point(a);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(time*.18+i);
  ctx.shadowBlur=18;ctx.shadowColor="#b09af4";ctx.strokeStyle="#d8cfff";ctx.fillStyle="rgba(176,154,244,.18)";ctx.lineWidth=1.5;
  ctx.beginPath();for(let n=0;n<8;n++){const angle=n/8*Math.PI*2,r=n%2?14:7;ctx[n?"lineTo":"moveTo"](Math.cos(angle)*r,Math.sin(angle)*r)}ctx.closePath();ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.arc(0,0,4,0,Math.PI*2);ctx.fillStyle="#f1efff";ctx.fill();ctx.restore();
 });
 requestAnimationFrame(draw);
}
resonateButton.onclick=resonate;
window.addEventListener("keydown",event=>{if(event.key.toLowerCase()==="r"){reset();draw()}});
window.addEventListener("resize",resize);resize();reset();draw();
