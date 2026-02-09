const STAGES = [
    { name: "Sitting", duration: 40 },
    { name: "Standing", duration: 15 },
    { name: "Stretching", duration: 5 }
];

const wellnessTips = [
    "20-20-20 Rule: Look 20ft away for 20 seconds to rest your eyes.",
    "Neck Tilt: Gently drop your right ear to your shoulder, then left.",
    "Wrist Release: Extend arm, palm up, and gently pull fingers back.",
    "Chest Opener: Interlace fingers behind your back and squeeze shoulders.",
    "Spinal Twist: While sitting, rotate torso to look over one shoulder.",
    "Shoulder Shrugs: Lift shoulders to ears, hold, and drop heavily.",
    "Chin Tucks: Gently pull your chin back to align your neck.",
    "Standing Side Stretch: Reach one arm over head and lean sideways.",
    "Sky Reach: Interlace fingers, palms up, and reach for the ceiling.",
    "Ankle Circles: Lift one foot and rotate the ankle 5 times each way."
];

// This function now picks a high-quality tip from our list
function getWellnessTip() {
    return wellnessTips[Math.floor(Math.random() * wellnessTips.length)];
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "start") {
        startNewStage(0);
    } else if (request.action === "pause") {
        handlePause();
    } else if (request.action === "resume") {
        handleResume();
    } else if (request.action === "skip") {
        handleSkip();
    }
    return true;
});

async function handleSkip() {
    chrome.alarms.clear("reminderAlarm");
    const data = await chrome.storage.local.get(['stageIndex']);
    const nextIndex = (data.stageIndex + 1) % STAGES.length;
    startNewStage(nextIndex);
}

async function startNewStage(index) {
    chrome.alarms.clearAll();

    const stage = STAGES[index];
    const finishTime = Date.now() + (stage.duration * 60 * 1000);
    let tip = stage.name === "Stretching" ? `Coach: ${getWellnessTip()}` : `Time to ${stage.name}!`;

    chrome.storage.local.set({
        timerActive: true,
        isPaused: false,
        awaitingSwitch: false, // New variable to track if we are stuck at 0:00
        finishTime: finishTime,
        stageName: stage.name,
        stageIndex: index,
        currentTip: tip
    });

    sendNotification(tip);
    chrome.alarms.create("ergoTimer", { delayInMinutes: stage.duration });
}

async function sendNotification(message) {
    const data = await chrome.storage.local.get(['isMuted']);
    if (!data.isMuted) {
        chrome.notifications.create({
            type: "basic",
            iconUrl: "icon.png",
            title: "FlowState AI",
            message: message,
            requireInteraction: true,
            priority: 2
        });
    }
}

chrome.alarms.onAlarm.addListener(async (alarm) => {
    if (alarm.name === "ergoTimer") {
        const data = await chrome.storage.local.get(['stageName']);

        // Set state to "Awaiting Switch"
        chrome.storage.local.set({ awaitingSwitch: true });

        sendNotification(`Stage Complete! Time to stop ${data.stageName}. Click Skip or the popup to switch.`);

        // Start the 2-minute nudge
        chrome.alarms.create("reminderAlarm", { delayInMinutes: 2, periodInMinutes: 2 });
    }

    if (alarm.name === "reminderAlarm") {
        const data = await chrome.storage.local.get(['stageName']);
        sendNotification(`STILL ${data.stageName}? You are overdue for a switch!`);
    }
});

async function handlePause() {
    chrome.alarms.clearAll();
    const data = await chrome.storage.local.get(['finishTime']);
    const remainingMs = data.finishTime - Date.now();
    chrome.storage.local.set({ isPaused: true, pausedRemaining: Math.max(0, remainingMs) });
}

async function handleResume() {
    const data = await chrome.storage.local.get(['pausedRemaining']);
    const newFinish = Date.now() + data.pausedRemaining;
    chrome.storage.local.set({ isPaused: false, finishTime: newFinish });
    chrome.alarms.create("ergoTimer", { when: newFinish });
}