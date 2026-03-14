let timer;
let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;
let isRunning = false;

function updateTime() {
    milliseconds += 10;

    if (milliseconds === 1000) {
        milliseconds = 0;
        seconds++;
    }

    if (seconds === 60) {
        seconds = 0;
        minutes++;
    }

    if (minutes === 60) {
        minutes = 0;
        hours++;
    }

    document.getElementById("display").innerText =
        formatTime(hours) + ":" +
        formatTime(minutes) + ":" +
        formatTime(seconds) + ":" +
        formatMilliseconds(milliseconds);
}

function formatTime(unit) {
    return unit < 10 ? "0" + unit : unit;
}

function formatMilliseconds(ms) {
    if (ms < 100) return "0" + ms;
    if (ms < 10) return "00" + ms;
    return ms;
}

function startStopwatch() {
    if (!isRunning) {
        timer = setInterval(updateTime, 10);
        isRunning = true;
    }
}

function pauseStopwatch() {
    clearInterval(timer);
    isRunning = false;
}

function resetStopwatch() {
    clearInterval(timer);
    milliseconds = 0;
    seconds = 0;
    minutes = 0;
    hours = 0;
    isRunning = false;

    document.getElementById("display").innerText = "00:00:00:000";
    document.getElementById("laps").innerHTML = "";
}

function recordLap() {
    if (isRunning) {
        let lapTime = document.getElementById("display").innerText;
        let li = document.createElement("li");
        li.innerText = "Lap: " + lapTime;
        document.getElementById("laps").appendChild(li);
    }
}