const { ipcRenderer } = require('electron');

let focusState = "active";
const IDLE_THRESHOLD = 30;

// Updates and displays focus state (active/idle) on console
function setFocusState(state) {
  if (focusState !== state) {
    focusState = state;
    console.log(`Focus State: ${state}`);
  }
}

// Listen for system-wide idle events from main
ipcRenderer.on('idle-time', (event, idleTime) => {
  if (idleTime >= IDLE_THRESHOLD) {  // User is idle
    setFocusState("idle");
  }
  else {  // User is focused
    setFocusState("active");// user active
  }
});