const modules=[
 {id:"habitat",name:"Habitat",tag:"CREW",needs:"central"},
 {id:"oxygen",name:"Oxygen",tag:"LIFE",needs:"habitat"},
 {id:"water",name:"Water Ice",tag:"WATER",needs:"habitat"},
 {id:"power",name:"Solar Array",tag:"POWER",needs:"edge"},
 {id:"comms",name:"Comms",tag:"LINK",needs:"edge"},
 {id:"lab",name:"Research Lab",tag:"SCIENCE",needs:"central"}
];
let selected="habitat", placed={}, checks=0;
const el=id=>document.getElementById(id);
function renderModuleList(){
 const list=el("moduleList");list.replaceChildren();
 modules.forEach(m=>{const b=document.createElement("button");b.type="button";b.className=`module ${placed[m.id]?"placed":selected===m.id?"selected":""}`;b.innerHTML=`<strong>${m.name}</strong><small>${placed[m.id]?"PLACED":m.tag}</small>`;b.onclick=()=>{if(!placed[m.id]){selected=m.id;renderModuleList();el("missionStatus").textContent=`Choose a tile for ${m.name}.`}};list.append(b)});
}
function renderGrid(){
 const grid=el("grid");grid.replaceChildren();
 for(let i=0;i<16;i++){
  const r=Math.floor(i/4),c=i%4,restricted=r===1&&c===1||r===2&&c===2;
  const b=document.createElement("button");b.type="button";b.className=`tile ${restricted?"restricted":""}`;b.setAttribute("aria-label",restricted?"Restricted crater":`Grid tile ${r+1}, ${c+1}`);
  const entry=Object.entries(placed).find(([,pos])=>pos===i);
  if(entry){const m=modules.find(x=>x.id===entry[0]);b.classList.add("placed");b.innerHTML=`<strong>${m.name}<small>${m.tag}</small></strong>`;b.onclick=()=>removeModule(entry[0])}
  else b.onclick=()=>placeModule(i,r,c,restricted);
  grid.append(b);
 }
 updateScores();
}
function placeModule(index,r,c,restricted){
 if(restricted){el("missionStatus").textContent="That crater is restricted. Choose another tile.";return}
 if(Object.values(placed).includes(index)){return}
 placed[selected]=index;el("missionStatus").textContent=`${modules.find(m=>m.id===selected).name} placed. Select another module.`;
 const remaining=modules.find(m=>!placed[m.id]);if(remaining){selected=remaining.id}else selected=null;
 renderModuleList();renderGrid();
}
function removeModule(id){delete placed[id];selected=id;el("missionStatus").textContent="Module returned to the equipment rack.";renderModuleList();renderGrid()}
function distance(a,b){const ar=Math.floor(a/4),ac=a%4,br=Math.floor(b/4),bc=b%4;return Math.abs(ar-br)+Math.abs(ac-bc)}
function updateScores(){
 if(!Object.keys(placed).length){el("power").textContent="0%";el("safety").textContent="0%";return}
 let power=0,safety=0;
 if(placed.power!=null){power+=35;if(placed.habitat!=null&&distance(placed.power,placed.habitat)<=3)power+=25}
 if(placed.comms!=null){power+=10;if(placed.comms>=12||placed.comms%4===0||placed.comms%4===3)power+=10}
 if(placed.oxygen!=null&&placed.habitat!=null&&distance(placed.oxygen,placed.habitat)<=3)safety+=25;
 if(placed.water!=null&&placed.habitat!=null&&distance(placed.water,placed.habitat)<=3)safety+=20;
 if(placed.lab!=null&&placed.habitat!=null&&distance(placed.lab,placed.habitat)<=4)safety+=15;
 if(placed.habitat!=null)safety+=15;
 el("power").textContent=`${Math.min(100,power)}%`;el("safety").textContent=`${Math.min(100,safety)}%`;
}
function checkBase(){
 checks++;
 const needed=modules.every(m=>placed[m.id]!=null);
 if(!needed){el("missionStatus").textContent=`Install ${modules.filter(m=>!placed[m.id]).length} more module(s) before checking the base.`;return}
 const habitat=placed.habitat, oxygen=placed.oxygen, water=placed.water, power=placed.power, comms=placed.comms, lab=placed.lab;
 const validHabitat=habitat>=0&&(Math.floor(habitat/4)===1||Math.floor(habitat/4)===2);
 const safeSafety=distance(oxygen,habitat)<=3&&distance(water,habitat)<=3&&distance(lab,habitat)<=4;
 const edge=index=>index%4===0||index%4===3||index<4||index>=12;
 const validPower=edge(power)&&edge(comms);
 if(validHabitat&&safeSafety&&validPower){
  el("missionStatus").textContent="Base approved! Your Moonbase has power, life support, communications, and a connected research lab.";
  el("power").textContent="100%";el("safety").textContent="100%";
 }else{
  let tip="Keep life support near Habitat, and place Solar Array and Comms on the outer edge.";
  if(!validHabitat)tip="Place Habitat in the middle section, away from the crater.";
  el("missionStatus").textContent=`Base review incomplete. ${tip}`;
 }
}
el("checkButton").onclick=checkBase;
el("resetButton").onclick=()=>{placed={};selected="habitat";el("missionStatus").textContent="Layout cleared. Select a module to begin.";renderModuleList();renderGrid()};
renderModuleList();renderGrid();
