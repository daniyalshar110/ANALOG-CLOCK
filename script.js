const hourHand = document.getElementById("hour");
const minuteHand = document.getElementById("minute");
const secondHand = document.getElementById("second");

function updateClock() {

    
    let now = new Date();

    
    let utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    let pstTime = new Date(utc + (5 * 60 * 60 * 1000));

    let hours = pstTime.getHours();
    let minutes = pstTime.getMinutes();
    let seconds = pstTime.getSeconds();


    let hourAngle = (hours % 12) * 30 + minutes * 0.5;
    let minuteAngle = minutes * 6;
    let secondAngle = seconds * 6;


    hourHand.style.transform =
        `translateX(-50%) rotate(${hourAngle}deg)`;
    minuteHand.style.transform =
        `translateX(-50%) rotate(${minuteAngle}deg)`;
    secondHand.style.transform =
        `translateX(-50%) rotate(${secondAngle}deg)`;
}

setInterval(updateClock, 1000);
updateClock();
