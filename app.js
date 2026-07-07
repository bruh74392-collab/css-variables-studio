// App State
let state = {
  tokens: [
    { name: '--theme-bg', value: '#090912' },
    { name: '--theme-primary', value: '#06b6d4' },
    { name: '--theme-card-bg', value: 'rgba(255, 255, 255, 0.03)' },
    { name: '--theme-card-border', value: 'rgba(255, 255, 255, 0.08)' },
    { name: '--theme-card-text', value: '#f3f4f6' },
    { name: '--theme-card-radius', value: '12px' }
  ]
};

// Dom Elements
const btnAddToken = document.getElementById('btn-add-token');
const tokensBody = document.getElementById('tokens-body');
const previewViewport = document.getElementById('preview-viewport');
const codeOutput = document.getElementById('code-output');
const btnCopy = document.getElementById('btn-copy');

const presetBtns = document.querySelectorAll('.preset-btn');
const copyToast = document.getElementById('copy-toast');
const githubLink = document.getElementById('github-link');

// Set GitHub Link dynamically
if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
  const parts = window.location.pathname.split('/');
  if (parts.length >= 2) {
    const repoName = parts[1];
    githubLink.href = `https://github.com/${window.location.hostname.split('.')[0]}/${repoName}`;
  }
}

// Preset themes
const THEMES = {
  dark: [
    { name: '--theme-bg', value: '#05050a' },
    { name: '--theme-primary', value: '#3b82f6' },
    { name: '--theme-card-bg', value: 'rgba(255, 255, 255, 0.02)' },
    { name: '--theme-card-border', value: 'rgba(255, 255, 255, 0.08)' },
    { name: '--theme-card-text', value: '#f3f4f6' },
    { name: '--theme-card-radius', value: '16px' }
  ],
  neon: [
    { name: '--theme-bg', value: '#0c0017' },
    { name: '--theme-primary', value: '#ff007f' },
    { name: '--theme-card-bg', value: 'rgba(255, 0, 127, 0.04)' },
    { name: '--theme-card-border', value: '#ff007f' },
    { name: '--theme-card-text', value: '#00ffff' },
    { name: '--theme-card-radius', value: '4px' }
  ],
  nord: [
    { name: '--theme-bg', value: '#2e3440' },
    { name: '--theme-primary', value: '#88c0d0' },
    { name: '--theme-card-bg', value: '#3b4252' },
    { name: '--theme-card-border', value: '#434c5e' },
    { name: '--theme-card-text', value: '#eceff4' },
    { name: '--theme-card-radius', value: '8px' }
  ]
};

// Initialize
initListeners();
rebuildAll();

function initListeners() {
  btnAddToken.addEventListener('click', () => {
    state.tokens.push({
      name: `--theme-custom-${state.tokens.length + 1}`,
      value: '#ffffff'
    });
    rebuildAll();
  });

  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const thName = btn.dataset.theme;
      if (THEMES[thName]) {
        state.tokens = JSON.parse(JSON.stringify(THEMES[thName]));
        rebuildAll();
      }
    });
  });

  btnCopy.addEventListener('click', copySnippetCode);
}

// Complete builder
function rebuildAll() {
  renderTable();
  applyVariablesToPreview();
  compileSnippet();
}

function renderTable() {
  tokensBody.innerHTML = '';
  
  state.tokens.forEach((token, idx) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><input type="text" class="inp-token-name" value="${escapeHtml(token.name)}"></td>
      <td><input type="text" class="inp-token-val" value="${escapeHtml(token.value)}"></td>
      <td><button class="btn-remove-token" data-idx="${idx}">✕</button></td>
    `;
    
    // Listeners inside inputs fields
    const nameInp = tr.querySelector('.inp-token-name');
    const valInp = tr.querySelector('.inp-token-val');
    
    nameInp.addEventListener('input', (e) => {
      token.name = e.target.value.trim();
      applyVariablesToPreview();
      compileSnippet();
    });
    
    valInp.addEventListener('input', (e) => {
      token.value = e.target.value.trim();
      applyVariablesToPreview();
      compileSnippet();
    });
    
    tr.querySelector('.btn-remove-token').addEventListener('click', () => {
      state.tokens.splice(idx, 1);
      rebuildAll();
    });
    
    tokensBody.appendChild(tr);
  });
}

function applyVariablesToPreview() {
  // Clear old variables property values from preview
  previewViewport.removeAttribute('style');
  
  state.tokens.forEach(t => {
    if (t.name && t.name.startsWith('--')) {
      previewViewport.style.setProperty(t.name, t.value);
    }
  });
}

function compileSnippet() {
  const parts = [];
  state.tokens.forEach(t => {
    if (t.name) {
      parts.push(`  ${t.name}: ${t.value};`);
    }
  });
  
  codeOutput.textContent = `:root {\n${parts.join('\n')}\n}`;
}

// Copy Code
function copySnippetCode() {
  const code = codeOutput.textContent;
  if (code && !code.startsWith('Gen')) {
    navigator.clipboard.writeText(code).then(() => {
      copyToast.classList.add('show');
      setTimeout(() => {
        copyToast.classList.remove('show');
      }, 2500);
    });
  }
}

// Escape strings utility
function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
