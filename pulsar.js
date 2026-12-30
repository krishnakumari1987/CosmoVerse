const canvas=document.getElementById("pulsarCanvas");
const ctx=canvas.getContext("2d");
const pulseCount=document.getElementById("pulseCount");
const stabilityEl=document.getElementById("stability");
const stabilityBar=document.getElementById("stabilityBar");
const missionStatus=document.getElementById("missionStatus");
const speedReadout=document.getElementById("speedReadout");
const startButton=document.getElementById("startButton");
const keys={left:false,right:false};
let width=0,height=0,dpr=1,running=false,score=0,stability=100,last=0,speed=1,playerX=.5,objects=[],rings=[];

function resize(){
 const rect=canvas.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);width=rect.width;height=rect.height;canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
 for(let i=0;i<18;i++)rings.push({z:i/18});
}
function spawn(){
 const safe=Math.random()>.18;
 objects.push({x:.12+Math.random()*.76,z:1,type:safe?"pulse":"rift",spin:Math.random()*6});
}
function reset(){
 score=0;stability=100;speed=1;playerX=.5;objects=[];rings=[];
 pulseCount.textContent="0";stabilityEl.textContent="100%";stabilityBar.style.width="100%";speedReadout.textContent="WARP 1.0";
 missionStatus.textContent="Align with a cyan pulse to begin.";
}
function start(){reset();running=true;startButton.textContent="Restart tunnel";startButton.onclick=start;last=performance.now();requestAnimationFrame(loop)}
function update(dt){
 if(keys.left)playerX-=1.25*dt;if(keys.right)playerX+=1.25*dt;playerX=Math.max(.08,Math.min(.92,playerX));
 speed=1+score*.035;
 if(Math.random()<dt*.9*speed)spawn();
 objects.forEach(o=>o.z-=dt*.38*speed);
 objects=objects.filter(o=>{
  if(o.z>-0.05)return true;
  const dx=Math.abs(o.x-playerX);
  if(dx<.065){
   if(o.type==="pulse"){score++;stability=Math.min(100,stability+3);missionStatus.textContent="Pulse acquired. Rhythm synchronized."}
   else{stability-=18;missionStatus.textContent="Temporal rift hit. Stabilizers reduced."}
   pulseCount.textContent=score;stabilityEl.textContent=`${Math.ceil(stability)}%`;stabilityBar.style.width=`${stability}%`;speedReadout.textContent=`WARP ${speed.toFixed(1)}`;
  }else if(o.type==="pulse"&&o.z<-.01){stability=Math.max(0,stability-2)}
  return false;
 });
 if(stability<=0){running=false;missionStatus.textContent=`Tunnel collapsed after ${score} pulses. Try again.`;startButton.textContent="Retry tunnel";}
}
function project(o){
 const depth=Math.max(.02,o.z),scale=1-depth,perspective=.08+scale*.92;
 return{x:width*.5+(o.x-.5)*width*perspective,y:height*(.08+depth*.84),radius:(1-depth)*18+2};
}
function draw(){
 ctx.clearRect(0,0,width,height);
 const bg=ctx.createRadialGradient(width*.5,height*.08,5,width*.5,height*.5,width*.75);bg.addColorStop(0,"#8e7dff");bg.addColorStop(.18,"#192163");bg.addColorStop(1,"#050615");ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
 ctx.save();ctx.translate(width*.5,height*.08);ctx.rotate(performance.now()/9000);
 for(let i=0;i<16;i++){ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(i/16*Math.PI*2)*width*.7,Math.sin(i/16*Math.PI*2)*height*.9);ctx.strokeStyle=`rgba(113,223,255,${.025+(i%3)*.018})`;ctx.stroke()}ctx.restore();
 const time=performance.now()/1000;
 for(let i=0;i<28;i++){const z=((i/28+time*.05*speed)%1);const x=.5+(Math.sin(i*2.13+time*.8)*.42)*(1-z);const y=height*(.08+z*.84);const r=1+(1-z)*4;ctx.fillStyle=`rgba(200,220,255,${.15+(1-z)*.55})`;ctx.beginPath();ctx.arc(width*x,y,r,0,Math.PI*2);ctx.fill()}
 rings.forEach((r,i)=>{r.z=(r.z+0.006*speed)%1;const radius=20+r.z*Math.max(width,height)*.55;ctx.beginPath();ctx.ellipse(width*.5,height*.08,radius,radius*.38,0,0,Math.PI*2);ctx.strokeStyle=`rgba(155,178,255,${.08*(1-r.z)})`;ctx.lineWidth=2;ctx.stroke()});
 objects.slice().sort((a,b)=>b.z-a.z).forEach(o=>{const p=project(o);ctx.save();ctx.translate(p.x,p.y);if(o.type==="pulse"){ctx.rotate(time*2+o.spin);ctx.shadowBlur=18;ctx.shadowColor="#71dfff";ctx.strokeStyle="#71dfff";ctx.fillStyle="rgba(113,223,255,.38)";ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<8;i++){const a=i/8*Math.PI*2,rr=p.radius*(i%2?1:.55);ctx[i?"lineTo":"moveTo"](Math.cos(a)*rr,Math.sin(a)*rr)}ctx.closePath();ctx.fill();ctx.stroke()}else{ctx.shadowBlur=14;ctx.shadowColor="#ff668f";ctx.fillStyle="rgba(255,102,143,.15)";ctx.strokeStyle="#ff668f";ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,p.radius,0,Math.PI*2);ctx.moveTo(-p.radius*.7,-p.radius*.7);ctx.lineTo(p.radius*.7,p.radius*.7);ctx.moveTo(p.radius*.7,-p.radius*.7);ctx.lineTo(-p.radius*.7,p.radius*.7);ctx.stroke()}ctx.restore()});
 const px=width*(.5+(playerX-.5)*.86),py=height*.82;ctx.save();ctx.translate(px,py);ctx.rotate(Math.sin(time*4)*.04);ctx.shadowBlur=24;ctx.shadowColor="#71dfff";ctx.fillStyle="#d9fbff";ctx.beginPath();ctx.moveTo(0,-22);ctx.lineTo(16,14);ctx.lineTo(0,8);ctx.lineTo(-16,14);ctx.closePath();ctx.fill();ctx.fillStyle="#71dfff";ctx.beginPath();ctx.moveTo(-7,13);ctx.lineTo(0,35+Math.sin(time*10)*6);ctx.lineTo(7,13);ctx.fill();ctx.restore();
}
function loop(now){const dt=Math.min(.035,(now-last)/1000||0);last=now;if(running)update(dt);draw();requestAnimationFrame(loop)}
window.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key.toLowerCase()==="a")keys.left=true;if(e.key==="ArrowRight"||e.key.toLowerCase()==="d")keys.right=true});
window.addEventListener("keyup",e=>{if(e.key==="ArrowLeft"||e.key.toLowerCase()==="a")keys.left=false;if(e.key==="ArrowRight"||e.key.toLowerCase()==="d")keys.right=false});
document.querySelectorAll("[data-direction]").forEach(b=>{
    const dir=b.dataset.direction;
    const set=v=>{keys[dir]=v};
    b.addEventListener("pointerdown",event=>{event.preventDefault();b.setPointerCapture?.(event.pointerId);set(true)});
    b.addEventListener("pointerup",()=>set(false));
    b.addEventListener("pointercancel",()=>set(false));
    b.addEventListener("pointerleave",()=>set(false));
});
startButton.onclick=start;window.addEventListener("resize",resize);resize();reset();draw();
