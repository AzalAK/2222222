// renderer.js - نسخة مطابقة v0.dev كاملة مع تبويبات وتفاعل ملفات

const inputField = document.getElementById('input');
const chatBox = document.getElementById('chat-container');
const visualizerLog = document.getElementById('visualizer-log');
const characterSelector = document.getElementById('character');
const iframe = document.getElementById('iframe-preview');
const codeSection = document.getElementById('code-section');
const fileTree = document.getElementById('file-tree');
const editorTabs = document.createElement('div');
editorTabs.id = 'editor-tabs';
editorTabs.style.display = 'flex';
editorTabs.style.background = '#252526';
editorTabs.style.borderBottom = '1px solid #444';
editorTabs.style.padding = '4px';
editorTabs.style.gap = '5px';

const files = {
  'app/page.html': '<h1>Hello World</h1>',
  'components/example.js': "console.log('Hello from component');"
};

let openTabs = [];
let activeFile = 'app/page.html';

function setActiveFile(path) {
  activeFile = path;
  window.editor.setValue(files[path]);
  document.getElementById('active-file').textContent = path;
  renderTabs();
}

function renderTabs() {
  editorTabs.innerHTML = '';
  openTabs.forEach(path => {
    const tab = document.createElement('div');
    tab.textContent = path.split('/').pop();
    tab.style.padding = '4px 8px';
    tab.style.cursor = 'pointer';
    tab.style.background = path === activeFile ? '#1e1e1e' : '#333';
    tab.style.borderRadius = '4px';
    tab.onclick = () => setActiveFile(path);
    editorTabs.appendChild(tab);
  });
}

function renderFileTree() {
  fileTree.innerHTML = '';
  const tree = {};
  Object.keys(files).forEach(path => {
    const [folder, file] = path.split('/');
    tree[folder] = tree[folder] || [];
    tree[folder].push({ name: file, path });
  });

  for (const folder in tree) {
    const folderNode = document.createElement('div');
    folderNode.textContent = '📁 ' + folder;
    folderNode.style.fontWeight = 'bold';

    const childList = document.createElement('div');
    childList.style.paddingLeft = '1rem';

    tree[folder].forEach(file => {
      const fileNode = document.createElement('div');
      fileNode.textContent = '📄 ' + file.name;
      fileNode.onclick = () => {
        if (!openTabs.includes(file.path)) openTabs.push(file.path);
        setActiveFile(file.path);
      };
      childList.appendChild(fileNode);
    });

    folderNode.appendChild(childList);
    fileTree.appendChild(folderNode);
  }
}

// واجهة قابل للإخفاء
let isCodeSectionVisible = true;
function toggleCodeSection() {
  if (isCodeSectionVisible) {
    codeSection.style.display = 'none';
    createToggleArrow();
  } else {
    codeSection.style.display = 'flex';
    removeToggleArrow();
  }
  isCodeSectionVisible = !isCodeSectionVisible;
}

function createToggleArrow() {
  const btn = document.createElement('button');
  btn.id = 'reopen-code-section';
  btn.innerText = '<->';
  btn.style.position = 'absolute';
  btn.style.top = '10px';
  btn.style.right = '10px';
  btn.style.zIndex = 9999;
  btn.style.background = '#28a745';
  btn.style.color = 'white';
  btn.style.border = 'none';
  btn.style.borderRadius = '4px';
  btn.style.padding = '6px';
  btn.onclick = toggleCodeSection;
  document.body.appendChild(btn);
}

function removeToggleArrow() {
  const btn = document.getElementById('reopen-code-section');
  if (btn) btn.remove();
}

// تحميل بعد DOM
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('code-editor-area').prepend(editorTabs);
  renderFileTree();
  setActiveFile(activeFile);
  const toggleBtn = document.createElement('button');
  toggleBtn.innerText = '⛶';
  toggleBtn.style.marginLeft = '0.5rem';
  toggleBtn.onclick = toggleCodeSection;
  document.querySelector('#code-header div').appendChild(toggleBtn);
});

function send() {
  const text = inputField.value.trim();
  if (!text) return;
  logToVisualizer("🟢 المستخدم: " + text);
  displayMessage(text, 'user');
  window.electronAPI.sendMessage({ text, character: characterSelector?.value || 'alpha' })
    .then(displayBotResponse)
    .catch(err => displayMessage('⚠️ خطأ: ' + err.message, 'bot'));
  inputField.value = '';
}

function displayMessage(text, sender) {
  const div = document.createElement('div');
  div.classList.add('message', sender);
  div.textContent = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function displayBotResponse(text) {
  displayMessage(text, 'bot');
}

function runCode() {
  const code = window.editor.getValue();
  iframe.srcdoc = code;
  logToVisualizer("🚀 تم تشغيل الكود في المعاينة");
  files[activeFile] = code;
}

function newProject() {
  const name = prompt('أدخل اسم الملف:');
  if (!name) return;
  const path = 'app/' + name;
  files[path] = '';
  openTabs.push(path);
  setActiveFile(path);
  renderFileTree();
  logToVisualizer(`📄 أُنشئ ملف جديد: ${path}`);
}

function logToVisualizer(msg) {
  const div = document.createElement('div');
  div.textContent = msg;
  visualizerLog.appendChild(div);
  visualizerLog.scrollTop = visualizerLog.scrollHeight;
}

function handleKeyPress(event) {
  if (event.key === 'Enter') send();
}

function toggleVisualizer() {
  visualizerLog.style.display = visualizerLog.style.display === 'none' ? 'block' : 'none';
}

window.send = send;
window.runCode = runCode;
window.newProject = newProject;
window.handleKeyPress = handleKeyPress;
window.toggleVisualizer = toggleVisualizer;
