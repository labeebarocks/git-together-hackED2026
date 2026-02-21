const { app, BrowserWindow, ipcMain } = require('electron');
const fs = require("fs");
const path = require('path');

let mainWindow = null;
let petWindow = null;

const PRELOAD_PATH = path.join(__dirname, 'preload.js');
const USERS_PATH = path.join(__dirname, "users.json");

function createWindowOptions(overrides = {}) {
  return {
    webPreferences: {
      preload: PRELOAD_PATH,
      contextIsolation: true,
      nodeIntegration: false,
    },
    ...overrides,
  };
}

function createMainWindow() {
  mainWindow = new BrowserWindow(
    createWindowOptions({
      width: 480,
      height: 420,
      autoHiderMenuBar: true,
    })
  );

  mainWindow.setMenu(null);

  mainWindow.loadFile(path.join(__dirname, 'index.html'));
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function createPetWindow() {
  petWindow = new BrowserWindow(
    createWindowOptions({
      width: 320,
      height: 380,
      autoHiderMenuBar: true,
    })
  );

  petWindow.setMenu(null);

  petWindow.loadFile(path.join(__dirname, 'pet.html'));
  petWindow.on('closed', () => {
    petWindow = null;
  });
}

function startSession(_taskName, _durationMinutes) {
  // US-001 only requires that the user can input these and press start.
  // You can store them later when you implement the timer.

  if (!petWindow || petWindow.isDestroyed()) {
    createPetWindow();
  } else {
    petWindow.focus();
  }

  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.minimize();
  }
}

function registerIpcHandlers() {
    ipcMain.handle("navigate", async (_event, page) => {
        if (!mainWindow || mainWindow.isDestroyed()) return {ok: false};

        if (page == "signup") {
            await mainWindow.loadFile(path.join(__dirname, "signup.html"));
            return {ok: true};
        }

        if (page == "login") {
            await mainWindow.loadFile(path.join(__dirname, "login.html"));
            return {ok: true};
        }

        if (page === "main") {
            await mainWindow.loadFile(path.join(__dirname, "main.html"));
            return { ok: true };
        }

        // default: splash page
        await mainWindow.loadFile(path.join(__dirname, "index.html"));
        return {ok: true};
    });

    ipcMain.handle("signup", async (_event, { name, username, password }) => {
        const safeName = String(name || "").trim();
        const safeUsername = String(username || "").trim();
        const safePassword = String(password || "");

        if (!safeName || !safeUsername || !safePassword) {
            return { ok: false, error: "Missing name, username, or password." };
        }

        const users = readUsers();

        const exists = users.some(
            (u) => String(u.username).toLowerCase() === safeUsername.toLowerCase()
        );
        if (exists) {
            return { ok: false, error: "That username is already taken." };
        }

        users.push({
            name: safeName,
            username: safeUsername,
            // NOTE: In real apps you'd hash passwords.
            password: safePassword,
            createdAt: Date.now(),
        });

        writeUsers(users);
        return { ok: true };
  });


}

function readUsers() {
  try {
    const raw = fs.readFileSync(USERS_PATH, "utf-8");
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  fs.writeFileSync(USERS_PATH, JSON.stringify(users, null, 2), "utf-8");
}

app.whenReady().then(() => {
  registerIpcHandlers();
  createMainWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});