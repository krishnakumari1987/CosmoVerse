const pulse = document.getElementById("pulse");
const pulseTitle = document.getElementById("pulseTitle");
const pulseHint = document.getElementById("pulseHint");
const currentEl = document.getElementById("current");
const bestEl = document.getElementById("best");
const historyEl = document.getElementById("history");

let state = "idle";
let waitingTimer = null;
let readyTime = 0;
let best = Number(localStorage.getItem("signalPulseBest") || 0);
let history = [];

function setState(next) {
    pulse.classList.remove("idle","waiting","ready");
    pulse.classList.add(next);
    state = next;
}

function resetText() {
    pulseTitle.textContent = "Start test";
    pulseHint.textContent = "Press or tap to begin";
}

function beginWaiting() {
    clearTimeout(waitingTimer);
    setState("waiting");
    pulseTitle.textContent = "Wait";
    pulseHint.textContent = "Do not strike yet";
    const delay = 1300 + Math.random()*3000;
    waitingTimer=setTimeout(()=>{
        setState("ready");
        readyTime=performance.now();
        pulseTitle.textContent="STRIKE";
        pulseHint.textContent="Press or tap now";
    },delay);
}

function falseStart() {
    clearTimeout(waitingTimer);
    setState("idle");
    pulseTitle.textContent="Too soon";
    pulseHint.textContent="Press to try again";
    currentEl.textContent="False";
    history.unshift("FALSE");
    history=history.slice(0,5);
    renderHistory();
}

function finishReaction() {
    const time=Math.round(performance.now()-readyTime);
    setState("idle");
    pulseTitle.textContent=`${time} ms`;
    pulseHint.textContent="Press to run another pulse";
    currentEl.textContent=`${time} ms`;
    if(!best||time<best){
        best=time;
        localStorage.setItem("signalPulseBest",String(best));
        bestEl.textContent=`${best} ms`;
    }
    history.unshift(`${time}`);
    history=history.slice(0,5);
    renderHistory();
}

function renderHistory() {
    historyEl.innerHTML="";
    history.forEach(value=>{
        const chip=document.createElement("span");
        chip.className="attempt-chip";
        chip.textContent=value==="FALSE"?value:`${value}ms`;
        historyEl.appendChild(chip);
    });
}

if(best) bestEl.textContent=`${best} ms`;
pulse.addEventListener("click",()=>{
    if(state==="idle") beginWaiting();
    else if(state==="waiting") falseStart();
    else if(state==="ready") finishReaction();
});
window.addEventListener("keydown",event=>{
    if(event.code==="Space"){event.preventDefault();pulse.click();}
});
