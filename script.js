let timer;
let seconds = 0;
let running = false;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function updateDisplay() {

let hrs = Math.floor(seconds / 3600);
let mins = Math.floor((seconds % 3600) / 60);
let secs = seconds % 60;

display.innerText =
String(hrs).padStart(2,'0') + ":" +
String(mins).padStart(2,'0') + ":" +
String(secs).padStart(2,'0');
}

document.getElementById("start").addEventListener("click",()=>{

if(!running){

running = true;

timer = setInterval(()=>{
seconds++;
updateDisplay();
},1000);

}
});

document.getElementById("pause").addEventListener("click",()=>{

running = false;
clearInterval(timer);

});

document.getElementById("reset").addEventListener("click",()=>{

running = false;
clearInterval(timer);

seconds = 0;
updateDisplay();

laps.innerHTML = "";

});

document.getElementById("lap").addEventListener("click",()=>{

if(seconds > 0){

const li = document.createElement("li");

li.textContent = display.innerText;

laps.appendChild(li);

}

});

document.addEventListener("keydown",(e)=>{

if(e.key==="s")
document.getElementById("start").click();

if(e.key==="p")
document.getElementById("pause").click();

if(e.key==="r")
document.getElementById("reset").click();

if(e.key==="l")
document.getElementById("lap").click();

});

updateDisplay();