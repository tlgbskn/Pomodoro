const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');
const sessionLengthInput = document.getElementById('session-length');
const breakLengthInput = document.getElementById('break-length');

let timer;
let isRunning = false;
let isSession = true;
let timeLeft = sessionLengthInput.value * 60;

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    minutesEl.textContent = minutes.toString().padStart(2, '0');
    secondsEl.textContent = seconds.toString().padStart(2, '0');
}

function startTimer() {
    if (isRunning) return;
    isRunning = true;
    timer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft === 0) {
            clearInterval(timer);
            isRunning = false;
            alert(isSession ? 'Time for a break!' : 'Back to work!');
            isSession = !isSession;
            timeLeft = (isSession ? sessionLengthInput.value : breakLengthInput.value) * 60;
            updateTimerDisplay();
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timer);
    isRunning = false;
}

function resetTimer() {
    stopTimer();
    isSession = true;
    timeLeft = sessionLengthInput.value * 60;
    updateTimerDisplay();
}

startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);

sessionLengthInput.addEventListener('change', () => {
    if (!isRunning) {
        timeLeft = sessionLengthInput.value * 60;
        updateTimerDisplay();
    }
});

breakLengthInput.addEventListener('change', () => {
    if (!isRunning && !isSession) {
        timeLeft = breakLengthInput.value * 60;
        updateTimerDisplay();
    }
});

updateTimerDisplay();
