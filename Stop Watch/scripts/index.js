///// Stopwatch Program

const display = document.getElementById("display");

let timer = null;
let startTime = 0;
let elapsedTime = 0;
let isRunning = false;

function start(){
    if(!isRunning){
        startTime = Date.now() - elapsedTime;
        timer = setInterval(update, 10);
        isRunning = true;
    }
}

function stop(){
    if(isRunning){
        clearInterval(timer);
        elapsedTime = Date.now() - startTime;
        isRunning = false;
    }
}

function reset(){
    clearInterval(timer);
    startTime = 0;
    elapsedTime = 0;
    isRunning = false;
    display.textContent = "00:00:00:00";
}

function update(){
    const now = Date.now();
    elapsedTime = now - startTime;

    let hours = Math.floor( elapsedTime / (1000 * 60 * 60) );
    hours = hours.toString().padStart(2, 0);
    let min = Math.floor( elapsedTime / (1000 * 60) % 60);
    min = min.toString().padStart(2, 0);
    let sec = Math.floor( elapsedTime / 1000 % 60 ).toString().padStart(2, 0);
    let mil = Math.floor( elapsedTime % 1000 / 10 ).toString().padStart(2, 0);

    display.textContent = `${hours}:${min}:${sec}:${mil}`;
}
