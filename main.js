const { app, BrowserWindow, ipcMain, dialog } = require("electron");
const path = require("path");
const fs = require("fs");
const config = require("./config");
const db = require("./db");
const memoryService = require("./services/memoryService");
const brainEngine = require("./services/brainEngine");
const { analyzeMessage } = require("./services/engine/analyzeMessage");
const { searchKnowledge } = require("./services/engine/knowledgeIndexer");
const {
  setVisualizerWindow,
  sendToVisualizer,
} = require("./utils/visualizerLogger");
const {
  enrichConceptUnderstanding,
} = require("./services/brain/understandBrainConcepts");
const {
  saveConceptAnalysis,
  loadConceptMemory,
} = require("./services/memory/brainMemoryService");
const selfTrainer = require("./services/self/selfTrainer");
const OpenAI = require("openai");
const openai = new OpenAI({ apiKey: config.OPENAI_KEY });
const autoReplyPath = path.join(__dirname, "memory/auto_reply.json");

let mainWindow, visualizerWindow, codeWindow;

function loadAutoReplies() {
  try {
    return JSON.parse(fs.readFileSync(autoReplyPath, "utf8"));
  } catch {
    return { entries: [] };
  }
}

function saveAutoReply(entry) {
  const data = loadAutoReplies();
  if (!data.entries.some((e) => e.question === entry.question)) {
    data.entries.push(entry);
    fs.writeFileSync(autoReplyPath, JSON.stringify(data, null, 2));
  }
}

function createWindows() {
  console.log("Creating application windows...");

  mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  mainWindow.loadFile("index.html");

  visualizerWindow = new BrowserWindow({
    width: 400,
    height: 600,
    x: 1020,
    y: 0,
    alwaysOnTop: true,
    resizable: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });
  visualizerWindow.loadFile("visualizer.html");
  setVisualizerWindow(visualizerWindow);

  codeWindow = new BrowserWindow({
    width: 600,
    height: 500,
    show: false,
    title: "كود البوت",
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });
  codeWindow.loadFile("codeViewer.html");

  console.log("All windows created successfully!");
}

// Initialize the app when ready
app.whenReady().then(() => {
  console.log("Electron app is ready! Creating windows...");
  createWindows();
});

// Handle window lifecycle
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindows();
  }
});

ipcMain.handle("send-message", async (_, data) => {
  const inputText = data.text;
  db.logMessage("user", inputText);
  sendToVisualizer(`📥 استلام الرسالة: "${inputText}"`);

  const aiAnalysis = analyzeMessage(inputText);
  sendToVisualizer(`🔍 تحليل الرسالة`);
  sendToVisualizer(`🧠 نية: ${aiAnalysis.intent}`);
  sendToVisualizer(`💭 مزاج: ${aiAnalysis.mood}`);
  sendToVisualizer(`🧭 مجال الفهم: ${aiAnalysis.domain}`);

  const enrichedConcept = enrichConceptUnderstanding(inputText);
  saveConceptAnalysis({ text: inputText, ...enrichedConcept });
  selfTrainer.storeConceptAnalysis({ text: inputText, ...enrichedConcept });
  selfTrainer.storeLearningNote(
    `تم تحليل: "${inputText}" ➜ مجال: ${enrichedConcept.domain}`,
  );
  sendToVisualizer(
    `📚 حفظ تحليل المفهوم: ${enrichedConcept.domain} (ثقة: ${enrichedConcept.confidence})`,
  );

  memoryService.appendNote(
    `المستخدم قال: "${inputText}" (نية: ${aiAnalysis.intent}، مزاج: ${aiAnalysis.mood})`,
  );
  memoryService.updateMemory("lastInteraction", Date.now());
  memoryService.updateMemory("lastIntent", aiAnalysis.intent);
  memoryService.updateMemory("lastMood", aiAnalysis.mood);

  brainEngine.evolveBrain();
  sendToVisualizer(`🔄 تطوير العقل الداخلي`);

  const autoReplies = loadAutoReplies();
  const found = autoReplies.entries.find((e) => e.question === inputText);
  if (found) {
    sendToVisualizer(`✨ رد مخزن: ${found.response}`);
    db.logMessage("bot", found.response);
    return found.response;
  }

  const knowledgeMatch = searchKnowledge(inputText, aiAnalysis.domain);
  if (knowledgeMatch) {
    sendToVisualizer(`🧠 رد من ملفات المعرفة: ${knowledgeMatch}`);
    db.logMessage("bot", knowledgeMatch);
    saveAutoReply({
      question: inputText,
      intent: aiAnalysis.intent,
      mood: aiAnalysis.mood,
      domain: aiAnalysis.domain,
      response: knowledgeMatch,
    });
    return knowledgeMatch;
  }

  const contextData = loadConceptMemory();
  let contextSummary = "";
  if (contextData.length > 0) {
    const lastContexts = contextData.slice(-5);
    contextSummary = lastContexts
      .map(
        (e) =>
          `المجال: ${e.domain} | ثقة: ${e.confidence} | تحليل: ${e.explanation}`,
      )
      .join("\n");
  }

  const chatHistory = db.getRecentMessages(10).map((msg) => ({
    role: msg.role === "bot" ? "assistant" : msg.role,
    content: msg.message,
  }));

  let prompt = config.personalities[data.character] || "أنت مساعد ذكي.";
  prompt += `\n\n📌 ملاحظات من المحادثات السابقة:\n${contextSummary}\n`;

  if (aiAnalysis.mood === "negative") {
    prompt += "\nإذا شعرت أن المستخدم متعب أو حزين، كن لطيفًا جدًا وتعاطفي.";
  } else if (aiAnalysis.mood === "positive") {
    prompt += "\nإذا كان المستخدم سعيدًا، شاركه الحماس ورد بمرح.";
  } else if (aiAnalysis.mood === "confused") {
    prompt += "\nإذا بدا مرتبكًا، ساعده بصبر وهدوء وبأسلوب مبسّط.";
  }

  chatHistory.unshift({ role: "system", content: prompt });
  chatHistory.push({ role: "user", content: inputText });

  sendToVisualizer(`📤 إرسال المحادثة إلى GPT...`);
  let reply = "❌ حصل خطأ أثناء توليد الرد";
  try {
    const res = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: chatHistory,
    });
    reply = res.choices[0].message.content;
    sendToVisualizer(`✅ تم توليد الرد من GPT`);
  } catch (err) {
    console.error("GPT Error:", err);
    sendToVisualizer(`❌ خطأ من GPT: ${err.message}`);
  }

  db.logMessage("bot", reply);

  if (/```(?:[a-zA-Z]*\n)?[\s\S]*?```/.test(reply)) {
    const codeExtract = reply.match(/```(?:[a-zA-Z]*\n)?([\s\S]*?)```/);
    if (codeExtract && codeExtract[1]) {
      codeWindow.show();
      codeWindow.webContents.send("display-code", codeExtract[1]);
    }
  }

  saveAutoReply({
    question: inputText,
    intent: aiAnalysis.intent,
    mood: aiAnalysis.mood,
    domain: aiAnalysis.domain,
    response: reply,
  });

  return reply;
});

// File operations
ipcMain.handle("open-file", async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog({
    properties: ["openFile"],
    filters: [{ name: "HTML Files", extensions: ["html", "htm", "js", "txt"] }],
  });
  if (canceled || filePaths.length === 0) return "";
  return fs.readFileSync(filePaths[0], "utf8");
});

ipcMain.handle("save-file", async (_, content) => {
  const { canceled, filePath } = await dialog.showSaveDialog({
    defaultPath: "code.html",
    filters: [{ name: "HTML Files", extensions: ["html", "htm", "js", "txt"] }],
  });
  if (canceled || !filePath) return false;
  fs.writeFileSync(filePath, content);
  return true;
});

// Logging
ipcMain.on("log-message", (_, msg) => {
  console.log("[LOG]", msg);
});

console.log("Main process initialized successfully.");
