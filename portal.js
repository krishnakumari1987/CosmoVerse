const universes=[
 {code:"REALITY A-01",name:"Mirror Earth",physics:"Mirror Gravity",icon:"◈",start:0,exit:24,portals:[{a:6,b:18},{a:10,b:14}],walls:[1,3,7,17,21,23]},
 {code:"REALITY B-06",name:"Inverted Moon",physics:"Low Gravity",icon:"☾",start:20,exit:4,portals:[{a:12,b:16},{a:5,b:9}],walls:[0,2,10,14,22,24]},
 {code:"REALITY C-18",name:"Crystal Dimension",physics:"Shifted Axes",icon:"◇",start:4,exit:20,portals:[{a:8,b:16},{a:11,b:13}],walls:[1,3,9,15,21,23]},
 {code:"REALITY Ω-00",name:"Original Timeline",physics:"Normal Space",icon:"✦",start:0,exit:24,portals:[{a:6,b:18},{a:8,b:16}],walls:[2,10,12,14,22]}
];
let level=0, player=0, moves=0;
const el=id=>document.getElementById(id);
function portalIndex(u,index){for(const pair of u.portals){if(pair.a===index)return pair.b;if(pair.b===index)return pair.a}return -1}
function render(){
 const u=universes[level];player=u.start;moves=0;
 el("level").textContent=`${level+1} / ${universes.length}`;el("moves").textContent="0";el("worldCode").textContent=u.code;el("worldName").textContent=u.name;el("physicsName").textContent=u.physics;el("physicsIcon").textContent=u.icon;el("portalCount").textContent=`${u.portals.length*2} PORTALS`;
 el("missionStatus").textContent="Choose a neighboring tile or step into a portal.";
 draw();
}
function draw(){
 const u=universes[level],grid=el("grid");grid.replaceChildren();
 for(let i=0;i<25;i++){
  const b=document.createElement("button");b.type="button";b.className="tile";
  if(u.walls.includes(i))b.classList.add("wall");
  if(portalIndex(u,i)>=0)b.classList.add("portal");
  if(u.exit===i)b.classList.add("exit");
  if(player===i)b.classList.add("player");
  b.setAttribute("aria-label",u.walls.includes(i)?"Wall":portalIndex(u,i)>=0?"Portal":i===u.exit?"Exit":"Grid tile");
  b.onclick=()=>move(i);grid.append(b);
 }
}
function move(target){
 const u=universes[level];
 if(u.walls.includes(target)||target===player)return;
 const r=Math.floor(player/5),c=player%5,tr=Math.floor(target/5),tc=target%5;
 const adjacent=Math.abs(r-tr)+Math.abs(c-tc)===1;
 const pairedPortal=portalIndex(u,player)>=0&&portalIndex(u,player)===target;
 if(!adjacent&&!pairedPortal)return;
 moves++;el("moves").textContent=moves;
 if(portalIndex(u,target)>=0)player=portalIndex(u,target);else player=target;
 if(player===u.exit){
  el("missionStatus").textContent=level===universes.length-1?"Timeline stabilized! All universes are secure.":"Universe stabilized. The next breach is opening.";
  draw();
  if(level<universes.length-1){setTimeout(()=>{level++;render()},900)}
  return;
 }
 el("missionStatus").textContent=`Moved ${moves} tile(s). Continue toward the exit.`;draw();
}
el("restartButton").onclick=render;
render();
