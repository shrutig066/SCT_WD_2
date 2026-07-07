// ======================================
// SkillTimer - Professional Stopwatch
// ======================================

// Time Variables

let hours = 0;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;

let stopwatch = null;
let isRunning = false;
let lapCounter = 1;


// ======================================
// DOM Elements
// ======================================

const hourDisplay = document.getElementById("hours");
const minuteDisplay = document.getElementById("minutes");
const secondDisplay = document.getElementById("seconds");
const milliDisplay = document.getElementById("milliseconds");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");

const lapList = document.getElementById("lapList");

const timerCard = document.querySelector(".timer-card");


// ======================================
// Format Functions
// ======================================

function formatNumber(number) {

    return number < 10 ? "0" + number : number;

}

function formatMilliseconds(number) {

    if (number < 10) return "00" + number;

    if (number < 100) return "0" + number;

    return number;

}


// ======================================
// Update Display
// ======================================

function updateDisplay() {

    hourDisplay.textContent = formatNumber(hours);

    minuteDisplay.textContent = formatNumber(minutes);

    secondDisplay.textContent = formatNumber(seconds);

    milliDisplay.textContent = formatMilliseconds(milliseconds);

}


// ======================================
// Start Stopwatch
// ======================================

function startStopwatch() {

    if (isRunning) return;

    isRunning = true;

    timerCard.classList.add("active");

    stopwatch = setInterval(function () {

        milliseconds += 10;

        if (milliseconds >= 1000) {

            milliseconds = 0;

            seconds++;

        }

        if (seconds >= 60) {

            seconds = 0;

            minutes++;

        }

        if (minutes >= 60) {

            minutes = 0;

            hours++;

        }

        updateDisplay();

    }, 10);

}


// ======================================
// Pause Stopwatch
// ======================================

function pauseStopwatch() {

    clearInterval(stopwatch);

    isRunning = false;

    timerCard.classList.remove("active");

}
// ======================================
// Reset Stopwatch
// ======================================

function resetStopwatch() {

    clearInterval(stopwatch);

    isRunning = false;

    timerCard.classList.remove("active");

    hours = 0;
    minutes = 0;
    seconds = 0;
    milliseconds = 0;

    lapCounter = 1;

    lapList.innerHTML = "";

    updateDisplay();

}


// ======================================
// Add Lap
// ======================================

function addLap() {

    if (!isRunning) {

        alert("Start the stopwatch first!");

        return;

    }

    const lapItem = document.createElement("li");

    lapItem.innerHTML = `

        <span>🏁 Lap ${lapCounter}</span>

        <span>

            ${formatNumber(hours)} :
            ${formatNumber(minutes)} :
            ${formatNumber(seconds)} :
            ${formatMilliseconds(milliseconds)}

        </span>

    `;

    lapList.prepend(lapItem);

    lapCounter++;

}


// ======================================
// Event Listeners
// ======================================

startBtn.addEventListener("click", startStopwatch);

pauseBtn.addEventListener("click", pauseStopwatch);

lapBtn.addEventListener("click", addLap);

resetBtn.addEventListener("click", resetStopwatch);


// ======================================
// Keyboard Shortcuts
// ======================================

document.addEventListener("keydown", function(event){

    switch(event.key.toLowerCase()){

        case "s":

            startStopwatch();

            break;

        case "p":

            pauseStopwatch();

            break;

        case "l":

            addLap();

            break;

        case "r":

            resetStopwatch();

            break;

    }

});


// ======================================
// Initialize Stopwatch
// ======================================

updateDisplay();