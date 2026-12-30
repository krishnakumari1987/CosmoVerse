const rooms=[
 {title:"Navigation Lock",warning:"SIGNAL LOST",prompt:"The nav map is scrambled. The first digit is the number of planets in the traditional Solar System.",clues:[["A","Mercury"],["B","Venus"],["C","Earth"]],input:"8",success:"Navigation restored. The ship is heading toward the escape gate.",hint:"Count the planets orbiting the Sun."},
 {title:"Light-Speed Relay",warning:"DATA GAP",prompt:"Four beacons emit at 1, 2, 4, and 8 units. The relay needs the next value in the sequence.",clues:[["1×","1"],["2×","2"],["4×","4"],["8×","8"]],input:"16",success:"Relay synchronized. Binary power is flowing through the console.",hint:"Each beacon doubles the previous value."},
 {title:"Atmosphere Lock",warning:"O₂ FALLING",prompt:"Identify the largest planet in the Solar System and enter its name.",clues:[["GAS","Massive"],["ORBIT","5th planet"],["MOONS","More than 90"]],input:"jupiter",success:"Life support stabilized. Oxygen loss has stopped.",hint:"The planet is famous for a Great Red Spot."},
 {title:"Blackout Circuit",warning:"POWER 12%",prompt:"The circuit needs the three-letter code for the galaxy containing the Solar System.",clues:[["SHAPE","Spiral"],["NAMES","Orion arm"],["CLASS","SBb/Sc"]],input:"mw",success:"Auxiliary power connected to the airlock.",hint:"It is the Milky Way. Enter the initials."},
 {title:"Airlock Puzzle",warning:"EXIT SEALED",prompt:"Three lunar phases are shown: New Moon, Quarter Moon, and Full Moon. Enter the missing phase that comes after a Full Moon.",clues:[["PHASE 1","New"],["PHASE 2","Quarter"],["PHASE 3","Full"]],input:"waning",success:"Airlock open. You escape before the oxygen timer expires!",hint:"The Moon appears to shrink after Full Moon."}
];
let index=0, oxygen=100, solved=0, timer;
const el=id=>document.getElementById(id);
function render(){
 const r=rooms[index];el("roomNumber").textContent=`LOCK ${index+1} OF ${rooms.length}`;el("roomTitle").textContent=r.title;el("warning").textContent=r.warning;el("puzzleText").textContent=r.prompt;el("answerInput").value="";el("feedback").textContent="";
 const grid=el("clueGrid");grid.replaceChildren();r.clues.forEach(([title,value])=>{const d=document.createElement("div");d.className="clue";d.innerHTML=`<strong>${title}</strong><small>${value}</small>`;grid.append(d)});
 renderStations();
}
function renderStations(){const s=el("stations");s.replaceChildren();rooms.forEach((r,i)=>{const d=document.createElement("div");d.className=`station ${i<solved?"done":i===index?"active":""}`;d.innerHTML=`<span>${i+1}. ${r.title}</span><i></i>`;s.append(d)})}
function setOxygen(value){oxygen=Math.max(0,value);el("oxygen").textContent=`${Math.ceil(oxygen)}%`;el("oxygenBar").style.width=`${oxygen}%`;if(oxygen<=0)finish(false)}
function startTimer(){clearInterval(timer);timer=setInterval(()=>{if(solved<rooms.length)setOxygen(oxygen-.25)},1000)}
function submit(){
 if(solved!==index){return}
 const r=rooms[index],guess=el("answerInput").value.trim().toLowerCase();
 if(guess===r.input.toLowerCase()){
  solved++;renderStations();el("feedback").textContent=r.success;
  el("missionStatus").textContent=index===rooms.length-1?"Escape complete. The ship is clear.":"Lock cleared. Continue to the next damaged system.";
  if(index===rooms.length-1){clearInterval(timer);el("warning").textContent="EXIT OPEN";return}
  index++;setTimeout(render,700);
 }else{
  el("feedback").textContent=`Incorrect code. ${r.hint}`;el("missionStatus").textContent="The code is rejected. Check the clues.";
  setOxygen(oxygen-5);
 }
}
function finish(success){clearInterval(timer);el("answerInput").disabled=true;el("submitAnswer").disabled=true;if(!success){el("roomTitle").textContent="Oxygen Depleted";el("puzzleText").textContent="The mission ended before the escape systems could be restored.";el("feedback").textContent="Restart and solve each lock faster.";el("missionStatus").textContent="Mission failed.";el("warning").textContent="LOCKDOWN"}}
el("submitAnswer").onclick=submit;el("answerInput").onkeydown=e=>{if(e.key==="Enter")submit()};
el("restartButton").onclick=()=>{clearInterval(timer);index=0;solved=0;setOxygen(100);el("answerInput").disabled=false;el("submitAnswer").disabled=false;render();startTimer();el("missionStatus").textContent="Begin by examining the damaged console."};
render();startTimer();
