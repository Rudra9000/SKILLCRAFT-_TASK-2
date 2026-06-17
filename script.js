let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let isRunning = false;
let lapCount = 0;

const display = document.getElementById('display');
const startPauseBtn = document.getElementById('startPauseBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');
const lapsList = document.getElementById('lapsList');

function formatTime(time) {
    let hrs = Math.floor(time / 3600000);
    let mins = Math.floor((time % 3600000) / 60000);
    let secs = Math.floor((time % 60000) / 1000);
    let msecs = Math.floor((time % 1000) / 10);

    return (
        (hrs < 10 ? '0' + hrs : hrs) + ":" +
        (mins < 10 ? '0' + mins : mins) + ":" +
        (secs < 10 ? '0' + secs : secs) + "." +
        (msecs < 10 ? '0' + msecs : msecs)
    );
}

function updateTime() {
    elapsedTime = Date.now() - startTime;
    display.textContent = formatTime(elapsedTime);
}

startPauseBtn.addEventListener('click', () => {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(updateTime, 10);
        startPauseBtn.textContent = 'Pause';
        startPauseBtn.className = 'btn pause';
        lapBtn.disabled = false;
        isRunning = true;
    } else {
        clearInterval(timerInterval);
        startPauseBtn.textContent = 'Start';
        startPauseBtn.className = 'btn start';
        isRunning = false;
    }
});

lapBtn.addEventListener('click', () => {
    lapCount++;
    const li = document.createElement('li');
    li.innerHTML = `Lap ${lapCount} <span>${formatTime(elapsedTime)}</span>`;
    lapsList.prepend(li);
});

resetBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    startTime = 0;
    elapsedTime = 0;
    isRunning = false;
    lapCount = 0;
    display.textContent = "00:00:00.00";
    startPauseBtn.textContent = 'Start';
    startPauseBtn.className = 'btn start';
    lapBtn.disabled = true;
    lapsList.innerHTML = '';
});