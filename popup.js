const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const skipBtn = document.getElementById('skipBtn');
const muteBtn = document.getElementById('muteBtn');
const resetBtn = document.getElementById('resetBtn');
const statusDiv = document.getElementById('status');
const coachBox = document.getElementById('coachBox');

function updateUI() {
    chrome.storage.local.get(['timerActive', 'finishTime', 'stageName', 'isPaused', 'pausedRemaining', 'currentTip', 'isMuted', 'awaitingSwitch'], (data) => {
        if (data.timerActive) {
            startBtn.style.display = "none";
            pauseBtn.style.display = "block";
            if (data.currentTip) coachBox.innerText = data.currentTip;

            if (data.awaitingSwitch) {
                statusDiv.innerText = `${data.stageName}: OVERDUE`;
                statusDiv.style.color = "#d63031"; // Make it red
            } else {
                statusDiv.style.color = "#2d3436";
                let remainingMs = data.isPaused ? data.pausedRemaining : data.finishTime - Date.now();

                if (remainingMs > 0) {
                    const mins = Math.floor(remainingMs / 60000);
                    const secs = Math.floor((remainingMs % 60000) / 1000);
                    statusDiv.innerText = `${data.stageName}: ${mins}:${secs < 10 ? '0' : ''}${secs}`;
                }
            }
            pauseBtn.innerText = data.isPaused ? "Resume" : "Pause";
        } else {
            startBtn.style.display = "block";
            pauseBtn.style.display = "none";
            statusDiv.innerText = "Status: Off";
        }
        muteBtn.innerText = data.isMuted ? "Unmute" : "Mute";
    });
}

startBtn.onclick = () => chrome.runtime.sendMessage({ action: "start" });

pauseBtn.onclick = () => {
    chrome.storage.local.get(['isPaused'], (data) => {
        chrome.runtime.sendMessage({ action: data.isPaused ? "resume" : "pause" });
    });
};

skipBtn.onclick = () => chrome.runtime.sendMessage({ action: "skip" });

muteBtn.onclick = () => {
    chrome.storage.local.get(['isMuted'], (data) => {
        chrome.storage.local.set({ isMuted: !data.isMuted });
    });
};

resetBtn.onclick = () => {
    chrome.alarms.clearAll();
    chrome.storage.local.clear(() => {
        location.reload();
    });
};

setInterval(updateUI, 1000);
updateUI();