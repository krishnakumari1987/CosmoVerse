const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const bestEl = document.getElementById("best");
const overlay = document.getElementById("overlay");
const startButton = document.getElementById("startButton");
const overlayLabel = document.getElementById("overlayLabel");
const overlayTitle = document.getElementById("overlayTitle");

const cell = 24;
let cols = 0, rows = 0, running = false, timer = null;
let snake = [], direction = {x:1,y:0}, nextDirection = {x:1,y:0};
let orb = {x:0,y:0};
let score = 0;
let best = Number(localStorage.getItem("orbitalSnakeBest") || 0);

function resize() {
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0);
    cols = Math.floor(rect.width / cell);
    rows = Math.floor(rect.height / cell);
    draw();
}

function spawnOrb() {
    do {
        orb.x = Math.floor(Math.random()*cols);
        orb.y = Math.floor(Math.random()*rows);
    } while (snake.some(part => part.x === orb.x && part.y === orb.y));
}

function reset() {
    const cx = Math.floor(cols/2), cy = Math.floor(rows/2);
    snake = [{x:cx,y:cy},{x:cx-1,y:cy},{x:cx-2,y:cy},{x:cx-3,y:cy}];
    direction = {x:1,y:0}; nextDirection = {x:1,y:0}; score = 0;
    scoreEl.textContent="000";
    bestEl.textContent=String(best).padStart(3,"0");
    spawnOrb();
}

function start() {
    reset();
    running=true;
    overlay.classList.add("hidden");
    clearInterval(timer);
    timer=setInterval(tick,115);
}

function endGame() {
    running=false;
    clearInterval(timer);
    best=Math.max(best,score);
    localStorage.setItem("orbitalSnakeBest",String(best));
    bestEl.textContent=String(best).padStart(3,"0");
    overlayLabel.textContent="Route lost";
    overlayTitle.textContent=`Final score ${String(score).padStart(3,"0")}`;
    startButton.textContent="Retry flight →";
    overlay.classList.remove("hidden");
}

function tick() {
    direction=nextDirection;
    const head={x:snake[0].x+direction.x,y:snake[0].y+direction.y};
    if(head.x<0||head.x>=cols||head.y<0||head.y>=rows||snake.some(part=>part.x===head.x&&part.y===head.y)) {
        endGame();
        return;
    }
    snake.unshift(head);
    if(head.x===orb.x&&head.y===orb.y) {
        score+=10;
        scoreEl.textContent=String(score).padStart(3,"0");
        spawnOrb();
        if(score%50===0) {
            clearInterval(timer);
            timer=setInterval(tick,Math.max(58,115-Math.floor(score/50)*8));
        }
    } else {
        snake.pop();
    }
    draw();
}

function setDirection(x,y) {
    if(direction.x+x===0&&direction.y+y===0) return;
    nextDirection={x,y};
}

function draw() {
    const rect=canvas.getBoundingClientRect();
    ctx.clearRect(0,0,rect.width,rect.height);
    ctx.fillStyle="#070712";ctx.fillRect(0,0,rect.width,rect.height);
    ctx.strokeStyle="rgba(137,145,190,.055)";
    ctx.lineWidth=1;
    for(let x=0;x<rect.width;x+=cell){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,rect.height);ctx.stroke();}
    for(let y=0;y<rect.height;y+=cell){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(rect.width,y);ctx.stroke();}

    ctx.save();
    ctx.translate(orb.x*cell+cell/2,orb.y*cell+cell/2);
    ctx.shadowColor="#76e6ef";ctx.shadowBlur=16;
    ctx.fillStyle="#76e6ef";
    ctx.beginPath();ctx.arc(0,0,7,0,Math.PI*2);ctx.fill();
    ctx.restore();

    snake.forEach((part,index)=>{
        const inset=index===0?3:5;
        ctx.fillStyle=index===0?"#aef5f5":"#777ee1";
        ctx.shadowColor=index===0?"#76e6ef":"transparent";ctx.shadowBlur=index===0?12:0;
        ctx.fillRect(part.x*cell+inset,part.y*cell+inset,cell-inset*2,cell-inset*2);
        ctx.shadowBlur=0;
    });
}

const keys={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};
window.addEventListener("keydown",event=>{
    if(keys[event.code]){event.preventDefault();setDirection(...keys[event.code]);}
    if(event.code==="Enter"&&!running)start();
});
document.querySelectorAll("[data-dir]").forEach(button=>{
    button.addEventListener("pointerdown",()=>{
        const dirs={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
        setDirection(...dirs[button.dataset.dir]);
    });
});
startButton.addEventListener("click",start);
window.addEventListener("resize",resize);
resize();
reset();
