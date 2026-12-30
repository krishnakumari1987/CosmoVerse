const canvas=document.getElementById("flareCanvas");
const ctx=canvas.getContext("2d");
const scoreEl=document.getElementById("score");
const satellitesEl=document.getElementById("satellites");
const energyBar=document.getElementById("energyBar");
const missionStatus=document.getElementById("missionStatus");
const stormReadout=document.getElementById("stormReadout");
const startButton=document.getElementById("startButton");
const keys={left:false,right:false};
let width=0,height=0,dpr=1,running=false,score=0,satelliteCount=3,shieldAngle=-Math.PI/2,energy=100,last=0,flares=[],particles=[];

function resize(){
 const rect=canvas.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);width=rect.width;height=rect.height;canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
}
function reset(){score=0;satelliteCount=3;shieldAngle=-Math.PI/2;energy=100;flares=[];particles=[];scoreEl.textContent="0";satellitesEl.textContent="3";energyBar.style.width="100%";stormReadout.textContent="STORM: LOW";missionStatus.textContent="The Sun is stable. Activate the defense array."}
function start(){reset();running=true;startButton.textContent="Restart defense";last=performance.now();requestAnimationFrame(loop)}
function spawn(){
 const angle=Math.random()*Math.PI*2;
 flares.push({angle,start:0,z:1,speed:.42+Math.random()*.16+score*.012,spin:Math.random()*4});
}
function sunCenter(){return{x:width*.5,y:height*.5}}
function update(dt){
 if(keys.left)shieldAngle-=2.1*dt;if(keys.right)shieldAngle+=2.1*dt;
 if(keys.left||keys.right)energy=Math.max(0,energy-dt*8);else energy=Math.min(100,energy+dt*3);
 energyBar.style.width=`${energy}%`;
 if(Math.random()<dt*(.55+score*.018))spawn();
 flares.forEach(f=>f.z-=dt*f.speed);
 flares=flares.filter(f=>{
  if(f.z>0)return true;
  let diff=Math.atan2(Math.sin(f.angle-shieldAngle),Math.cos(f.angle-shieldAngle));
  if(Math.abs(diff)<.22&&energy>8){
   score++;energy=Math.min(100,energy+5);scoreEl.textContent=score;missionStatus.textContent="Solar flare deflected.";
   const c=sunCenter(),x=c.x+Math.cos(f.angle)*Math.min(width,height)*.32,y=c.y+Math.sin(f.angle)*Math.min(width,height)*.32;
   for(let i=0;i<12;i++)particles.push({x,y,vx:(Math.random()-.5)*110,vy:(Math.random()-.5)*110,life:1});
  }else{
   satelliteCount--;satellitesEl.textContent=Math.max(0,satelliteCount);missionStatus.textContent="Satellite shield penetrated.";
  }
  return false;
 });
 for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt*1.8;if(p.life<=0)particles.splice(i,1)}
 const level=score<8?"LOW":score<18?"ELEVATED":"SEVERE";stormReadout.textContent=`STORM: ${level}`;
 if(satelliteCount<=0){running=false;missionStatus.textContent=`Defense lost after ${score} deflections. Recalibrate and retry.`;startButton.textContent="Retry defense"}
}
function draw(){
 ctx.clearRect(0,0,width,height);
 const bg=ctx.createRadialGradient(width*.5,height*.5,20,width*.5,height*.5,width*.75);bg.addColorStop(0,"#5b2418");bg.addColorStop(.24,"#17101a");bg.addColorStop(1,"#050711");ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
 const c=sunCenter(),r=Math.min(width,height)*.17,time=performance.now()/1000;
 ctx.save();ctx.translate(c.x,c.y);
 ctx.shadowBlur=38;ctx.shadowColor="#ff7a42";
 for(let i=0;i<18;i++){const a=i/18*Math.PI*2+time*.06,rr=r*(.82+Math.sin(time*2+i)*.08);ctx.beginPath();ctx.moveTo(Math.cos(a)*r*.92,Math.sin(a)*r*.92);ctx.lineTo(Math.cos(a+(.18))*rr*1.25,Math.sin(a+(.18))*rr*1.25);ctx.lineTo(Math.cos(a)*r*1.12,Math.sin(a)*r*1.12);ctx.closePath();ctx.fillStyle=i%2?"rgba(255,174,78,.32)":"rgba(255,218,116,.24)";ctx.fill()}
 const sun=ctx.createRadialGradient(-r*.25,-r*.25,r*.08,0,0,r);sun.addColorStop(0,"#fff4a6");sun.addColorStop(.45,"#ffc45d");sun.addColorStop(1,"#ff7139");ctx.fillStyle=sun;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle="rgba(255,245,184,.22)";
 for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(Math.sin(i*2)*r*.25,Math.cos(i*3)*r*.24,r*(.12+i*.035),0,Math.PI*2);ctx.stroke()}
 ctx.restore();
 const orbit=Math.min(width,height)*.31;
 ctx.save();ctx.translate(c.x,c.y);ctx.strokeStyle="rgba(113,223,255,.12)";ctx.setLineDash([4,8]);ctx.beginPath();ctx.arc(0,0,orbit,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
 ctx.rotate(shieldAngle);ctx.shadowBlur=20;ctx.shadowColor="#71dfff";ctx.strokeStyle="#71dfff";ctx.lineWidth=7;ctx.beginPath();ctx.arc(0,0,orbit,-.22,.22);ctx.stroke();ctx.restore();
 flares.forEach(f=>{
  const z=Math.max(0,f.z),distance=Math.min(width,height)*(.19+(1-z)*.25);
  const x=c.x+Math.cos(f.angle)*distance,y=c.y+Math.sin(f.angle)*distance;
  ctx.save();ctx.translate(x,y);ctx.rotate(f.angle+f.spin);ctx.shadowBlur=18;ctx.shadowColor="#ff668f";ctx.fillStyle="rgba(255,102,143,.15)";ctx.strokeStyle="#ff668f";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-12,-7);ctx.lineTo(13,0);ctx.lineTo(-12,7);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
 });
 particles.forEach(p=>{ctx.globalAlpha=Math.max(0,p.life);ctx.fillStyle="#ffe18a";ctx.beginPath();ctx.arc(p.x,p.y,2+4*p.life,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1});
 for(let i=0;i<satelliteCount;i++){const angle=-Math.PI/2+i*Math.PI*2/3+time*.08,x=c.x+Math.cos(angle)*orbit*1.13,y=c.y+Math.sin(angle)*orbit*1.13;ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.fillStyle="#b9d7de";ctx.fillRect(-8,-5,16,10);ctx.fillStyle="#71dfff";ctx.fillRect(-16,-7,6,14);ctx.fillRect(10,-7,6,14);ctx.restore()}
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
canvas.addEventListener("pointermove",e=>{if(!running)return;const rect=canvas.getBoundingClientRect(),dx=e.clientX-(rect.left+width/2),dy=e.clientY-(rect.top+height/2);shieldAngle=Math.atan2(dy,dx)});
startButton.onclick=start;window.addEventListener("resize",resize);resize();reset();draw();
