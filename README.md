# FlowState AI - Ergonomic Workspace Timer 🧘‍♂️💻

**FlowState AI** is a specialized Chrome Extension designed for deep-work professionals who need a reliable, non-intrusive way to manage physical wellness during long workdays. It automates the proven **40-15-5 ergonomic routine** to prevent fatigue and repetitive strain.

## 🚀 Key Features

* **Intelligent Stage Management**: Automatically cycles through three critical work phases:
    * **Sitting (40 min)**: Focused deep work.
    * **Standing (15 min)**: Postural shift and blood flow improvement.
    * **Stretching (5 min)**: Guided recovery with the Wellness Coach.
* **"Awaiting Action" Overdue Logic**: Unlike standard timers that switch automatically, FlowState AI holds at `00:00 (OVERDUE)` until you manually acknowledge the switch. This prevents the timer from moving to the next stage while you are away from your desk or in a meeting.
* **Smart Nudge System**: Once a stage is complete, the extension sends persistent notifications every 2 minutes until the stage is switched.
* **Contextual Wellness Coach**: Provides randomized, high-quality ergonomic tips (wrist stretches, eye rest, etc.) during the stretching phase.
* **Meeting Friendly**: Includes **Mute** and **Skip** functionality to pause notifications during calls or jump ahead when you've already completed a physical task.
* **Robust Session Persistence**: Built using `chrome.storage` and `chrome.alarms` to ensure your timer continues running even if the popup is closed or the browser is restarted.

## 🛠️ Visual Indicators

* **Dynamic UI**: The popup background turns a soft red during **OVERDUE** states to provide a gentle visual cue.
* **Sticky Notifications**: Uses `requireInteraction` to ensure alerts stay visible on your OS until acknowledged.

## 📦 Installation

1.  Download or clone this repository.
2.  Open Chrome and navigate to `chrome://extensions/`.
3.  Enable **Developer mode** (toggle in the top right corner).
4.  Click **Load unpacked** and select the folder containing the project files.
5.  Pin the extension to your toolbar for easy access to the timer status.

## 📂 Project Structure

* `manifest.json`: Extension configuration and permissions.
* `background.js`: The "brain" managing the timer logic, alarms, and notifications.
* `popup.html`: The clean, user-friendly interface.
* `popup.js`: Handles real-time UI updates and user interactions.

## 📝 Configuration

The default timings are set to **40/15/5** minutes. You can customize these durations by editing the `STAGES` constant at the top of `background.js`.

---
*Created to keep you moving while you work.*
