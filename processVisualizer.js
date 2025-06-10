// ✅ ملف: processVisualizer.js
// ✅ المهمة: توليد نافذة جانبية تعرض تسلسل العمليات مع تأثيرات إضاءة نيون ديناميكية

const { BrowserWindow } = require('electron');
let visualizerWindow = null;

function createProcessVisualizer() {
  visualizerWindow = new BrowserWindow({
    width: 380,
    height: 400,
    x: 900,
    y: 100,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    webPreferences: { nodeIntegration: true, contextIsolation: false }
  });

  visualizerWindow.loadFile('visualizer.html');
}

function updateProcess(stepLabel) {
  if (visualizerWindow && visualizerWindow.webContents) {
    visualizerWindow.webContents.send('update-process-step', stepLabel);
  }
}

module.exports = {
  createProcessVisualizer,
  updateProcess
};
