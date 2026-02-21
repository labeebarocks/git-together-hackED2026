const enterTaskBtn = document.getElementById("enter-task-btn");
const overlay = document.getElementById("modal-overlay");
const modalError = document.getElementById("modal-error");

const taskInput = document.getElementById("task-input");
const durationSelect = document.getElementById("duration-select");
const customWrap = document.getElementById("custom-duration-wrap");
const customDuration = document.getElementById("custom-duration");

const saveBtn = document.getElementById("save-task-btn");
const cancelBtn = document.getElementById("cancel-task-btn");

// Saved preview
const savedPreview = document.getElementById("saved-preview");
const savedTask = document.getElementById("saved-task");
const savedDuration = document.getElementById("saved-duration");

function openModal() {
  modalError.textContent = "";
  overlay.hidden = false;
  taskInput.focus();
}

function closeModal() {
  overlay.hidden = true;
  modalError.textContent = "";
}

function getDurationMinutes() {
  const choice = durationSelect.value;

  if (choice === "custom") {
    const n = Number(customDuration.value);
    if (!Number.isFinite(n) || n <= 0) return null;
    return Math.floor(n);
  }

  const preset = Number(choice);
  if (!Number.isFinite(preset) || preset <= 0) return null;
  return preset;
}

// Open modal
enterTaskBtn.addEventListener("click", openModal);

// Close modal on cancel
cancelBtn.addEventListener("click", closeModal);

// Show/hide custom duration field
durationSelect.addEventListener("change", () => {
  const isCustom = durationSelect.value === "custom";
  customWrap.hidden = !isCustom;
  if (isCustom) customDuration.focus();
});

// Click outside modal closes it (optional)
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) closeModal();
});

// Save task
saveBtn.addEventListener("click", () => {
  modalError.textContent = "";

  const task = taskInput.value.trim();
  const minutes = getDurationMinutes();

  if (!task) {
    modalError.textContent = "Please enter a task.";
    taskInput.focus();
    return;
  }
  if (minutes === null) {
    modalError.textContent = "Please enter a valid duration.";
    if (durationSelect.value === "custom") customDuration.focus();
    return;
  }

  // For now: store locally + show preview.
  // Later you can persist to a DB or move to the next “edit/continue” page.
  savedTask.textContent = task;
  savedDuration.textContent = String(minutes);
  savedPreview.hidden = false;

  closeModal();
});