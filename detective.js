const cases = [
  { name:"Kepler-186f", planet:"#d68a62", ring:false, brief:"A distant world blocks a red-dwarf star during regular intervals. The planet is roughly Earth-sized.", readings:[["Radius","1.11 × Earth"],["Orbit","129.9 days"],["Temperature","~188 K"],["Star","Cool red dwarf"]], question:"What is the strongest evidence-based conclusion?", answers:["It is confirmed habitable","It is a promising candidate that needs atmospheric data","It is an exact Earth twin","It is a gas giant"], correct:1, feedback:"Kepler-186f is in a candidate habitable zone, but its size and orbit alone do not prove a breathable atmosphere or surface water." },
  { name:"TOI-1452 b", planet:"#5da3a1", ring:false, brief:"This target may contain a large amount of water. Its density is lower than a typical rocky planet.", readings:[["Radius","1.67 × Earth"],["Density","Unusually low"],["Orbit","11.1 days"],["Star","Red dwarf"]], question:"Which interpretation is best supported?", answers:["It is definitely ocean-covered","It may be a water-rich world, but density has limits","It has no atmosphere","It is certainly a hot gas giant"], correct:1, feedback:"A low density can indicate ices or water-rich layers, but it does not reveal a global ocean or establish habitability." },
  { name:"TRAPPIST-1e", planet:"#9c866e", ring:false, brief:"This small planet receives about the same amount of stellar energy as Earth. Observations do not confirm a clear atmosphere.", readings:[["Radius","0.92 × Earth"],["Orbit","6.1 days"],["Stellar flux","~60% of Earth"],["Evidence","No atmosphere confirmed"]], question:"What should the detective conclude?", answers:["The surface is guaranteed to be warm","It is confirmed to support life","It is a strong rocky-world candidate for further study","It is outside every habitable zone"], correct:2, feedback:"TRAPPIST-1e is an excellent rocky-planet target, but current data cannot confirm temperatures, oceans, or life." },
  { name:"HD 189733 b", planet:"#4e83bd", ring:true, brief:"A large exoplanet orbits extremely close to its star. It has a dense atmosphere and violent winds.", readings:[["Radius","1.13 × Jupiter"],["Orbit","2.2 days"],["Temperature","~1200 K"],["Atmosphere","Silicate particles detected"]], question:"Is this planet likely habitable?", answers:["Yes, because it has an atmosphere","No: it is too hot and is not an Earth-like world","Yes, because it is blue","No, but it has confirmed surface oceans"], correct:1, feedback:"HD 189733 b is a hot giant planet. Its blue appearance is caused by atmospheric haze—not Earth-like oceans." }
];
let index=0, resolved=0, correct=0;
const el=id=>document.getElementById(id);
function render(){
 const c=cases[index]; el("caseNumber").textContent=String(index+1).padStart(2,"0");
 el("caseBrief").textContent=c.brief; el("planetName").textContent=c.name; el("planet").style.background=`radial-gradient(circle at 32% 28%,rgba(255,255,255,.38),transparent 9%),linear-gradient(145deg,${c.planet},#10162c 82%)`;
 el("planetRing").style.cssText=c.ring?"position:absolute;width:150%;height:24%;left:-25%;top:38%;border:7px solid rgba(183,204,229,.72);border-radius:50%;transform:rotate(-12deg);box-shadow:0 0 10px rgba(183,204,229,.3);":"";
 el("classification").textContent="UNRESOLVED"; el("question").textContent=c.question; el("feedback").textContent="";
 el("readings").replaceChildren(...c.readings.map(([label,value])=>{const d=document.createElement("div");d.className="reading";d.innerHTML=`<span>${label}</span><strong>${value}</strong>`;return d}));
 const a=el("answers");a.replaceChildren();c.answers.forEach((text,i)=>{const b=document.createElement("button");b.type="button";b.className="answer";b.textContent=text;b.onclick=()=>choose(i,b);a.append(b)});
 el("nextButton").hidden=true;el("status").textContent="Review the observations and name the planet.";el("resolved").textContent=`${resolved} / ${cases.length}`;
 el("accuracy").textContent=resolved?`${Math.round(correct/resolved*100)}%`:"—";
}
function choose(i,button){
 if(el("nextButton").hidden===false)return;
 const c=cases[index];const buttons=[...document.querySelectorAll(".answer")];buttons.forEach(b=>b.disabled=true);
 resolved++; if(i===c.correct)correct++;
 button.classList.add(i===c.correct?"correct":"wrong");buttons[c.correct].classList.add("correct");
 el("classification").textContent=i===c.correct?"CASE SOLVED":"NEEDS REVIEW";
 el("feedback").textContent=c.feedback;el("status").textContent=i===c.correct?"Evidence matched. The investigation is complete.":"The evidence still points to a more cautious conclusion.";
 el("resolved").textContent=`${resolved} / ${cases.length}`;el("accuracy").textContent=`${Math.round(correct/resolved*100)}%`;el("nextButton").hidden=false;el("nextButton").textContent=index===cases.length-1?"Finish investigation →":"Next case →";
}
el("nextButton").onclick=()=>{index=index===cases.length-1?0:index+1;if(index===0&&resolved===cases.length){el("status").textContent=`Investigation complete: ${correct} of ${cases.length} conclusions correct.`}render()};
render();
