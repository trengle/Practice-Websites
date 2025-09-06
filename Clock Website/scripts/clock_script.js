///// Digital Clock Program

function updateClock(){
    now = new Date();
    let hours = now.getHours();
    hours = (hours % 12 || 12).toString().padStart(2, 0);
    const mins = now.getMinutes().toString().padStart(2, 0);
    const secs = now.getSeconds().toString().padStart(2,0);
    const meridiem = hours >= 12 ? "AM" : "PM";
    const time = `${hours}:${mins}:${secs} ${meridiem}`;
    document.getElementById("clock").textContent = time;
}

updateClock();
setInterval(updateClock, 1000);

