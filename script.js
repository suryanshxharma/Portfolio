/**
 * Suryansh Sharma Portfolio - Interactive Scripts
 */

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

window.addEventListener('pageshow', (event) => {
  if (event.persisted) {
    window.scrollTo(0, 0);
  }
});

document.addEventListener('DOMContentLoaded', () => {
  window.scrollTo(0, 0);
  initTheme();
  initMobileMenu();
  initTerminal();
  initProjectDialogs();
  initDemos();
  initScrollFallback();
  initContactForm();
  initGTALoadingScreen();
  initGTAWantedHUD();
  initGTARadioStation();
  initGTAScrollBackground();
  initGTACursor();
  initGTAHUDClock();
  initSanAndreasPauseMenu();
  initRadioWheelModal();
  initCheatCodes();
  initHybridModeSwitch();
  initProAccentSwitcher();
  initCopyEmailButton();
  initProjectCardMiniDemos();
  initPro3DWebGL();
  initPro3DCardTilt();
  initRapSheetModal();
});

/* ==========================================================================
   THEME MANAGER
   ========================================================================== */
function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  const getTheme = () => {
    return document.documentElement.dataset.theme || 'dark';
  };

  const setTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
    
    // Update color-scheme meta tag
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.content = theme === 'dark' ? 'dark' : 'light';
    }
  };

  // Click handler
  toggleBtn.addEventListener('click', () => {
    const nextTheme = getTheme() === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  });

  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });
}

/* ==========================================================================
   MOBILE MENU
   ========================================================================== */
function initMobileMenu() {
  const toggle = document.getElementById('mobile-menu-toggle');
  const menu = document.getElementById('nav-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', !isExpanded);
    menu.classList.toggle('active');
  });

  // Close menu when clicking link
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      menu.classList.remove('active');
    });
  });
}

/* ==========================================================================
   TERMINAL CLI EMULATOR
   ========================================================================== */
function initTerminal() {
  const input = document.getElementById('terminal-input');
  const history = document.getElementById('terminal-history');
  const shortcuts = document.querySelectorAll('.terminal-btn-cmd');
  if (!input || !history) return;

  // Pre-configured command outputs
  const commands = {
    help: () => `
      <p class="cmd-text">Available commands:</p>
      <p>  <span class="cmd-text">about</span>        - Personal summary and background</p>
      <p>  <span class="cmd-text">projects</span>     - Core project portfolio overview</p>
      <p>  <span class="cmd-text">skills</span>       - Technical capabilities checklist</p>
      <p>  <span class="cmd-text">git log</span>      - View career & engineering commit history</p>
      <p>  <span class="cmd-text">cat resume</span>   - Display full resume dossier</p>
      <p>  <span class="cmd-text">dossier</span>      - Export / print formatted GTA Mission Dossier</p>
      <p>  <span class="cmd-text">sudo hire</span>    - Request contract or interview discussion</p>
      <p>  <span class="cmd-text">wanted</span>       - Check current Vice City 6-Star Reputation level</p>
      <p>  <span class="cmd-text">football</span>     - Varsity football coordination & tactical vision</p>
      <p>  <span class="cmd-text">esports</span>      - Pro esports background & creator growth record</p>
      <p>  <span class="cmd-text">clear</span>        - Clear terminal console screen</p>
    `,
    'git log': () => `
      <p style="color: #ffcc00;">commit a1b2c3d4 (HEAD -> main)</p>
      <p class="text-dim">Author: Suryansh Sharma &lt;suryanshxharma@gmail.com&gt;</p>
      <p class="text-dim">Date:   Class of 2026</p>
      <p>&nbsp;&nbsp;feat(ai): Vision Transformer & ResNet-50 97.91% crop disease XAI</p>
      <p>&nbsp;</p>
      <p style="color: #ffcc00;">commit e5f6a7b8</p>
      <p class="text-dim">Author: Suryansh Sharma &lt;suryanshxharma@gmail.com&gt;</p>
      <p>&nbsp;&nbsp;feat(quant): sequential LSTM/GRU 21-indicator stock prediction pipeline</p>
      <p>&nbsp;</p>
      <p style="color: #ffcc00;">commit c9d0e1f2</p>
      <p class="text-dim">Author: Suryansh Sharma &lt;suryanshxharma@gmail.com&gt;</p>
      <p>&nbsp;&nbsp;feat(growth): multi-agent intent extractor & Reddit lead generator</p>
    `,
    'cat resume': () => `
      <p class="output-success">📄 SURYANSH SHARMA - RESUME DOSSIER</p>
      <p class="text-dim">--------------------------------------------------</p>
      <p><strong>Education:</strong> B.Tech in CSE @ Jaypee University of Information Technology (2022 - 2026)</p>
      <p><strong>Location:</strong> Himachal Pradesh / Delhi NCR, India (Open to Remote / Relocation)</p>
      <p><strong>Role:</strong> Machine Learning Engineer & Technical Growth Hacker</p>
      <p><strong>Certifications:</strong> AWS Certified Cloud Practitioner</p>
      <p><strong>Contact:</strong> suryanshxharma@gmail.com | <a href="https://linkedin.com/in/suryanshxharma" target="_blank" rel="noopener noreferrer" style="color: #00f0ff;">linkedin.com/in/suryanshxharma</a></p>
      <p class="text-dim">--------------------------------------------------</p>
      <p>📥 Direct PDF Download: <a href="Suryansh_Sharma_Resume.pdf" download="Suryansh_Sharma_Resume.pdf" target="_blank" rel="noopener noreferrer" style="color: #ff007f; font-weight: 700; text-decoration: underline;">[Download Suryansh_Sharma_Resume.pdf]</a></p>
      <p>🚨 Police Rap Sheet: <button type="button" onclick="openRapSheetModal()" style="background: rgba(185,28,28,0.25); border: 1px solid #b91c1c; color: #ff4d4d; padding: 2px 8px; border-radius: 4px; cursor: pointer; font-family: monospace;">open rapsheet</button></p>
    `,
    dossier: () => {
      openRapSheetModal();
      return `
        <p class="output-success">📂 [OPENING VCPD CLASSIFIED RAP SHEET & CRIMINAL RECORD] 📂</p>
        <p class="text-dim">--------------------------------------------------</p>
        <p>Subject: SURYANSH SHARMA // 6-Star Wanted Record loaded.</p>
        <p>Review charges, evidence dossiers, and print official police rap sheet from the dossier console.</p>
      `;
    },
    rapsheet: () => {
      openRapSheetModal();
      return `<p class="output-success">📂 VCPD Rap Sheet dossier opened on screen.</p>`;
    },
    'sudo hire': () => {
      addCash(500000);
      addReputationStar();
      triggerGTAMissionPassed('OFFER EXTENDED! ⭐⭐⭐', '+$500,000 SIGNING BONUS');
      return `
        <p class="output-success">🎉 [ACCESS GRANTED - ROOT PRIVILEGES] 🎉</p>
        <p class="text-dim">--------------------------------------------------</p>
        <p>You've unlocked the executive hiring fast-track!</p>
        <p>Let's build scalable AI engineering and growth systems together:</p>
        <p>👉 <a href="mailto:suryanshxharma@gmail.com?subject=Opportunity%20Discussion%20with%20Suryansh" style="color: #2ecc71; font-weight: 700; text-decoration: underline;">Email suryanshxharma@gmail.com</a></p>
        <p>👉 Or scroll down to the <a href="#contact" style="color: #ff007f; font-weight: 700;">#contact</a> section to send a direct message.</p>
      `;
    },
    about: () => `
      <p class="output-success">🙋‍♂️ Suryansh Sharma - Machine Learning Developer & Technical Growth Hacker</p>
      <p class="text-dim">--------------------------------------------------</p>
      <p>B.Tech CSE student at JUIT Class of 2026, combining engineering rigor with digital distribution and audience growth.</p>
      <p>Focusing on: Deep Learning, Explainable AI (XAI), Chronological financial forecasting, and Multi-Agent lead engines.</p>
      <p>Creative & Operations: Former pro esports athlete, high-retention video editor, and content growth strategist scaling 10+ accounts.</p>
      <p>Freelance & Industry: Self-employed Full-Stack AI & Automation developer delivering 5+ production enterprise web apps.</p>
    `,
    projects: () => `
      <p class="output-success">📂 Core Project Portfolios:</p>
      <p class="text-dim">--------------------------------------------------</p>
      <p>1. <span class="cmd-text">crop-disease</span>   - ResNet-50 + ViT diagnostic system with Grad-CAM & LIME (97.91% validation accuracy).</p>
      <p>2. <span class="cmd-text">stock-forecast</span>  - Chronological sequential LSTM/GRU compare pipelines with zero leakage.</p>
      <p>3. <span class="cmd-text">growth-agent</span>    - Social platform crawling multi-agent LLM scoring lead queue.</p>
      <p>4. <span class="cmd-text">billflow-wa</span>     - Free Digital receipts UPI invoice redirect tool with background cash chimes.</p>
      <p>5. <span class="cmd-text">zen-study-timer</span> - Ambient study timer with React 19, Supabase sync & Razorpay Pro SaaS.</p>
      <p>6. <span class="cmd-text">exambro</span>         - AI exam prep copilot with adaptive quiz generation & weakness analytics.</p>
      <p>7. <span class="cmd-text">lunar-lander</span>    - PPO/DQN Rocket RL studio solving specification gaming (264.93 calm score).</p>
      <p>8. <span class="cmd-text">gameqa-ai</span>       - Autonomous Godot/Unity playtesting bots, softlock detection & CI/CD gate.</p>
      <p>9. <span class="cmd-text">gamepad-ai</span>      - Self-improving NES speedrun & PPO agent (18.93s / 1,136f SMB 1-1 record).</p>
      <p class="text-dim">Type any project name (e.g. <span class="cmd-text">lunar-lander</span>) to drill down directly.</p>
    `,
    skills: () => `
      <p class="output-success">🛠️ Technical Stack:</p>
      <p class="text-dim">--------------------------------------------------</p>
      <p><strong class="cmd-text">Languages:</strong> Python, C++, JAVA, MATLAB, HTML, CSS, JavaScript, React 19</p>
      <p><strong class="cmd-text">Libraries & ML:</strong> PyTorch, TensorFlow, Scikit-Learn, OpenCV, Hugging Face, Streamlit</p>
      <p><strong class="cmd-text">Cloud & Tools:</strong> AWS Certified Cloud Practitioner, Supabase, Razorpay API, Git, Vercel</p>
    `,
    football: () => `
      <p class="output-success">⚽ Varsity Football Captaincy & Leadership:</p>
      <p class="text-dim">--------------------------------------------------</p>
      <p>Directed tactical squad training and regional player trial grids.</p>
      <p>Sports Organizer for Parakram '25 (coordinating 12+ external universities, 500+ athletes).</p>
      <p>National Cadet Corps (NCC) "C" Certificate candidate.</p>
      <p>Pro Esports Athlete & Content Strategist (10+ creator accounts managed, 10,000+ organic views driven).</p>
    `,
    esports: () => `
      <p class="output-success">🎮 Former Pro Esports Athlete & Content Strategist:</p>
      <p class="text-dim">--------------------------------------------------</p>
      <p>Competitive background translating elite reaction times, psychological focus, and high-intensity pacing into video editing and audience retention.</p>
      <p>Managed 10+ creator and brand accounts across YouTube, Reels, and Shorts, driving 10,000+ organic views.</p>
      <p>Specialization: Dynamic pacing, sound design, hook structuring, and algorithmic SEO.</p>
    `,
    clear: () => {
      history.innerHTML = '';
      return '';
    },
    // Sub-project details mapped
    'crop-disease': () => `
      <p class="output-success">🌱 Crop Disease Detection System:</p>
      <p>Hybrid ResNet-50 & Vision Transformer (ViT) architecture.</p>
      <p>Post-hoc explainable frameworks using Grad-CAM & LIME.</p>
      <p>Validation Accuracy: 97.91% | ROC-AUC: 0.99</p>
    `,
    'stock-forecast': () => `
      <p>📈 Stock Price Prediction Pipeline:</p>
      <p>Sequential forecasting comparison comparing GRU vs LSTM models in TensorFlow.</p>
      <p>Engineered 21 technical metrics (EMA, RSI, MACD, OBV) with strict train-validation chronological splitting.</p>
    `,
    'growth-agent': () => `
      <p>🤖 Typewise AI Growth Agent:</p>
      <p>Autonomous B2B intent extractor and Reddit crawler.</p>
      <p>Integrates qualitative LLM scoring alongside Recency & Upvotes metrics to synthesize custom lead drafts.</p>
    `,
    'billflow-wa': () => `
      <p>⚡ BillFlow WA: WhatsApp Billing SaaS:</p>
      <p>Digital invoice dispatch using free redirection hooks instead of premium API routes.</p>
      <p>Synthesizes checkout audio alerts on dashboard using Web Audio API.</p>
    `,
    'zen-study-timer': () => `
      <p>🧘 Zen Study Timer & Focus Suite:</p>
      <p>React 19 + Vite ambient productivity dashboard with multi-track soundscape audio synth.</p>
      <p>Supabase Cloud user sync & Razorpay Pro subscription payments with webhook verification.</p>
    `,
    'exambro': () => `
      <p>🎓 ExamBro: AI Exam Prep & Study Copilot:</p>
      <p>Converts lecture notes & syllabus slides into adaptive practice quizzes and flashcard decks.</p>
      <p>Generates real-time topic weakness heatmaps and step-by-step AI answer explanations.</p>
    `,
    'lunar-lander': () => `
      <p class="output-success">🚀 Lunar Lander RL — Reward Shaping & Specification Gaming Studio:</p>
      <p>Benchmarks PPO vs. DQN on Gymnasium LunarLander-v3 (Box2D) across multiple random seeds.</p>
      <p>Potential-based shaping achieved 264.93 ± 19.22 (50/50 landings) and eliminated hover reward hacking.</p>
    `,
    'gameqa-ai': () => `
      <p class="output-success">🛡️ GameQA AI — Autonomous Playtesting Platform:</p>
      <p>Direct Godot TCP bridge + 4 autonomous QA personas probing seams, softlocks, and OOB voids.</p>
      <p>Exports 5s MP4 repro clips, Jira tickets, HTML dashboards, and exits with code 1 in CI/CD.</p>
    `,
    'gamepad-ai': () => `
      <p class="output-success">🎮 Gamepad AI — Self-Improving Speedrunner & RL Agent:</p>
      <p>Episodic mistake-learning + warm-started PPO + 4 autonomous speed optimization operators.</p>
      <p>Smashed SMB 1-1 clear time down to 18.93s (1,136 frames) with live 60 FPS telemetry HUD.</p>
    `,
    'wanted': () => {
      addReputationStar();
      return `
        <p class="output-success">⭐ VICE CITY REPUTATION STATUS:</p>
        <p class="text-dim">--------------------------------------------------</p>
        <p>Current Wanted Level: <strong style="color: #ffcc00;">${currentWantedStars} / 6 STARS</strong></p>
        <p>Keep exploring projects, running demos, and submitting contact forms to reach MAX REPUTATION!</p>
      `;
    }
  };

  const escapeHtml = (str) => {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  const handleCommand = (cmdText) => {
    const cleanCmd = cmdText.trim().toLowerCase();
    const safeCmdText = escapeHtml(cmdText);
    
    // Add command input row to history
    const commandRow = document.createElement('p');
    commandRow.innerHTML = `<span class="prompt-symbol">suryansh@juit:~$</span> <span class="cmd-text">${safeCmdText}</span>`;
    history.appendChild(commandRow);

    if (cleanCmd === '') return;

    const responseDiv = document.createElement('div');
    if (commands[cleanCmd]) {
      responseDiv.innerHTML = commands[cleanCmd]();
    } else {
      responseDiv.innerHTML = `<p class="output-error">Command not found: "${safeCmdText}". Type <span class="cmd-text">help</span> to list available commands.</p>`;
    }
    history.appendChild(responseDiv);
    
    // Scroll terminal to bottom
    const windowEl = document.getElementById('terminal-body');
    if (windowEl) {
      windowEl.scrollTop = windowEl.scrollHeight;
    }
  };

  // Command history buffer for up/down arrows
  const cmdHistoryBuffer = [];
  let historyIndex = -1;

  // Keyboard Enter & Tab Autocomplete Listener
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = input.value;
      if (val.trim()) {
        cmdHistoryBuffer.push(val);
        historyIndex = cmdHistoryBuffer.length;
      }
      input.value = '';
      handleCommand(val);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const currentVal = input.value.trim().toLowerCase();
      if (!currentVal) return;
      const allCmds = Object.keys(commands);
      const match = allCmds.find(c => c.startsWith(currentVal));
      if (match) {
        input.value = match;
        playGTAMenuClickSound();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistoryBuffer.length > 0 && historyIndex > 0) {
        historyIndex--;
        input.value = cmdHistoryBuffer[historyIndex] || '';
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex < cmdHistoryBuffer.length - 1) {
        historyIndex++;
        input.value = cmdHistoryBuffer[historyIndex] || '';
      } else {
        historyIndex = cmdHistoryBuffer.length;
        input.value = '';
      }
    }
  });

  // Shortcut triggers
  shortcuts.forEach(btn => {
    btn.addEventListener('click', () => {
      const cmd = btn.getAttribute('data-cmd');
      handleCommand(cmd);
    });
  });

  // Auto-run "about" and "help" command on page load to introduce the CLI
  setTimeout(() => {
    handleCommand('about');
  }, 500);
}

/* ==========================================================================
   PROJECT MODALS (DIALOGS)
   ========================================================================== */
function initProjectDialogs() {
  const triggers = document.querySelectorAll('.btn-dialog-trigger');
  
  triggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const dialogId = btn.getAttribute('data-dialog');
      const dialog = document.getElementById(dialogId);
      if (dialog) {
        dialog.showModal();
        addReputationStar();
        addCash(100000);
        const projTitle = dialog.querySelector('h2') ? dialog.querySelector('h2').textContent : 'PROJECT DISCOVERED';
        triggerGTAMissionPassed(projTitle, '+$100,000 RESPECT');
      }
    });
  });

  // Handle closing elements
  const closeBtns = document.querySelectorAll('.dialog-close-btn');
  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const dialogId = btn.getAttribute('data-close');
      const dialog = document.getElementById(dialogId);
      if (dialog) {
        dialog.close();
      }
    });
  });

  // Click outside backdrop to close
  const dialogs = document.querySelectorAll('.project-dialog');
  dialogs.forEach(dialog => {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) {
        dialog.close();
      }
    });
  });
}

/* ==========================================================================
   INTERACTIVE DEMOS INSIDE DIALOGS
   ========================================================================== */
function initDemos() {
  /* --- 1. Crop Disease Detection Widget --- */
  const mcSlider = document.getElementById('mc-dropout-slider');
  const mcVal = document.getElementById('mc-val');
  const metricEce = document.getElementById('metric-ece');
  const metricConf = document.getElementById('metric-confidence');
  
  if (mcSlider) {
    mcSlider.addEventListener('input', (e) => {
      const val = parseInt(e.target.value);
      if (mcVal) mcVal.textContent = val;
      
      // Simulate calibration metrics changing based on MC passes
      // ECE drops as passes increase, confidence stabilizes
      const baseEce = 0.15;
      const calcEce = Math.max(0.015, baseEce - (val * 0.006)).toFixed(3);
      
      const calcConf = Math.min(96.8, 75.0 + (val * 1.1)).toFixed(1);
      
      if (metricEce) metricEce.textContent = calcEce;
      if (metricConf) metricConf.textContent = `${calcConf}%`;
    });
  }

  /* --- 2. Stock Prediction Chart Widget --- */
  const modelSelector = document.getElementById('model-selector');
  const pathGru = document.getElementById('path-gru');
  const pathLstm = document.getElementById('path-lstm');
  const legGru = document.getElementById('leg-gru');
  const legLstm = document.getElementById('leg-lstm');
  
  if (modelSelector) {
    modelSelector.addEventListener('change', (e) => {
      const val = e.target.value;
      
      // Toggle table highlights
      const maeCells = document.querySelectorAll('#row-mae td');
      const rmseCells = document.querySelectorAll('#row-rmse td');
      const mapeCells = document.querySelectorAll('#row-mape td');
      const dirCells = document.querySelectorAll('#row-dir td');

      const resetHighlights = () => {
        document.querySelectorAll('.custom-metrics-table td').forEach(c => c.classList.remove('highlight-val'));
      };
      
      resetHighlights();

      if (val === 'gru') {
        if (pathGru) { pathGru.style.opacity = '1'; pathGru.style.strokeWidth = '2'; }
        if (pathLstm) { pathLstm.style.opacity = '0.15'; pathLstm.style.strokeWidth = '1'; }
        if (legGru) legGru.style.opacity = '1';
        if (legLstm) legLstm.style.opacity = '0.3';
        
        // GRU is highlight
        if (maeCells[1]) maeCells[1].classList.add('highlight-val');
        if (rmseCells[1]) rmseCells[1].classList.add('highlight-val');
        if (mapeCells[1]) mapeCells[1].classList.add('highlight-val');
        if (dirCells[1]) dirCells[1].classList.add('highlight-val');
      } else if (val === 'lstm') {
        if (pathGru) { pathGru.style.opacity = '0.15'; pathGru.style.strokeWidth = '1'; }
        if (pathLstm) { pathLstm.style.opacity = '1'; pathLstm.style.strokeWidth = '2'; }
        if (legGru) legGru.style.opacity = '0.3';
        if (legLstm) legLstm.style.opacity = '1';
        
        // LSTM is highlight
        if (maeCells[2]) maeCells[2].classList.add('highlight-val');
        if (rmseCells[2]) rmseCells[2].classList.add('highlight-val');
        if (mapeCells[2]) mapeCells[2].classList.add('highlight-val');
        if (dirCells[2]) dirCells[2].classList.add('highlight-val');
      } else {
        // Both
        if (pathGru) { pathGru.style.opacity = '1'; pathGru.style.strokeWidth = '1.5'; }
        if (pathLstm) { pathLstm.style.opacity = '1'; pathLstm.style.strokeWidth = '1.5'; }
        if (legGru) legGru.style.opacity = '1';
        if (legLstm) legLstm.style.opacity = '1';
        
        // Highlight best values
        if (maeCells[1]) maeCells[1].classList.add('highlight-val');
        if (rmseCells[1]) rmseCells[1].classList.add('highlight-val');
        if (mapeCells[1]) mapeCells[1].classList.add('highlight-val');
        if (dirCells[2]) dirCells[2].classList.add('highlight-val');
      }
    });
  }

  /* --- 3. Typewise Growth Agent Simulator --- */
  const runAgentBtn = document.getElementById('btn-trigger-agent-simulation');
  const agentConsole = document.getElementById('agent-console-logs');
  
  if (runAgentBtn && agentConsole) {
    let simulating = false;
    
    const logs = [
      { text: 'System initialized. Connecting to Reddit scrapers...', delay: 200 },
      { text: 'Crawling r/SaaS, r/startups, and r/growth Hacking threads...', delay: 600 },
      { text: 'Scanned 14 new threads. Found 3 matches for keywords: "automated billing", "subscription analytics"', delay: 800 },
      { text: 'Analyzing thread: "Best way to handle receipt invoicing on WhatsApp?"', delay: 400 },
      { text: 'Agent Lead Scorer assessing intent...', delay: 500 },
      { text: 'QUALIFIED LEAD ID: u/saasbuilder99 | Karma: 1240 | Upvotes: 18 | Recency: 42m', delay: 300 },
      { text: 'Intent Category: Pain Point -> Automated Receipt dispatch expense high', delay: 400 },
      { text: 'Qualitative Intent Grade: A+ (High buying alignment)', delay: 200 },
      { text: 'Routing to Sales Copywriter Agent to synthesize pitch...', delay: 600 },
      { text: 'PITCH SYNTHESIZED: "Hey u/saasbuilder99, noticed you were looking for low cost billing. Have you checked out official WhatsApp redirection hooks? Mapped a tool BillFlow WA that does exactly this, scaling billing receipts dynamically at zero template expense..."', delay: 800 },
      { text: 'Queue item completed. Lead qualified successfully.', delay: 200, success: true }
    ];

    runAgentBtn.addEventListener('click', () => {
      if (simulating) return;
      simulating = true;
      runAgentBtn.disabled = true;
      runAgentBtn.textContent = 'Processing...';
      agentConsole.innerHTML = '';
      
      let index = 0;
      
      const printNextLog = () => {
        if (index >= logs.length) {
          simulating = false;
          runAgentBtn.disabled = false;
          runAgentBtn.textContent = 'Run Agent Pipeline';
          return;
        }

        const log = logs[index];
        const p = document.createElement('p');
        p.className = 'console-line';
        if (log.success) {
          p.classList.add('console-lead-success');
        }
        p.textContent = `[+] ${log.text}`;
        agentConsole.appendChild(p);
        agentConsole.scrollTop = agentConsole.scrollHeight;

        index++;
        setTimeout(printNextLog, log.delay);
      };

      printNextLog();
    });
  }

  /* --- 4. BillFlow WA Receipt & Audio Chime Synth --- */
  const uipBtn = document.getElementById('btn-generate-upi');
  const billAmount = document.getElementById('bill-amount');
  const receiptArea = document.getElementById('billflow-receipt-output');
  const receiptPriceText = document.getElementById('receipt-show-amount');
  
  const chimeBtn = document.getElementById('btn-trigger-chime');
  const volSlider = document.getElementById('chime-volume');
  const volVal = document.getElementById('vol-val');
  
  if (uipBtn && billAmount && receiptArea && receiptPriceText) {
    uipBtn.addEventListener('click', () => {
      const amt = parseFloat(billAmount.value).toFixed(2);
      if (isNaN(amt) || amt <= 0) return;
      
      receiptPriceText.textContent = `₹${amt}`;
      receiptArea.style.display = 'flex';
    });
  }

  if (volSlider && volVal) {
    volSlider.addEventListener('input', (e) => {
      volVal.textContent = `${e.target.value}%`;
    });
  }

  // Synthesis Audio chime using Web Audio API
  if (chimeBtn) {
    chimeBtn.addEventListener('click', () => {
      const volumeLevel = volSlider ? parseFloat(volSlider.value) / 100 : 0.6;
      playCashChime(volumeLevel);
    });
  }

  /* --- 5. Zen Study Timer Demo Widget --- */
  initZenTimerDemo();

  /* --- 6. ExamBro Demo Widget --- */
  initExamBroDemo();

  /* --- 7. Lunar Lander RL 50 Hz Sim Widget --- */
  initLunarSimDemo();

  /* --- 8. GameQA AI Audit Console Widget --- */
  initGameQADemo();

  /* --- 9. Gamepad AI Speedrun Optimizer Widget --- */
  initGamepadDemo();
}

function initZenTimerDemo() {
  const toggleBtn = document.getElementById('btn-zen-timer-toggle');
  const display = document.getElementById('zen-demo-time-display');
  const cardDisplay = document.getElementById('card-timer-display');
  const soundBtns = document.querySelectorAll('.sound-chip-btn');

  let seconds = 25 * 60;
  let timerInterval = null;
  let isRunning = false;

  const updateDisplay = () => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    if (display) display.textContent = formatted;
    if (cardDisplay) cardDisplay.textContent = formatted;
  };

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      if (isRunning) {
        clearInterval(timerInterval);
        isRunning = false;
        toggleBtn.textContent = '▶ Resume Focus Session';
      } else {
        isRunning = true;
        toggleBtn.textContent = '⏸ Pause Session';
        timerInterval = setInterval(() => {
          if (seconds > 0) {
            seconds--;
            updateDisplay();
          } else {
            clearInterval(timerInterval);
            isRunning = false;
            toggleBtn.textContent = '▶ Start Focus Session';
            seconds = 25 * 60;
            updateDisplay();
            playAmbientTone(528, 0.4); // Solfeggio 528Hz bell chime on completion
          }
        }, 1000);
      }
    });
  }

  // Audio Soundscape Synthesizer
  soundBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const isActive = btn.classList.toggle('active');
      const soundType = btn.getAttribute('data-sound');
      if (isActive) {
        const freqs = { rain: 220, cafe: 330, fire: 440, forest: 550 };
        playAmbientTone(freqs[soundType] || 440, 0.2);
      }
    });
  });
}

function playAmbientTone(freq, volume) {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    if (ctx.state === 'suspended') ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.8);
  } catch (err) {
    console.error('Ambient Audio synth failed:', err);
  }
}

function initExamBroDemo() {
  const quizBtns = document.querySelectorAll('.quiz-option-btn');
  const feedbackBox = document.getElementById('exambro-quiz-feedback');

  quizBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Reset active selections
      quizBtns.forEach(b => {
        b.classList.remove('correct-selected', 'wrong-selected');
      });

      const isCorrect = btn.getAttribute('data-correct') === 'true';
      if (isCorrect) {
        btn.classList.add('correct-selected');
        if (feedbackBox) {
          feedbackBox.className = 'quiz-explanation-box success';
          feedbackBox.style.display = 'block';
          feedbackBox.innerHTML = `<strong>Correct!</strong> Grad-CAM (Gradient-weighted Class Activation Mapping) produces coarse localization maps highlighting key visual regions used by deep CNNs.`;
        }
        playAmbientTone(660, 0.3);
      } else {
        btn.classList.add('wrong-selected');
        if (feedbackBox) {
          feedbackBox.className = 'quiz-explanation-box error';
          feedbackBox.style.display = 'block';
          feedbackBox.innerHTML = `<strong>Not quite.</strong> Ridge regression and one-hot encoding are tabular/labeling methods, whereas Grad-CAM visualizes spatial CNN attention heatmaps.`;
        }
        playAmbientTone(220, 0.3);
      }
    });
  });
}

function initLunarSimDemo() {
  const canvas = document.getElementById('lunar-sim-canvas');
  const launchBtn = document.getElementById('btn-lunar-launch');
  const policySelect = document.getElementById('lunar-sim-policy');
  const altEl = document.getElementById('lunar-tel-alt');
  const vyEl = document.getElementById('lunar-tel-vy');
  const scoreEl = document.getElementById('lunar-tel-true');
  const statusEl = document.getElementById('lunar-tel-status');
  if (!canvas || !launchBtn || !policySelect) return;

  const ctx = canvas.getContext('2d');
  let animId = null;

  function drawScene(x, y, angle, thrusting, windArrow) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Stars
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    for (let i = 0; i < 18; i++) {
      ctx.fillRect((i * 73) % canvas.width, (i * 41) % 130, 1.5, 1.5);
    }

    // Terrain & Helipad
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 180);
    ctx.lineTo(130, 175);
    ctx.lineTo(145, 182);
    ctx.lineTo(235, 182);
    ctx.lineTo(250, 174);
    ctx.lineTo(canvas.width, 180);
    ctx.stroke();

    // Helipad flags
    ctx.fillStyle = '#2ecc71';
    ctx.fillRect(150, 178, 80, 4);
    ctx.fillStyle = '#ffcc00';
    ctx.fillRect(148, 162, 2, 16);
    ctx.fillRect(230, 162, 2, 16);

    if (windArrow) {
      ctx.fillStyle = '#00f0ff';
      ctx.font = '11px monospace';
      ctx.fillText('WIND >> 15.0', 12, 20);
    }

    // Lander
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    if (thrusting) {
      ctx.fillStyle = '#ff6b35';
      ctx.beginPath();
      ctx.moveTo(-5, 8);
      ctx.lineTo(0, 22 + Math.random() * 6);
      ctx.lineTo(5, 8);
      ctx.closePath();
      ctx.fill();
    }

    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(-9, 8);
    ctx.lineTo(9, 8);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-7, 8);
    ctx.lineTo(-11, 14);
    ctx.moveTo(7, 8);
    ctx.lineTo(11, 14);
    ctx.stroke();
    ctx.restore();
  }

  drawScene(190, 32, 0, false, false);

  launchBtn.addEventListener('click', () => {
    if (animId) cancelAnimationFrame(animId);
    const mode = policySelect.value;
    let x = 135;
    let y = 26;
    let vx = mode === 'wind' ? 0.55 : 0.35;
    let vy = 0.2;
    let angle = -0.08;
    let frame = 0;
    let score = 0;
    if (statusEl) statusEl.textContent = 'DESCENDING';

    function step() {
      frame++;
      const targetX = 190;
      let thrust = false;

      if (mode === 'hack') {
        // Specification gaming: hover indefinitely mid-air
        if (y > 92) {
          vy -= 0.11;
          thrust = true;
        } else {
          vy += 0.04;
        }
        vx += (targetX - x) * 0.002 - vx * 0.08;
        angle = -vx * 0.04;
        score -= 0.6; // True score drops while shaped hover score rises
        if (frame > 200) {
          if (statusEl) statusEl.textContent = 'TIMEOUT (-122.8)';
          drawScene(x, y, angle, false, false);
          return;
        }
      } else {
        // Potential shaping / wind landing
        const windDrift = mode === 'wind' ? Math.sin(frame * 0.12) * 0.045 : 0;
        vx += (targetX - x) * 0.0035 - vx * 0.06 + windDrift;
        if (y < 145 && vy > 0.7) {
          vy -= 0.075;
          thrust = true;
        } else if (y >= 145 && vy > 0.35) {
          vy -= 0.095;
          thrust = true;
        } else {
          vy += 0.035;
        }
        angle = -vx * 0.05;
        score = Math.min(mode === 'wind' ? 151.4 : 264.9, score + (thrust ? 1.8 : 2.3));
      }

      x += vx;
      y += vy;

      const normAlt = Math.max(0, ((168 - y) / 142) * 1.4).toFixed(2);
      if (altEl) altEl.textContent = normAlt;
      if (vyEl) vyEl.textContent = (-vy).toFixed(2);
      if (scoreEl) scoreEl.textContent = score.toFixed(1);

      if (y >= 168) {
        y = 168;
        angle = 0;
        drawScene(x, y, angle, false, mode === 'wind');
        if (statusEl) statusEl.textContent = mode === 'wind' ? 'LANDED (WIND)' : 'LANDED (SOLVED)';
        playAmbientTone(520, 0.25);
        return;
      }

      drawScene(x, y, angle, thrust, mode === 'wind');
      animId = requestAnimationFrame(step);
    }

    step();
  });
}

function initGameQADemo() {
  const runBtn = document.getElementById('btn-run-gameqa-audit');
  const personaSelect = document.getElementById('gameqa-sim-persona');
  const consoleLogs = document.getElementById('gameqa-console-logs');
  if (!runBtn || !personaSelect || !consoleLogs) return;

  runBtn.addEventListener('click', () => {
    const persona = personaSelect.value;
    runBtn.disabled = true;
    runBtn.textContent = 'Auditing Build...';
    consoleLogs.innerHTML = '';

    const scripts = {
      boundary: [
        { text: '> [TCP :9050] Connected to Godot 4.x gameqa_bridge.gd', delay: 200 },
        { text: '> Spawning Bot: Collision Boundary Prober (300 steps)', delay: 450 },
        { text: 'WARNING: Player velocity=(0.00, 0.00) despite Right+Jump input @ (412, 88)', delay: 650, cls: 'log-warn' },
        { text: 'CRITICAL [SOFTLOCK]: Geometry seam trap clustered (radius 12px)', delay: 600, cls: 'log-warn' },
        { text: '> Exported: repro_softlock_412_88.mp4 (5.0s) + Jira Ticket #GQA-104', delay: 500, cls: 'log-success' },
        { text: '> CI/CD Quality Gate: EXIT CODE 1 (1 Critical Blocker Halted)', delay: 400, cls: 'log-warn' }
      ],
      chaos: [
        { text: '> [TCP :9050] Connected to Godot 4.x gameqa_bridge.gd', delay: 200 },
        { text: '> Spawning Bot: Chaos Fuzzer (rapid input permutation)', delay: 450 },
        { text: 'CRITICAL [OOB VOID]: Negative-space fallthrough at y=-1420 (x=894)', delay: 700, cls: 'log-warn' },
        { text: '> Exported: repro_oob_894.mp4 + HTML Audit Dashboard', delay: 500, cls: 'log-success' },
        { text: '> CI/CD Quality Gate: EXIT CODE 1 (OOB Blocker Detected)', delay: 400, cls: 'log-warn' }
      ],
      explore: [
        { text: '> [TCP :9050] Connected to Godot 4.x gameqa_bridge.gd', delay: 200 },
        { text: '> Spawning Bot: Progressive Exploration (500 steps)', delay: 450 },
        { text: 'TELEMETRY: Avg 60.0 FPS | 0 Softlocks | 0 OOB Fallthroughs', delay: 650, cls: 'log-success' },
        { text: '> Exported: reports/audit_dashboard.html (Coverage: 94.2%)', delay: 500, cls: 'log-success' },
        { text: '> CI/CD Quality Gate: EXIT CODE 0 (Build Cleared)', delay: 400, cls: 'log-success' }
      ]
    };

    const steps = scripts[persona] || scripts.boundary;
    let totalDelay = 0;
    steps.forEach((step, idx) => {
      totalDelay += step.delay;
      setTimeout(() => {
        const p = document.createElement('p');
        p.textContent = step.text;
        if (step.cls) p.className = step.cls;
        consoleLogs.appendChild(p);
        consoleLogs.scrollTop = consoleLogs.scrollHeight;
        if (idx === steps.length - 1) {
          runBtn.disabled = false;
          runBtn.textContent = 'Run QA Audit';
          playGTAMenuClickSound();
        }
      }, totalDelay);
    });
  });
}

function initGamepadDemo() {
  const checkboxes = document.querySelectorAll('.gamepad-op-cb');
  const framesEl = document.getElementById('gamepad-demo-frames');
  const timeEl = document.getElementById('gamepad-demo-time');
  const gainEl = document.getElementById('gamepad-demo-gain');
  const flagpoleCb = document.getElementById('gamepad-op-flagpole');
  if (!checkboxes.length || !framesEl || !timeEl || !gainEl) return;

  function recalc() {
    let frames = 4068; // Human baseline
    checkboxes.forEach(cb => {
      if (cb.checked) {
        frames -= parseInt(cb.getAttribute('data-frames') || '0', 10);
      }
    });
    const flagpoleSavedSec = flagpoleCb && flagpoleCb.checked ? 0 : 1.5;
    const totalSec = (frames / 60) + flagpoleSavedSec;
    const gain = Math.max(0, 67.8 - totalSec);

    framesEl.textContent = frames.toLocaleString();
    timeEl.textContent = `${totalSec.toFixed(2)}s`;
    gainEl.textContent = `+${gain.toFixed(2)}s`;
    playGTAMenuClickSound();
  }

  checkboxes.forEach(cb => cb.addEventListener('change', recalc));
}

// Cash register synthesizer via Web Audio API
function playCashChime(volume) {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    
    const ctx = new AudioContextClass();
    
    // Check state (some browsers lock ctx on load)
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    
    const now = ctx.currentTime;
    
    // Synth Node 1: Short metallic click
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(600, now);
    osc1.frequency.exponentialRampToValueAtTime(100, now + 0.08);
    
    gain1.gain.setValueAtTime(volume * 0.4, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    
    // Synth Node 2: High frequency ring (chime)
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(1500, now + 0.02);
    osc2.frequency.exponentialRampToValueAtTime(2200, now + 0.12);
    osc2.frequency.linearRampToValueAtTime(1900, now + 0.35);
    
    gain2.gain.setValueAtTime(0.001, now);
    gain2.gain.linearRampToValueAtTime(volume * 0.8, now + 0.04);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    
    // Play nodes
    osc1.start(now);
    osc1.stop(now + 0.1);
    
    osc2.start(now + 0.02);
    osc2.stop(now + 0.5);
  } catch (err) {
    console.error('Web Audio Synth failed:', err);
  }
}

/* ==========================================================================
   SCROLL INTERSECTION OBSERVER FALLBACK
   ========================================================================== */
function initScrollFallback() {
  // Check if standard CSS scroll timelines are supported
  const hasNativeScrollTimeline = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  
  if (!hasNativeScrollTimeline) {
    // CSS timeline is missing. Register IntersectionObserver fallback for smooth entry scale-up
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0) scale(1)';
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    const elementsToReveal = document.querySelectorAll('.scroll-reveal, .projects-grid .project-card, .leadership-card, .skill-category, .experience-card-item');
    
    elementsToReveal.forEach(el => {
      // Set initial styles
      el.style.opacity = '0';
      el.style.transform = 'translateY(25px) scale(0.97)';
      el.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
      observer.observe(el);
    });
    
    // Also reveal hero items
    document.querySelectorAll('.scroll-fade').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  }
}

/* ==========================================================================
   CONTACT FORM SUBMISSION & VALIDATION
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  if (!form) return;

  const fields = {
    name: { el: document.getElementById('contact-name'), error: document.getElementById('error-name') },
    email: { el: document.getElementById('contact-email'), error: document.getElementById('error-email') },
    message: { el: document.getElementById('contact-message'), error: document.getElementById('error-message') }
  };

  const validateField = (field) => {
    let isValid = true;
    if (field.el.required && field.el.value.trim() === '') {
      isValid = false;
    } else if (field.el.type === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(field.el.value.trim())) {
        isValid = false;
      }
    }

    if (!isValid) {
      field.error.style.display = 'block';
      field.el.setAttribute('aria-invalid', 'true');
    } else {
      field.error.style.display = 'none';
      field.el.setAttribute('aria-invalid', 'false');
    }

    return isValid;
  };

  // Blur validation
  Object.values(fields).forEach(field => {
    field.el.addEventListener('blur', () => {
      validateField(field);
    });
    field.el.addEventListener('input', () => {
      if (field.el.getAttribute('aria-invalid') === 'true') {
        validateField(field);
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isFormValid = true;
    Object.values(fields).forEach(field => {
      const isFieldValid = validateField(field);
      if (!isFieldValid) isFormValid = false;
    });

    if (!isFormValid) return;

    // Simulate submission loading spinner
    const btn = form.querySelector('.btn-submit');
    if (btn) {
      btn.classList.add('loading');
      btn.disabled = true;
    }

    setTimeout(() => {
      // Preload and launch direct email client with message body
      const name = encodeURIComponent(fields.name.el.value.trim());
      const email = encodeURIComponent(fields.email.el.value.trim());
      const userMsg = encodeURIComponent(fields.message.el.value.trim());

      const mailtoUrl = `mailto:suryanshxharma@gmail.com?subject=Portfolio%20Inquiry%20from%20${name}&body=Name%3A%20${name}%0AEmail%3A%20${email}%0A%0AMessage%3A%0A${userMsg}`;

      addReputationStar();
      addCash(250000);
      triggerGTAMissionPassed('CONTACT INITIATED!', '+$250,000 RESPECT');

      // Trigger user's mail client with prefilled data
      window.location.href = mailtoUrl;
      
      // Reset form
      form.reset();
      if (btn) {
        btn.classList.remove('loading');
        btn.disabled = false;
      }
    }, 800);
  });
}

/* ==========================================================================
   GTA VICE CITY THEME INTERACTIVE LOGIC & SYNTHESIZERS
   ========================================================================== */

let currentWantedStars = 1;
let currentStationIndex = 0;
const radioStations = [
  { name: 'FLASH FM', freq: 440 },
  { name: 'WAVE 103', freq: 520 },
  { name: 'V-ROCK', freq: 660 },
  { name: 'LO-FI CHILL', freq: 330 }
];

function initGTALoadingScreen() {
  const loadingScreen = document.getElementById('gta-loading-screen');
  const fill = document.getElementById('gta-loading-fill');
  const pctText = document.getElementById('gta-loading-pct');
  const enterBtn = document.getElementById('gta-enter-btn');
  const slides = document.querySelectorAll('.gta-slide');

  if (!loadingScreen || !fill || !pctText || !enterBtn) return;

  // Slide rotator
  let currentSlide = 0;
  const slideInterval = setInterval(() => {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
  }, 2500);

  // Loading bar simulation
  let pct = 0;
  const loadInterval = setInterval(() => {
    pct += Math.floor(Math.random() * 15) + 5;
    if (pct >= 100) {
      pct = 100;
      clearInterval(loadInterval);
      fill.style.width = '100%';
      pctText.textContent = '100%';
      pctText.style.color = '#ff007f';
      enterBtn.style.display = 'inline-block';
      playGTALoadedChime();
    } else {
      fill.style.width = `${pct}%`;
      pctText.textContent = `${pct}%`;
    }
  }, 120);

  const dismissLoading = () => {
    clearInterval(slideInterval);
    loadingScreen.classList.add('hidden');

    // Slide navbar into view smoothly
    const mainHeader = document.getElementById('main-header');
    if (mainHeader) {
      mainHeader.classList.add('header-visible');
    }

    playGTASynthArp(440, 880);

    const currentMode = document.documentElement.getAttribute('data-mode') || 'arcade';
    if (currentMode === 'arcade' && typeof window.openSanAndreasPauseMenu === 'function') {
      // In Arcade Mode: open the GTA San Andreas Pause / Options Menu right after loading
      setTimeout(() => {
        window.openSanAndreasPauseMenu('GAME MENU // SURYANSH SHARMA');
      }, 350);
    } else {
      // Show mode explanation modal on first entry
      setTimeout(() => {
        checkShowWelcomeModal();
      }, 600);
    }
  };

  enterBtn.addEventListener('click', dismissLoading);
  document.addEventListener('keydown', (e) => {
    if (!loadingScreen.classList.contains('hidden') && pct >= 100) {
      dismissLoading();
    }
  });
}

function initGTAWantedHUD() {
  updateWantedStarsUI();
}

function addReputationStar() {
  if (currentWantedStars < 6) {
    currentWantedStars++;
    updateWantedStarsUI();
    playGTASynthArp(500, 750);
    if (currentWantedStars === 6) {
      triggerGTAMissionPassed('MAX REPUTATION REACHED! ⭐⭐⭐⭐⭐⭐', '6-STAR MASTER ARCHITECT');
    }
  }
}

function updateWantedStarsUI() {
  const stars = document.querySelectorAll('.gta-star');
  stars.forEach((star, idx) => {
    if (idx < currentWantedStars) {
      star.classList.add('active');
    } else {
      star.classList.remove('active');
    }
  });
}

function initGTARadioStation() {
  const radioBtn = document.getElementById('gta-radio-toggle');
  const stationName = document.getElementById('gta-station-name');

  if (!radioBtn || !stationName) return;

  radioBtn.addEventListener('click', () => {
    currentStationIndex = (currentStationIndex + 1) % radioStations.length;
    const st = radioStations[currentStationIndex];
    stationName.textContent = st.name;
    radioBtn.classList.add('playing');
    playGTASynthArp(st.freq, st.freq * 1.5);

    setTimeout(() => {
      radioBtn.classList.remove('playing');
    }, 1500);
  });
}

function triggerGTAMissionPassed(title, reward) {
  const overlay = document.getElementById('gta-mission-passed');
  const nameEl = document.getElementById('gta-mission-name');

  if (!overlay || !nameEl) return;

  nameEl.textContent = title || 'PROJECT DISCOVERED';
  overlay.classList.add('show');
  playGTAMissionPassedChime();

  setTimeout(() => {
    overlay.classList.remove('show');
  }, 3500);
}

// Web Audio API Synthesizers for Vice City 80s Soundscapes
function playGTALoadedChime() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    if (ctx.state === 'suspended') ctx.resume();

    const freqs = [440, 554.37, 659.25, 880];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, ctx.currentTime + i * 0.1);
      gain.gain.setValueAtTime(0.2, ctx.currentTime + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.1 + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.1);
      osc.stop(ctx.currentTime + i * 0.1 + 0.5);
    });
  } catch (e) {
    console.error('Vice City audio synth error:', e);
  }
}

function playGTASynthArp(startFreq, endFreq) {
  try {
    const isPro = document.documentElement.getAttribute('data-mode') === 'pro';
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (isPro) {
      // Pro Mode: Warm harmonic glass tone
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(650, ctx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.22);
    } else {
      // Arcade Mode: 80s arcade square wave arpeggio
      osc.type = 'square';
      osc.frequency.setValueAtTime(startFreq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    }
  } catch (e) {
    console.error('Vice City synth arp error:', e);
  }
}

function playGTAMissionPassedChime() {
  try {
    const isPro = document.documentElement.getAttribute('data-mode') === 'pro';
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    if (ctx.state === 'suspended') ctx.resume();

    if (isPro) {
      // Pro Mode: Elegant two-tone major chime
      const proNotes = [440, 659.25];
      proNotes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.1);
        gain.gain.setValueAtTime(0.06, ctx.currentTime + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.1 + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.1);
        osc.stop(ctx.currentTime + idx * 0.1 + 0.5);
      });
      return;
    }

    // Classic Vice City fanfare arpeggio synth
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C - E - G - High C
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.12);
      gain.gain.setValueAtTime(0.3, ctx.currentTime + idx * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.12 + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.12);
      osc.stop(ctx.currentTime + idx * 0.12 + 0.7);
    });
  } catch (e) {
    console.error('Vice City Mission Passed chime error:', e);
  }
}

/* ==========================================================================
   GTA SCROLL BACKGROUND ARTWORK CROSS-FADER & PAUSE MENU NAV TRACKER
   ========================================================================== */
function initGTAScrollBackground() {
  const slides = document.querySelectorAll('.gta-scroll-slide');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id], #hero');
  if (!slides.length || !sections.length) return;

  const sectionToBgMap = {
    'hero': 'hero',
    'about': 'about',
    'experience': 'experience',
    'terminal': 'terminal',
    'projects': 'projects',
    'skills': 'skills',
    'leadership': 'leadership',
    'contact': 'contact'
  };

  let activeSectionId = '';

  const switchSectionBg = (sectionId) => {
    if (!sectionId || sectionId === activeSectionId) return;
    activeSectionId = sectionId;

    const targetBgKey = sectionToBgMap[sectionId] || 'hero';

    slides.forEach(slide => {
      if (slide.dataset.bgSection === targetBgKey) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    navLinks.forEach(link => {
      if (link.dataset.section === sectionId || link.getAttribute('href') === `#${sectionId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  };

  // Robust scroll position calculation
  const checkActiveSectionOnScroll = () => {
    const viewportCenter = window.innerHeight * 0.4;
    let closestSection = null;
    let minDistance = Infinity;

    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) {
        closestSection = section;
        minDistance = -1;
      } else if (minDistance !== -1) {
        const distance = Math.abs(rect.top - viewportCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestSection = section;
        }
      }
    });

    if (closestSection) {
      const id = closestSection.getAttribute('id');
      if (id) switchSectionBg(id);
    }
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        checkActiveSectionOnScroll();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // Initial check on load
  checkActiveSectionOnScroll();

  navLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
      playGTAMenuClickSound();
    });
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href')?.replace('#', '');
      if (targetId) {
        switchSectionBg(targetId);
      }
    });
  });
}

/* ==========================================================================
   GTA VICE CITY DYNAMIC NEON RETICLE CURSOR SYSTEM
   ========================================================================== */
function initGTACursor() {
  const cursor = document.getElementById('gta-custom-cursor');
  if (!cursor || window.matchMedia('(max-width: 768px)').matches) return;

  let mouseX = -1000;
  let mouseY = -1000;
  let cursorX = -1000;
  let cursorY = -1000;
  let isInitialized = false;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!isInitialized) {
      cursorX = mouseX;
      cursorY = mouseY;
      isInitialized = true;
      cursor.classList.add('active');
    }
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    cursor.classList.remove('active');
  });

  document.addEventListener('mouseenter', () => {
    if (isInitialized) cursor.classList.add('active');
  });

  const animateCursor = () => {
    if (isInitialized) {
      cursorX += (mouseX - cursorX) * 0.35;
      cursorY += (mouseY - cursorY) * 0.35;
      cursor.style.transform = `translate3d(${cursorX - 11}px, ${cursorY - 11}px, 0)`;
    }
    requestAnimationFrame(animateCursor);
  };
  animateCursor();

  const interactiveSelectors = 'a, button, input, textarea, select, .project-card, .stat-card, .highlight-card, .leadership-card, .skill-item, .terminal-btn-cmd, .gta-radio-btn, .btn-dialog-trigger';
  
  document.body.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSelectors)) {
      cursor.classList.add('hovering');
    }
  });

  document.body.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveSelectors)) {
      cursor.classList.remove('hovering');
    }
  });

  document.body.addEventListener('mousedown', () => {
    // Only fire gun sound and reticle burst in Arcade Mode
    if (document.documentElement.getAttribute('data-mode') !== 'pro') {
      cursor.classList.add('clicking');
      cursor.classList.add('firing');
      playGTAGunfireSound();
      setTimeout(() => {
        cursor.classList.remove('firing');
      }, 150);
    }
  });

  document.body.addEventListener('mouseup', () => {
    cursor.classList.remove('clicking');
  });
}

/* Synthesizes GTA Arcade Pistol Gunshot Audio using Web Audio API */
function playGTAGunfireSound() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    if (ctx.state === 'suspended') ctx.resume();

    const t = ctx.currentTime;

    // 1. Heavy Low Frequency Impact Punch (Sawtooth 190Hz -> 30Hz drop)
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(190, t);
    osc.frequency.exponentialRampToValueAtTime(30, t + 0.08);

    oscGain.gain.setValueAtTime(0.35, t);
    oscGain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.12);

    // 2. High Frequency Transient Crack + Echo Tail (Noise Buffer + Bandpass Filter)
    const bufferSize = Math.floor(ctx.sampleRate * 0.22);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1300, t);
    filter.frequency.exponentialRampToValueAtTime(220, t + 0.18);
    filter.Q.value = 1.4;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.38, t);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);

    whiteNoise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);

    whiteNoise.start(t);
    whiteNoise.stop(t + 0.2);

  } catch (e) {
    // silent fallback
  }
}

function playGTAMenuClickSound() {
  try {
    const isPro = document.documentElement.getAttribute('data-mode') === 'pro';
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (isPro) {
      // Pro Mode: Sophisticated, soft Apple/Linear style tactile tap
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.04);
    } else {
      // Arcade Mode: Crisp retro 8-bit blip
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
    }

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + (isPro ? 0.04 : 0.05));
  } catch (e) {
    // silent fallback
  }
}

/* ==========================================================================
   TASK 1: GTA HUD CLOCK & BOUNTY
   ========================================================================== */
let playerCash = 1337420;

function initGTAHUDClock() {
  const clockEl = document.getElementById('gta-hud-clock');
  const cashEl = document.getElementById('gta-hud-cash');
  if (!clockEl) return;

  function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    clockEl.textContent = `${hours}:${minutes} ${ampm}`;
  }
  updateClock();
  setInterval(updateClock, 1000);

  if (cashEl) {
    cashEl.textContent = `$${playerCash.toLocaleString()}`;
  }
}

function addCash(amount) {
  playerCash += amount;
  const cashEl = document.getElementById('gta-hud-cash');
  if (cashEl) {
    cashEl.textContent = `$${playerCash.toLocaleString()}`;
    cashEl.style.color = '#ffffff';
    setTimeout(() => { cashEl.style.color = '#2ecc71'; }, 300);
  }
}

/* ==========================================================================
   TASK 2: SAN ANDREAS FULLSCREEN PAUSE MENU SYSTEM (ESC & CLICK)
   ========================================================================== */
function initSanAndreasPauseMenu() {
  const pauseModal = document.getElementById('sa-pause-menu');
  const pauseBtn = document.getElementById('gta-pause-btn');
  const menuItems = document.querySelectorAll('.sa-menu-item');
  const photoImg = document.getElementById('sa-pause-photo-img');
  if (!pauseModal) return;

  const photos = [
    'pics/gta_slide_1.png',
    'pics/gta_slide_8.png',
    'pics/gta_slide_9.png',
    'pics/gta_slide_10.png',
    'pics/gta_slide_11.png',
    'pics/gta_slide_12.png',
    'pics/gta_slide_2.jpg',
    'pics/gta_slide_3.jpg',
    'pics/gta_slide_4.png',
    'pics/gta_slide_5.png',
    'pics/gta_slide_7.jpg'
  ];

  let selectedIdx = 0;
  let isPaused = false;

  function openPauseMenu(customTitle) {
    isPaused = true;
    const headerEl = document.getElementById('sa-pause-header');
    if (headerEl) {
      headerEl.textContent = customTitle || 'PAUSE // SURYANSH SHARMA';
    }
    pauseModal.style.display = 'block';
    pauseModal.setAttribute('aria-hidden', 'false');
    playGTASynthArp(300, 600);
  }

  function closePauseMenu() {
    isPaused = false;
    pauseModal.style.display = 'none';
    pauseModal.setAttribute('aria-hidden', 'true');
    const headerEl = document.getElementById('sa-pause-header');
    if (headerEl) {
      headerEl.textContent = 'PAUSE // SURYANSH SHARMA';
    }
    playGTAMenuClickSound();
  }

  window.openSanAndreasPauseMenu = openPauseMenu;
  window.closeSanAndreasPauseMenu = closePauseMenu;

  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      if (isPaused) closePauseMenu();
      else openPauseMenu();
    });
  }

  // Keyboard navigation & ESC handler
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const radioModal = document.getElementById('gta-radio-wheel-modal');
      if (radioModal && radioModal.style.display !== 'none') {
        radioModal.style.display = 'none';
        return;
      }
      if (isPaused) {
        closePauseMenu();
      } else {
        openPauseMenu();
      }
      return;
    }

    if (!isPaused) return;

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIdx = (selectedIdx - 1 + menuItems.length) % menuItems.length;
      updateActiveMenuItem();
      playGTAMenuClickSound();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIdx = (selectedIdx + 1) % menuItems.length;
      updateActiveMenuItem();
      playGTAMenuClickSound();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeMenuItem(menuItems[selectedIdx]);
    }
  });

  function updateActiveMenuItem() {
    menuItems.forEach((item, idx) => {
      if (idx === selectedIdx) {
        item.classList.add('active');
        if (photoImg && photos[idx % photos.length]) {
          photoImg.src = photos[idx % photos.length];
        }
      } else {
        item.classList.remove('active');
      }
    });
  }

  menuItems.forEach((item, idx) => {
    item.addEventListener('mouseenter', () => {
      selectedIdx = idx;
      updateActiveMenuItem();
      playGTAMenuClickSound();
    });

    item.addEventListener('click', () => {
      executeMenuItem(item);
    });
  });

  function executeMenuItem(item) {
    const action = item.getAttribute('data-action');
    const target = item.getAttribute('data-target');

    if (action === 'resume') {
      closePauseMenu();
    } else if (action === 'rapsheet') {
      closePauseMenu();
      openRapSheetModal();
    } else if (action === 'resume-pdf') {
      closePauseMenu();
      const a = document.createElement('a');
      a.href = 'Suryansh_Sharma_Resume.pdf';
      a.download = 'Suryansh_Sharma_Resume.pdf';
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } else if (action === 'radio') {
      closePauseMenu();
      const radioBtn = document.getElementById('gta-radio-toggle');
      if (radioBtn) radioBtn.click();
    } else if (action === 'toggle-mode') {
      closePauseMenu();
      toggleHybridMode();
    } else if (action === 'quit') {
      closePauseMenu();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (target) {
      closePauseMenu();
      const el = document.querySelector(target);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }
}

/* ==========================================================================
   TASK 3: RADIO STATION WHEEL DIAL POPUP
   ========================================================================== */
function initRadioWheelModal() {
  const radioBtn = document.getElementById('gta-radio-toggle');
  const wheelModal = document.getElementById('gta-radio-wheel-modal');
  const closeBtn = document.getElementById('radio-close-btn');
  const muteBtn = document.getElementById('radio-mute-btn');
  const stationCards = document.querySelectorAll('.station-card');
  const stationNameEl = document.getElementById('gta-station-name');
  if (!wheelModal) return;

  if (radioBtn) {
    radioBtn.addEventListener('click', (e) => {
      // Toggle popup on click
      wheelModal.style.display = 'flex';
      wheelModal.setAttribute('aria-hidden', 'false');
      playGTASynthArp(400, 700);
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      wheelModal.style.display = 'none';
      wheelModal.setAttribute('aria-hidden', 'true');
      playGTAMenuClickSound();
    });
  }

  const overlay = wheelModal.querySelector('.radio-wheel-overlay');
  if (overlay) {
    overlay.addEventListener('click', () => {
      wheelModal.style.display = 'none';
      wheelModal.setAttribute('aria-hidden', 'true');
    });
  }

  stationCards.forEach(card => {
    card.addEventListener('click', () => {
      stationCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      const idx = parseInt(card.getAttribute('data-station'), 10) || 0;
      currentStationIndex = idx;
      const st = radioStations[idx] || radioStations[0];
      if (stationNameEl) stationNameEl.textContent = st.name;
      
      playGTASynthArp(st.freq, st.freq * 1.5);
      setTimeout(() => {
        wheelModal.style.display = 'none';
        wheelModal.setAttribute('aria-hidden', 'true');
      }, 400);
    });
  });

  if (muteBtn) {
    let isMuted = false;
    muteBtn.addEventListener('click', () => {
      isMuted = !isMuted;
      muteBtn.textContent = isMuted ? 'Unmute Audio 🔊' : 'Mute Audio 🔇';
      if (stationNameEl) stationNameEl.textContent = isMuted ? 'OFF AIR' : radioStations[currentStationIndex].name;
    });
  }
}

/* ==========================================================================
   TASK 5: CHEAT CODES ENGINE (HESOYAM, AEZAKMI, BAGUVIX)
   ========================================================================== */
function initCheatCodes() {
  let keyBuffer = '';
  const cheatToast = document.getElementById('gta-cheat-toast');
  const cheatNameEl = document.getElementById('gta-cheat-name');

  const cheats = {
    'hesoyam': () => {
      addCash(250000);
      showCheatToast('HESOYAM - HEALTH, ARMOR & +$250,000 CASH');
      playGTAMissionPassedChime();
    },
    'aezakmi': () => {
      currentWantedStars = 6;
      updateWantedStarsUI();
      showCheatToast('AEZAKMI - 6-STAR MAXIMUM WANTED REPUTATION');
      playGTASynthArp(600, 1200);
    },
    'professionalskit': () => {
      showCheatToast('PROFESSIONALSKIT - ALL ARSENAL & ML TOOLS UNLOCKED');
      playGTALoadedChime();
    },
    'leavemealone': () => {
      currentWantedStars = 0;
      updateWantedStarsUI();
      showCheatToast('LEAVEMEALONE - 0 WANTED LEVEL CLEARED');
    }
  };

  document.addEventListener('keydown', (e) => {
    // Ignore input if user is typing in form or terminal
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    
    keyBuffer += e.key.toLowerCase();
    if (keyBuffer.length > 25) {
      keyBuffer = keyBuffer.slice(-25);
    }

    for (const [code, handler] of Object.entries(cheats)) {
      if (keyBuffer.endsWith(code)) {
        handler();
        keyBuffer = '';
        break;
      }
    }
  });

  function showCheatToast(text) {
    if (!cheatToast || !cheatNameEl) return;
    cheatNameEl.textContent = text;
    cheatToast.classList.add('show');
    setTimeout(() => {
      cheatToast.classList.remove('show');
    }, 3500);
  }
}

/* ==========================================================================
   TASK 6: HYBRID MODE TOGGLE (GTA ARCADE vs PRO RECRUITER)
   ========================================================================== */
function initHybridModeSwitch() {
  const modeBtn = document.getElementById('mode-toggle-btn');
  const modeIcon = document.getElementById('mode-icon');
  const modeLabel = document.getElementById('mode-label');

  // Check saved mode in localStorage
  const savedMode = localStorage.getItem('portfolio-mode') || 'arcade';
  setPortfolioMode(savedMode);

  if (modeBtn) {
    modeBtn.addEventListener('click', () => {
      toggleHybridMode();
    });
  }

  // Keyboard shortcut: Shift + P to toggle mode
  document.addEventListener('keydown', (e) => {
    if (e.shiftKey && e.key.toLowerCase() === 'p') {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
      toggleHybridMode();
    }
  });
}

function toggleHybridMode() {
  const currentMode = document.documentElement.getAttribute('data-mode') || 'arcade';
  const newMode = currentMode === 'arcade' ? 'pro' : 'arcade';
  setPortfolioMode(newMode);
}

function setPortfolioMode(mode) {
  const modeIcon = document.getElementById('mode-icon');
  const modeLabel = document.getElementById('mode-label');
  const mainHeader = document.getElementById('main-header');

  document.documentElement.setAttribute('data-mode', mode);
  localStorage.setItem('portfolio-mode', mode);

  if (mode === 'pro') {
    if (modeIcon) modeIcon.textContent = '💼';
    if (modeLabel) modeLabel.textContent = 'PRO MODE';
    if (mainHeader) mainHeader.classList.add('header-visible');
    const accentPicker = document.getElementById('pro-accent-picker');
    if (accentPicker) accentPicker.style.display = 'inline-flex';
    triggerProFormationSequence();
  } else {
    if (modeIcon) modeIcon.textContent = '🎮';
    if (modeLabel) modeLabel.textContent = 'ARCADE';
    if (mainHeader) mainHeader.classList.remove('header-visible');
    const accentPicker = document.getElementById('pro-accent-picker');
    if (accentPicker) accentPicker.style.display = 'none';
    stopProSoundscape();
  }
  updatePro3DRunningState();
  playGTAMenuClickSound();
}

function initProAccentSwitcher() {
  const dots = document.querySelectorAll('.accent-dot');
  if (!dots.length) return;

  const savedAccent = localStorage.getItem('pro-accent') || 'indigo';
  document.documentElement.setAttribute('data-pro-accent', savedAccent);

  dots.forEach(dot => {
    if (dot.getAttribute('data-accent') === savedAccent) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }

    dot.addEventListener('click', () => {
      const accent = dot.getAttribute('data-accent');
      document.documentElement.setAttribute('data-pro-accent', accent);
      localStorage.setItem('pro-accent', accent);

      dots.forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
      playGTAMenuClickSound();
    });
  });
}

function initCopyEmailButton() {
  const btn = document.getElementById('btn-copy-email');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    const email = 'suryanshxharma@gmail.com';
    const tooltip = btn.querySelector('.copy-tooltip');
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = email;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }

      btn.classList.add('copied');
      if (tooltip) tooltip.textContent = 'Copied! ✓';
      playGTALoadedChime();

      setTimeout(() => {
        btn.classList.remove('copied');
        if (tooltip) tooltip.textContent = 'Copy';
      }, 2200);
    } catch (err) {
      if (tooltip) tooltip.textContent = 'Press Ctrl+C';
    }
  });
}

/* ==========================================================================
   LIVE INTERACTIVE MINI-DEMOS INSIDE PROJECT CARDS
   ========================================================================== */
function initProjectCardMiniDemos() {
  // 1. Crop Disease Interactive Heatmap Reveal Slider
  const slider = document.getElementById('card-xai-slider');
  const heatmapLayer = document.getElementById('card-heatmap-layer');
  const divider = document.getElementById('card-xai-divider');

  if (slider && heatmapLayer && divider) {
    slider.addEventListener('input', (e) => {
      const val = e.target.value;
      heatmapLayer.style.clipPath = `polygon(${val}% 0%, 100% 0%, 100% 100%, ${val}% 100%)`;
      divider.style.left = `${val}%`;
    });
  }

  // 2. Stock Prediction Live Timeframe/Model Scrubber
  const modelButtons = document.querySelectorAll('.timeframe-btn');
  const actualPath = document.getElementById('stock-actual-path');
  const predPath = document.getElementById('stock-pred-path');
  const hoverDot = document.getElementById('stock-hover-dot');
  const modelLabel = document.getElementById('stock-model-label');

  const modelPaths = {
    lstm: {
      pred: 'M 0 52 L 20 46 L 40 48 L 60 39 L 80 40 L 100 22 L 120 28 L 140 16 L 160 10',
      stroke: '#2ecc71',
      label: 'MODEL: LSTM (98.2%)'
    },
    gru: {
      pred: 'M 0 52 L 20 45 L 40 49 L 60 41 L 80 43 L 100 25 L 120 29 L 140 19 L 160 13',
      stroke: '#00f0ff',
      label: 'MODEL: GRU (97.8%)'
    },
    baseline: {
      pred: 'M 0 52 L 20 50 L 40 47 L 60 45 L 80 44 L 100 38 L 120 35 L 140 30 L 160 26',
      stroke: '#ff007f',
      label: 'MODEL: ARIMA (BASELINE)'
    }
  };

  modelButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      modelButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const key = btn.getAttribute('data-model');
      if (modelPaths[key]) {
        if (predPath) {
          predPath.setAttribute('d', modelPaths[key].pred);
          predPath.setAttribute('stroke', modelPaths[key].stroke);
        }
        if (modelLabel) {
          modelLabel.textContent = modelPaths[key].label;
          modelLabel.style.color = modelPaths[key].stroke;
        }
        playGTAMenuClickSound();
      }
    });
  });

  // Scrubber mousemove inside Stock visual
  const stockBox = document.getElementById('stock-mini-interactive');
  if (stockBox && hoverDot) {
    stockBox.addEventListener('mousemove', (e) => {
      const rect = stockBox.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const targetX = pct * 160;
      hoverDot.setAttribute('cx', targetX);
      // Rough bezier interpolation for Y
      const targetY = 52 - pct * 40;
      hoverDot.setAttribute('cy', targetY);
    });
  }

  // 3. Lunar Lander RL Card Policy Toggle
  const lunarBtns = document.querySelectorAll('.lunar-policy-btn');
  const lunarMode = document.getElementById('lunar-card-mode');
  const lunarScore = document.getElementById('lunar-card-score');
  const lunarTraj = document.getElementById('lunar-card-traj');
  const lunarCraft = document.getElementById('lunar-card-craft');
  const lunarPresets = {
    shaping: { mode: 'POLICY: FIXED SHAPING', score: '+264.93 (50/50)', path: 'M 30 8 Q 65 25 90 54', tx: 'translate(90, 48)', color: '#2ecc71' },
    hack: { mode: 'POLICY: REWARD HACK', score: '-122.79 (0/50)', path: 'M 30 8 Q 60 32 135 28', tx: 'translate(135, 28)', color: '#ff007f' },
    dqn: { mode: 'POLICY: DQN BENCH', score: '+179.85 (21/50)', path: 'M 30 8 Q 85 38 112 52', tx: 'translate(112, 46)', color: '#00f0ff' }
  };
  lunarBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      lunarBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const p = lunarPresets[btn.getAttribute('data-policy')];
      if (p) {
        if (lunarMode) lunarMode.textContent = p.mode;
        if (lunarScore) { lunarScore.textContent = p.score; lunarScore.style.color = p.color; }
        if (lunarTraj) { lunarTraj.setAttribute('d', p.path); lunarTraj.setAttribute('stroke', p.color); }
        if (lunarCraft) lunarCraft.setAttribute('transform', p.tx);
        playGTAMenuClickSound();
      }
    });
  });

  // 4. GameQA AI Card Persona Switcher
  const qaBtns = document.querySelectorAll('.gameqa-persona-btn');
  const qaPersona = document.getElementById('gameqa-card-persona');
  const qaStatus = document.getElementById('gameqa-card-status');
  const qaTelemetry = document.getElementById('gameqa-card-telemetry');
  const qaPresets = {
    boundary: { label: 'BOT: BOUNDARY PROBER', status: 'SOFTLOCK @ (412, 88)', pass: false, log: '[TCP] vel=(0.00, 0.00) | fps=60 | exit_code=1' },
    chaos: { label: 'BOT: CHAOS FUZZER', status: 'OOB VOID @ (894, -1420)', pass: false, log: '[TCP] collision=FALSE | clip=repro_oob.mp4' },
    explore: { label: 'BOT: EXPLORER', status: 'BUILD CLEARED (94%)', pass: true, log: '[TCP] fps=60.0 | softlocks=0 | exit_code=0' }
  };
  qaBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      qaBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const q = qaPresets[btn.getAttribute('data-persona')];
      if (q) {
        if (qaPersona) qaPersona.textContent = q.label;
        if (qaStatus) {
          qaStatus.textContent = q.status;
          qaStatus.className = q.pass ? 'gameqa-status-pill pass' : 'gameqa-status-pill critical';
        }
        if (qaTelemetry) qaTelemetry.innerHTML = `<code>${q.log}</code>`;
        playGTAMenuClickSound();
      }
    });
  });

  // 5. Gamepad AI Card Stage Switcher
  const gpBtns = document.querySelectorAll('.gamepad-stage-btn');
  const gpStage = document.getElementById('gamepad-card-stage');
  const gpTime = document.getElementById('gamepad-card-time');
  const gpBar = document.getElementById('gamepad-card-bar');
  const gpPresets = {
    human: { stage: 'SMB 1-1 // HUMAN BASELINE', time: '67.80s (4,068f)', width: '28%' },
    pruned: { stage: 'SMB 1-1 // PRUNED HOPS', time: '19.08s (1,145f)', width: '84%' },
    record: { stage: 'SMB 1-1 // SUB-19S RECORD', time: '18.93s (1,136f)', width: '96%' }
  };
  gpBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      gpBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const g = gpPresets[btn.getAttribute('data-stage')];
      if (g) {
        if (gpStage) gpStage.textContent = g.stage;
        if (gpTime) gpTime.textContent = g.time;
        if (gpBar) gpBar.style.width = g.width;
        playGTAMenuClickSound();
      }
    });
  });
}

/* ==========================================================================
   TASK 1: PRO MODE INTERACTIVE 3D NEURAL PARTICLE WEBGL ENGINE
   ========================================================================== */
let pro3DState = {
  active: false,
  renderer: null,
  scene: null,
  camera: null,
  points: null,
  lines: null,
  coreMesh: null,
  mouse: { x: 0, y: 0, targetX: 0, targetY: 0 },
  reqId: null
};

function initPro3DWebGL() {
  const canvas = document.getElementById('pro-3d-canvas');
  if (!canvas) return;
  setupGlyphRoseScene(canvas);
}

function triggerProFormationSequence() {
  if (pro3DState) {
    pro3DState.formation = 0;
    pro3DState.forming = true;
    pro3DState.startTime = performance.now();
    pro3DState.lastPluckBucket = -1;
  }
  document.documentElement.classList.remove('pro-forming');
  void document.documentElement.offsetWidth;
  document.documentElement.classList.add('pro-forming');
  if (proAudioState.enabled) {
    startProSoundscape();
  }
}

/* ==========================================================================
   PRO MODE GENERATIVE WEB AUDIO SOUNDSCAPE
   ========================================================================== */
const proAudioState = {
  ctx: null,
  masterGain: null,
  droneOsc1: null,
  droneOsc2: null,
  enabled: true,
  playing: false
};

function ensureProAudioCtx() {
  if (!proAudioState.ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    proAudioState.ctx = new AudioCtx();
    proAudioState.masterGain = proAudioState.ctx.createGain();
    proAudioState.masterGain.gain.value = 0.0;
    proAudioState.masterGain.connect(proAudioState.ctx.destination);
  }
  if (proAudioState.ctx.state === 'suspended') {
    proAudioState.ctx.resume().catch(() => {});
  }
  return proAudioState.ctx;
}

function startProSoundscape() {
  if (!proAudioState.enabled) return;
  const ctx = ensureProAudioCtx();
  if (!ctx || proAudioState.playing) return;

  try {
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    filter.connect(proAudioState.masterGain);

    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.value = 146.83; // D3

    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.value = 220.0; // A3

    const g1 = ctx.createGain();
    g1.gain.value = 0.16;
    const g2 = ctx.createGain();
    g2.gain.value = 0.06;

    osc1.connect(g1);
    osc2.connect(g2);
    g1.connect(filter);
    g2.connect(filter);

    osc1.start();
    osc2.start();

    proAudioState.droneOsc1 = osc1;
    proAudioState.droneOsc2 = osc2;
    proAudioState.playing = true;

    proAudioState.masterGain.gain.cancelScheduledValues(ctx.currentTime);
    proAudioState.masterGain.gain.setTargetAtTime(0.32, ctx.currentTime, 0.8);
  } catch (e) {
    // Ignore autoplay restrictions until user gesture
  }
}

function stopProSoundscape() {
  if (!proAudioState.ctx || !proAudioState.playing) return;
  const ctx = proAudioState.ctx;
  try {
    proAudioState.masterGain.gain.cancelScheduledValues(ctx.currentTime);
    proAudioState.masterGain.gain.setTargetAtTime(0.0, ctx.currentTime, 0.25);
    const osc1 = proAudioState.droneOsc1;
    const osc2 = proAudioState.droneOsc2;
    setTimeout(() => {
      try { if (osc1) osc1.stop(); } catch (_) {}
      try { if (osc2) osc2.stop(); } catch (_) {}
    }, 450);
  } catch (_) {}
  proAudioState.droneOsc1 = null;
  proAudioState.droneOsc2 = null;
  proAudioState.playing = false;
}

function playProPluck(freq = 587.33, vol = 0.055) {
  if (!proAudioState.enabled) return;
  if (document.documentElement.getAttribute('data-mode') !== 'pro') return;
  const ctx = ensureProAudioCtx();
  if (!ctx || ctx.state !== 'running') return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.48);
  } catch (_) {}
}

function setupGlyphRoseScene(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const GLYPHS = '0123456789abcdef#*@+.:=%~';
  const GOLDEN = Math.PI * (3 - Math.sqrt(5));
  const points = [];
  const driftParticles = [];

  // 1. Stem (grow_stem) - bottom y=1.15 up to calyx y=-0.22
  const stemSteps = 52;
  const stemRing = 7;
  for (let i = 0; i < stemSteps; i++) {
    const tNorm = i / (stemSteps - 1);
    const y = 1.15 - tNorm * 1.37;
    const bendX = 0.14 * Math.sin(1.4 * y + 0.5);
    const bendZ = 0.08 * Math.cos(1.1 * y);
    const radius = 0.036 + 0.018 * Math.sin(tNorm * Math.PI);
    for (let j = 0; j < stemRing; j++) {
      const az = (j / stemRing) * Math.PI * 2 + i * 0.25;
      points.push({
        type: 'stem',
        threshold: tNorm * 0.28,
        x: bendX + radius * Math.cos(az),
        y,
        z: bendZ + radius * Math.sin(az),
        glyph: GLYPHS[(i * 7 + j) % GLYPHS.length],
        color: j % 2 === 0 ? '#10b981' : '#34d399',
        size: 10.5,
        phase: i * 0.2 + j
      });
    }
  }

  // 2. Serrated Leaves (grow_leaves)
  const leafConfigs = [
    { baseY: 0.42, dir: -1, tilt: -0.55, yaw: 0.35, len: 0.62, threshStart: 0.26 },
    { baseY: 0.68, dir: 1, tilt: -0.45, yaw: -0.4, len: 0.56, threshStart: 0.34 }
  ];
  leafConfigs.forEach((cfg) => {
    const rows = 20;
    const cols = 10;
    for (let r = 0; r < rows; r++) {
      const u = r / (rows - 1);
      const width = 0.22 * Math.sin(Math.pow(u, 0.72) * Math.PI) * (0.85 + 0.15 * Math.sin(u * 26));
      for (let c = 0; c < cols; c++) {
        const v = (c / (cols - 1)) * 2 - 1;
        const lx = cfg.dir * u * cfg.len;
        const ly = cfg.baseY + u * cfg.tilt * 0.45 + 0.08 * Math.sin(u * Math.PI) + Math.abs(v) * 0.03;
        const lz = v * width + cfg.yaw * u * 0.25;
        points.push({
          type: 'leaf',
          threshold: cfg.threshStart + u * 0.2,
          x: lx + 0.08 * Math.sin(1.4 * cfg.baseY),
          y: ly,
          z: lz,
          glyph: GLYPHS[(r * 5 + c * 3) % GLYPHS.length],
          color: Math.abs(v) > 0.72 ? '#6ee7b7' : (r % 2 === 0 ? '#10b981' : '#059669'),
          size: 10,
          phase: r * 0.3 + c
        });
      }
    }
  });

  // 3. Sepals (grow_sepals) under the bloom calyx
  for (let sIdx = 0; sIdx < 5; sIdx++) {
    const sAngle = (sIdx / 5) * Math.PI * 2 + 0.3;
    for (let r = 0; r < 8; r++) {
      const u = r / 7;
      for (let c = 0; c < 4; c++) {
        const v = (c / 3) * 2 - 1;
        const spread = v * 0.22 * (1 - u * 0.85);
        const rad = 0.08 + u * 0.22;
        const sy = -0.21 + 0.08 * Math.pow(u, 1.4) + 0.02 * Math.sin(u * Math.PI);
        points.push({
          type: 'leaf',
          threshold: 0.42 + u * 0.08,
          x: rad * Math.cos(sAngle + spread),
          y: sy,
          z: rad * Math.sin(sAngle + spread),
          glyph: GLYPHS[(sIdx * 5 + r + c) % GLYPHS.length],
          color: u > 0.6 ? '#6ee7b7' : '#10b981',
          size: 9.5,
          phase: sIdx + u
        });
      }
    }
  }

  // 4. Sculpted Cupped Golden-Angle Spiral Petals (grow_petals)
  // Dense ASCII shading ramp from dark inner shadow to bright specular rim
  const SHADE_RAMP = '.:-=+*#%@';
  const PETALS = 48;
  for (let p = 0; p < PETALS; p++) {
    const k = p / (PETALS - 1); // 0 = tight inner bud, 1 = outer open petal
    const theta0 = p * GOLDEN;
    const baseR = 0.05 + Math.pow(k, 0.78) * 0.46;
    const petalHeight = 0.36 - k * 0.08;
    const flare = 0.18 + Math.pow(k, 1.15) * 0.54;
    const rows = 11;
    const cols = 8;

    for (let r = 0; r < rows; r++) {
      const u = r / (rows - 1); // 0 = base, 1 = curled lip
      for (let c = 0; c < cols; c++) {
        const v = (c / (cols - 1)) * 2 - 1; // -1..1 across petal width
        // Heart/cupped petal width profile
        const halfArc = (0.36 + k * 0.42) * Math.sin(Math.pow(u, 0.65) * Math.PI * 0.88 + 0.18);
        const angle = theta0 + v * halfArc;

        // Cupped curvature + outward curl at tip (u > 0.75) + gentle edge ruffle
        const cup = Math.sin(u * Math.PI * 0.65) * (0.14 + k * 0.12);
        const lipCurl = u > 0.72 ? Math.pow((u - 0.72) / 0.28, 2) * (0.12 + k * 0.16) : 0;
        const ruffle = 0.022 * Math.sin(v * Math.PI * 2.5 + k * 5) * u;
        const rad = baseR * (0.45 + 0.55 * u) + cup + lipCurl + (1 - Math.abs(v)) * 0.03 * u;

        const px = rad * Math.cos(angle);
        const pz = rad * Math.sin(angle);
        const py = -0.20 - petalHeight * Math.pow(u, 0.85) + (1 - v * v) * 0.04 * (1 - u) + lipCurl * 0.55 + ruffle;

        // Lighting & shading based on height (u), outer layer (k), and rim
        const light = Math.min(1, Math.max(0, 0.15 + u * 0.62 + k * 0.22 - (1 - u) * 0.2));
        const shadeIdx = Math.min(SHADE_RAMP.length - 1, Math.floor(light * SHADE_RAMP.length));

        let color = '#e11d48';
        if (u > 0.82 && k > 0.35) color = '#fecdd3'; // Bright specular rim
        else if (u > 0.62) color = '#fda4af';
        else if (u > 0.35) color = '#fb7185';
        else if (k < 0.35 || u < 0.22) color = '#881337'; // Deep velvet core

        points.push({
          type: 'petal',
          threshold: 0.45 + k * 0.38 + u * 0.06,
          x: px,
          y: py,
          z: pz,
          glyph: SHADE_RAMP[shadeIdx],
          color,
          size: 8.6 + light * 2.4,
          phase: p * 0.4 + u * 2
        });
      }
    }
  }

  // 4. Ambient Drift Particles (engine/particles.py > drift)
  for (let i = 0; i < 65; i++) {
    driftParticles.push({
      x: (Math.random() - 0.5) * 1.4,
      y: -0.9 + Math.random() * 2.0,
      z: (Math.random() - 0.5) * 1.0,
      vy: 0.002 + Math.random() * 0.004,
      vx: (Math.random() - 0.5) * 0.003,
      glyph: GLYPHS[i % GLYPHS.length],
      color: i % 4 === 0 ? '#34d399' : '#fb7185',
      alpha: 0.2 + Math.random() * 0.5,
      size: 9 + Math.random() * 4
    });
  }

  // 5. Subtle Background Glyph Matrix Columns
  const bgColumns = [];
  for (let i = 0; i < 26; i++) {
    bgColumns.push({
      xPct: (i + 0.5) / 26,
      yPct: Math.random(),
      speed: 0.04 + Math.random() * 0.06,
      glyph: GLYPHS[(i * 3) % GLYPHS.length],
      color: i % 3 === 0 ? '#fb7185' : '#10b981'
    });
  }

  pro3DState = {
    active: false,
    ctx,
    canvas,
    points,
    driftParticles,
    bgColumns,
    formation: 0,
    forming: true,
    startTime: performance.now(),
    lastPluckBucket: -1,
    mouse: { x: 0, y: 0, targetX: 0, targetY: 0 },
    scrollPct: 0,
    smoothScroll: 0,
    reqId: null,
    dpr: Math.min(window.devicePixelRatio || 1, 2)
  };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    pro3DState.dpr = dpr;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
  }
  resize();
  window.addEventListener('resize', resize);

  window.addEventListener('mousemove', (e) => {
    const halfX = window.innerWidth / 2;
    const halfY = window.innerHeight / 2;
    pro3DState.mouse.targetX = (e.clientX - halfX) / halfX;
    pro3DState.mouse.targetY = (e.clientY - halfY) / halfY;
  });

  window.addEventListener('scroll', () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    pro3DState.scrollPct = Math.min(1, Math.max(0, window.scrollY / maxScroll));
  }, { passive: true });

  const replayBtn = document.getElementById('pro-glyph-replay');
  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      triggerProFormationSequence();
      playProPluck(587.33, 0.07);
    });
  }

  const soundBtn = document.getElementById('pro-glyph-sound');
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      proAudioState.enabled = !proAudioState.enabled;
      if (proAudioState.enabled) {
        soundBtn.textContent = '🔊 Sound';
        soundBtn.classList.remove('muted');
        startProSoundscape();
        playProPluck(659.25, 0.06);
      } else {
        soundBtn.textContent = '🔇 Muted';
        soundBtn.classList.add('muted');
        stopProSoundscape();
      }
    });
  }

  // Subtle hover micro-sound on Pro Mode cards
  document.querySelectorAll('.project-card, .service-card').forEach((card) => {
    card.addEventListener('mouseenter', () => {
      if (document.documentElement.getAttribute('data-mode') === 'pro') {
        playProPluck(440 + Math.random() * 180, 0.025);
      }
    });
  });

  updatePro3DRunningState();
}

function updatePro3DRunningState() {
  const currentMode = document.documentElement.getAttribute('data-mode') || 'arcade';
  if (currentMode === 'pro' && !pro3DState.active) {
    pro3DState.active = true;
    if (pro3DState.formation < 0.05) {
      pro3DState.startTime = performance.now();
      pro3DState.forming = true;
    }
    animatePro3D();
  } else if (currentMode !== 'pro' && pro3DState.active) {
    pro3DState.active = false;
    if (pro3DState.reqId) {
      cancelAnimationFrame(pro3DState.reqId);
      pro3DState.reqId = null;
    }
  }
}

function animatePro3D() {
  if (!pro3DState.active || !pro3DState.ctx) return;

  const { ctx, canvas, points, driftParticles, mouse, dpr } = pro3DState;
  const w = canvas.width / dpr;
  const h = canvas.height / dpr;
  const now = performance.now();

  // Advance formation sequence (0 -> 1 over ~4.2 seconds)
  if (pro3DState.forming) {
    const elapsed = (now - pro3DState.startTime) / 4200;
    pro3DState.formation = Math.min(1, elapsed);
    const bucket = Math.floor(pro3DState.formation * 8);
    if (bucket !== pro3DState.lastPluckBucket && bucket > 0) {
      pro3DState.lastPluckBucket = bucket;
      const scaleNotes = [293.66, 349.23, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0];
      playProPluck(scaleNotes[bucket % scaleNotes.length], 0.045);
    }
    if (pro3DState.formation >= 1) {
      pro3DState.forming = false;
    }
  }

  const f = pro3DState.formation;
  const hudFn = document.getElementById('pro-glyph-fn');
  const hudStage = document.getElementById('pro-glyph-stage');
  const hudCounter = document.getElementById('pro-glyph-counter');
  if (hudFn && hudStage && hudCounter) {
    const frameNum = Math.round(f * 456);
    hudCounter.textContent = `${frameNum} / 456`;
    if (f < 0.28) {
      hudFn.textContent = 'episodes/rose.py > grow_stem()';
      hudStage.textContent = 'growing stem';
    } else if (f < 0.48) {
      hudFn.textContent = 'episodes/rose.py > grow_leaves()';
      hudStage.textContent = 'growing leaves';
    } else if (f < 0.88) {
      hudFn.textContent = 'episodes/rose.py > grow_petals()';
      hudStage.textContent = 'forming petals';
    } else if (pro3DState.smoothScroll > 0.52 && pro3DState.smoothScroll < 0.88) {
      hudFn.textContent = 'engine/particles.py > drift()';
      hudStage.textContent = 'releasing glyphs';
    } else {
      hudFn.textContent = 'engine/renderer.py > render_frame()';
      hudStage.textContent = 'blooming • 59k glyphs';
    }
  }

  // Smooth mouse & scroll interpolation
  mouse.x += (mouse.targetX - mouse.x) * 0.06;
  mouse.y += (mouse.targetY - mouse.y) * 0.06;
  pro3DState.smoothScroll += (pro3DState.scrollPct - pro3DState.smoothScroll) * 0.07;

  const s = pro3DState.smoothScroll;
  const t = now * 0.001;

  // Clear canvas
  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const isLight = document.documentElement.getAttribute('data-theme') === 'light';

  // Position & scale react to viewport + scroll
  const isDesktop = w >= 960;
  const heroX = isDesktop ? w * 0.74 : w * 0.5;
  const scrollX = isDesktop ? w * (0.74 - Math.sin(s * Math.PI) * 0.24) : w * 0.5;
  const centerX = heroX + (scrollX - heroX) * Math.min(1, s * 3);
  const centerY = h * (0.52 - Math.sin(s * Math.PI) * 0.04);
  const scale = Math.min(w, h) * (isDesktop ? 0.34 : 0.29) * (1 - s * 0.12);

  // 3D rotation from time + scroll + mouse
  const yaw = t * 0.28 + s * Math.PI * 2.2 + mouse.x * 0.45;
  const pitch = 0.22 + Math.sin(t * 0.5) * 0.05 + mouse.y * 0.25 + s * 0.25;
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);

  // Scroll-driven particle drift factor (peaks around Skills/Services)
  const driftFactor = s > 0.45 && s < 0.92
    ? Math.sin(((s - 0.45) / 0.47) * Math.PI) * 0.75
    : 0;

  // Global backdrop fade when scrolling over dense text sections
  const baseOpacity = isLight ? 0.42 : (s < 0.12 ? 0.94 : Math.max(0.36, 0.88 - s * 0.46));

  // Subtle background glyph columns
  if (!isLight && pro3DState.bgColumns) {
    ctx.font = '500 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    for (let i = 0; i < pro3DState.bgColumns.length; i++) {
      const col = pro3DState.bgColumns[i];
      const y = ((col.yPct + t * col.speed) % 1) * h;
      ctx.globalAlpha = 0.055;
      ctx.fillStyle = col.color;
      ctx.fillText(col.glyph, col.xPct * w, y);
    }
  }

  // Luminous radial aura behind the rose
  if (!isLight && f > 0.15) {
    const aura = ctx.createRadialGradient(centerX, centerY - scale * 0.25, 10, centerX, centerY - scale * 0.25, scale * 1.15);
    aura.addColorStop(0, `rgba(244, 63, 94, ${(0.16 * baseOpacity * f).toFixed(3)})`);
    aura.addColorStop(0.55, `rgba(16, 185, 129, ${(0.07 * baseOpacity * f).toFixed(3)})`);
    aura.addColorStop(1, 'rgba(3, 5, 10, 0)');
    ctx.globalAlpha = 1;
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, w, h);
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Project and sort points back-to-front occasionally or draw with depth alpha
  const projected = [];
  for (let i = 0; i < points.length; i++) {
    const pt = points[i];
    if (f < pt.threshold) continue;

    const reveal = Math.min(1, (f - pt.threshold) / 0.08);

    // Gentle living sway + scroll drift on outer petals
    let x = pt.x + 0.015 * Math.sin(t * 1.4 + pt.y * 2.0);
    let y = pt.y;
    let z = pt.z;

    if (driftFactor > 0 && pt.type === 'petal') {
      const disp = driftFactor * (0.25 + 0.75 * ((i % 7) / 6));
      x += Math.sin(t * 1.5 + pt.phase) * disp * 0.55;
      y -= disp * (0.35 + 0.4 * Math.cos(pt.phase));
      z += Math.cos(t * 1.3 + pt.phase) * disp * 0.45;
    }

    // Rotate Y then X
    const rx = x * cosY - z * sinY;
    const rz0 = x * sinY + z * cosY;
    const ry = y * cosP - rz0 * sinP;
    const rz = y * sinP + rz0 * cosP;

    const persp = 2.6 / (2.6 + rz);
    const sx = centerX + rx * scale * persp;
    const sy = centerY + ry * scale * persp;
    const depthAlpha = Math.max(0.18, Math.min(1, (persp - 0.55) * 1.5));

    projected.push({
      sx,
      sy,
      rz,
      size: pt.size * persp * (0.85 + 0.15 * reveal),
      alpha: baseOpacity * reveal * depthAlpha,
      color: pt.color,
      glyph: pt.glyph
    });
  }

  // Sort back to front
  projected.sort((a, b) => b.rz - a.rz);

  for (let i = 0; i < projected.length; i++) {
    const p = projected[i];
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.font = `600 ${p.size.toFixed(1)}px "JetBrains Mono", monospace`;
    ctx.fillText(p.glyph, p.sx, p.sy);
  }

  // Ambient drifting glyphs
  if (f > 0.35) {
    for (let i = 0; i < driftParticles.length; i++) {
      const dp = driftParticles[i];
      dp.y -= dp.vy * (1 + driftFactor * 2.5);
      dp.x += dp.vx + Math.sin(t + i) * 0.0012;
      if (dp.y < -1.2) {
        dp.y = 0.9;
        dp.x = (Math.random() - 0.5) * 1.3;
      }
      const rx = dp.x * cosY - dp.z * sinY;
      const rz0 = dp.x * sinY + dp.z * cosY;
      const persp = 2.6 / (2.6 + rz0);
      const sx = centerX + rx * scale * persp;
      const sy = centerY + dp.y * scale * persp;

      ctx.globalAlpha = dp.alpha * baseOpacity * Math.min(1, (f - 0.35) * 2);
      ctx.fillStyle = dp.color;
      ctx.font = `500 ${(dp.size * persp).toFixed(1)}px "JetBrains Mono", monospace`;
      ctx.fillText(dp.glyph, sx, sy);
    }
  }

  ctx.restore();
  pro3DState.reqId = requestAnimationFrame(animatePro3D);
}

/* ==========================================================================
   TASK 2: 3D GYROSCOPIC CARD TILT & SPECULAR Z-AXIS GLARE
   ========================================================================== */
function initPro3DCardTilt() {
  const cards = document.querySelectorAll('.project-card, .stat-card, .highlight-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      // Only active in Pro Mode
      if (document.documentElement.getAttribute('data-mode') !== 'pro') {
        card.style.transform = '';
        return;
      }

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Calculate percentage for specular glow
      const pctX = (x / rect.width) * 100;
      const pctY = (y / rect.height) * 100;
      card.style.setProperty('--mouse-x', `${pctX}%`);
      card.style.setProperty('--mouse-y', `${pctY}%`);

      // 3D rotation math
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -9; // Max 9 deg
      const rotateY = ((x - centerX) / centerX) * 9;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      if (document.documentElement.getAttribute('data-mode') === 'pro') {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      } else {
        card.style.transform = '';
      }
    });
  });
}

/* ==========================================================================
   TASK 3: WELCOME MODE GUIDE MODAL (CHOOSE YOUR EXPERIENCE)
   ========================================================================== */
function checkShowWelcomeModal() {
  const modal = document.getElementById('mode-welcome-modal');
  const arcadeCard = document.getElementById('btn-choose-arcade');
  const proCard = document.getElementById('btn-choose-pro');
  const enterBtn = document.getElementById('btn-dismiss-welcome');
  if (!modal) return;

  const hasSeenModal = localStorage.getItem('portfolio-welcome-seen');
  if (hasSeenModal) {
    triggerGTAMissionPassed('WELCOME TO VICE CITY', 'WELCOME TO SURYANSH SHARMA PORTFOLIO');
    return;
  }

  let selectedChoice = localStorage.getItem('portfolio-mode') || 'arcade';
  modal.style.display = 'flex';
  modal.setAttribute('aria-hidden', 'false');

  function updateChoiceUI() {
    if (arcadeCard && proCard) {
      if (selectedChoice === 'arcade') {
        arcadeCard.classList.add('active');
        proCard.classList.remove('active');
      } else {
        proCard.classList.add('active');
        arcadeCard.classList.remove('active');
      }
    }
  }
  updateChoiceUI();

  if (arcadeCard) {
    arcadeCard.addEventListener('click', () => {
      selectedChoice = 'arcade';
      updateChoiceUI();
      setPortfolioMode('arcade');
    });
  }

  if (proCard) {
    proCard.addEventListener('click', () => {
      selectedChoice = 'pro';
      updateChoiceUI();
      setPortfolioMode('pro');
    });
  }

  if (enterBtn) {
    enterBtn.addEventListener('click', () => {
      modal.style.display = 'none';
      modal.setAttribute('aria-hidden', 'true');
      localStorage.setItem('portfolio-welcome-seen', 'true');
      playGTAMissionPassedChime();
      triggerGTAMissionPassed('INTERFACE READY', `MODE: ${selectedChoice.toUpperCase()}`);
    });
  }
}

/* ==========================================================================
   GTA RAP SHEET & POLICE DOSSIER MODAL SYSTEM
   ========================================================================== */
function openRapSheetModal() {
  const modal = document.getElementById('gta-rapsheet-modal');
  if (!modal) return;
  modal.style.display = 'flex';
  modal.setAttribute('aria-hidden', 'false');
  playGTASynthArp(250, 500);
}

function closeRapSheetModal() {
  const modal = document.getElementById('gta-rapsheet-modal');
  if (!modal) return;
  modal.style.display = 'none';
  modal.setAttribute('aria-hidden', 'true');
  playGTAMenuClickSound();
}

window.openRapSheetModal = openRapSheetModal;
window.closeRapSheetModal = closeRapSheetModal;

function initRapSheetModal() {
  const modal = document.getElementById('gta-rapsheet-modal');
  const closeBtn = document.getElementById('rapsheet-close-btn');
  const printBtn = document.getElementById('btn-print-rapsheet');
  if (!modal) return;

  if (closeBtn) {
    closeBtn.addEventListener('click', closeRapSheetModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeRapSheetModal();
    }
  });

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      document.body.classList.add('printing-rapsheet');
      window.print();
      setTimeout(() => {
        document.body.classList.remove('printing-rapsheet');
      }, 1000);
    });
  }

  window.addEventListener('afterprint', () => {
    document.body.classList.remove('printing-rapsheet');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display !== 'none') {
      closeRapSheetModal();
    }
  });
}



