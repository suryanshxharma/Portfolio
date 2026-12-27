/**
 * Centralized Portfolio V2 Data Store (Single Source of Truth)
 * Shared across Professional Mode, Research View, Case Studies, Terminal, and Arcade Mode.
 * Every metric and architectural detail is grounded in repository code and documentation.
 */
(function (global) {
  const PORTFOLIO_DATA = {
    owner: {
      name: 'Suryansh Sharma',
      handle: 'suryanshxharma',
      role: 'AI/ML Engineer | Applied AI Researcher',
      tagline:
        'I build intelligent systems across computer vision, reinforcement learning, autonomous agents and full-stack AI applications, with an emphasis on explainability, rigorous evaluation and real-world impact.',
      email: 'suryanshxharma@gmail.com',
      location: 'Solan, Himachal Pradesh, India',
      education: 'B.Tech in Computer Science & Engineering, Jaypee University of Information Technology (JUIT)',
      resumeUrl: '/Suryansh_Sharma_Resume.pdf',
      socials: {
        github: 'https://github.com/suryanshxharma',
        linkedin: 'https://linkedin.com/in/suryanshxharma',
        twitter: 'https://twitter.com/suryanshxharma'
      }
    },

    projects: [
      {
        slug: 'crop-disease-detection',
        missionId: 'MISSION #01',
        dossierId: 'MIS-001',
        cardId: 'proj-card-crop',
        dialogId: 'dialog-crop',
        title: 'Explainable Crop Disease Detection System',
        shortTitle: 'Explainable Crop Disease Detection',
        featured: true,
        status: 'Research Project',
        categories: ['Computer Vision', 'Deep Learning', 'Research'],
        technologies: ['PyTorch', 'ResNet-50', 'Vision Transformer', 'Grad-CAM', 'LIME', 'MC Dropout'],
        problemStatement:
          'Deep CNNs achieve high accuracy on leaf pathology datasets but act as opaque black boxes and fail silently on out-of-distribution field images.',
        outcome: '97.91% reported validation accuracy, 0.99 ROC-AUC across 38 classes with Grad-CAM/LIME & MC Dropout.',
        executionType: 'Client-side interactive simulation (UI demonstrates Grad-CAM reveal & MC Dropout calibration)',
        githubUrl: 'https://github.com/suryanshxharma/crop-disease-detection',
        caseStudy: {
          overview: {
            motivation:
              'Agricultural diagnostics require both local lesion sensitivity and global leaf-context reasoning, alongside calibrated uncertainty so farmers and agronomists know when to distrust a prediction.',
            targetUsers: 'Agronomy researchers, agricultural extension services, and edge diagnostic applications.',
            objectives: [
              'Fuse convolutional local texture extraction with Transformer global self-attention.',
              'Provide post-hoc spatial explanations via Grad-CAM and LIME.',
              'Quantify predictive uncertainty using Monte Carlo Dropout.'
            ],
            contribution: 'Designed and implemented the hybrid ResNetViTHybrid architecture in PyTorch, uncertainty tier, and XAI evaluation pipeline.'
          },
          architecture: {
            summary:
              'ResNet-50 truncated at layer3 outputs [B, 1024, 14, 14] feature maps, projected via 1x1 Conv2d to 196 spatial tokens of dim 256, fused with learnable positional embeddings, processed by a 2-layer 8-head TransformerEncoder, and classified through an MCDropout(p=0.3) head.',
            components: [
              'Backbone: Pretrained ResNet-50 (conv1 through layer3, 14x14 spatial grid)',
              'Projection & Tokens: 1x1 Conv2d (1024 -> 256) + 196 learnable positional embeddings',
              'Global Context: 2-layer TransformerEncoder (d_model=256, nhead=8, GELU, dim_feedforward=1024)',
              'Uncertainty Head: Custom MCDropout(p=0.3, force_eval_active=True) + Linear(256 -> 38)'
            ],
            diagram: 'Input [3x224x224] -> ResNet-50 (layer3) [1024x14x14] -> Conv1x1 [196x256] + PosEmb -> 2x TransformerEncoder (8 heads) -> MeanPool -> MCDropout (T passes) -> 38-Class Logits + Variance'
          },
          implementation: {
            approach: 'Implemented in PyTorch (model.py) using torchvision ResNet-50 weights and batch-first nn.TransformerEncoderLayer.',
            challenges: 'Standard nn.Dropout disables during model.eval(). Solved via custom MCDropout subclass that preserves stochastic sampling during inference passes.'
          },
          evaluation: {
            methodology: '38-class leaf classification benchmark with multi-pass Monte Carlo Dropout calibration.',
            metrics: [
              { label: 'Reported Validation Accuracy', value: '97.91% (self-reported validation split; independent field test pending)' },
              { label: 'ROC-AUC', value: '0.99 (multi-class)' },
              { label: 'Classes', value: '38 crop pathology classes' }
            ]
          },
          limitations: [
            'Training/validation accuracy on curated leaf datasets does not automatically generalize to unconstrained field lighting without domain-shift testing.',
            'Independent external test-set confusion matrices and per-class F1 tables are pending archival.'
          ],
          reproducibility: 'Source code available at github.com/suryanshxharma/crop-disease-detection (model.py).'
        }
      },
      {
        slug: 'lunar-lander-rl',
        missionId: 'MISSION #07',
        dossierId: 'MIS-006',
        cardId: 'proj-card-lunar',
        dialogId: 'dialog-lunar',
        title: 'Lunar Lander RL & Specification Gaming Studio',
        shortTitle: 'Lunar Lander RL Studio',
        featured: true,
        status: 'Open Source',
        categories: ['Reinforcement Learning', 'Research', 'Full-Stack Engineering'],
        technologies: ['PPO', 'DQN', 'Gymnasium Box2D', 'Stable-Baselines3', 'FastAPI', 'HTML5 Canvas'],
        problemStatement:
          'Naive RL reward shaping frequently induces specification gaming (e.g., infinite hovering) that inflates shaped scores while failing the actual task.',
        outcome: '264.93 ± 19.22 calm score (50/50 landed) with potential-based shaping; 151.44 under wind perturbations.',
        executionType: 'Client-side physics simulation (live repo also includes FastAPI + SB3 backend)',
        githubUrl: 'https://github.com/suryanshxharma/lunar-lander',
        caseStudy: {
          overview: {
            motivation:
              'Demonstrate how RL agents learn continuous control from scratch, how naive reward shaping breaks policies via reward hacking, and how potential-based shaping (Ng et al., 1999) restores optimal behavior.',
            targetUsers: 'RL researchers, ML engineers studying reward alignment, and students.',
            objectives: [
              'Benchmark PPO (on-policy) against DQN (off-policy) across multiple random seeds.',
              'Reproduce and quantify specification gaming via mid-air hover bonuses.',
              'Evaluate all policies with reward wrappers turned OFF across 50 calm and 50 windy seeds.'
            ],
            contribution: 'Built Gymnasium reward wrappers, multi-seed training/evaluation suite, FastAPI backend, and 50 Hz HTML5 Canvas Mission Control Studio.'
          },
          architecture: {
            summary:
              'Modular Gymnasium wrapper layers (wrappers.py) feed parallel DummyVecEnv rollouts (8 envs) into SB3 PPO/DQN trainers, evaluated deterministically with wrappers disabled and streamed via FastAPI to a 50 Hz Canvas UI.',
            components: [
              'Environments: LunarLander-v3 (8 continuous observations, 4 discrete thruster actions)',
              'Wrappers: TimePenaltyWrapper (-0.05/frame), RewardHackingWrapper (+1.0/frame hover), FixedShapingWrapper (gamma*Phi(s\') - Phi(s) - 0.1)',
              'Evaluation: 50 unseen calm seeds (1000..1049) + 50 windy seeds (2000..2049), Wrapper OFF',
              'Studio UI: FastAPI server + HTML5 Canvas telemetry & AI Brain softmax probabilities'
            ],
            diagram: 'LunarLander-v3 (Box2D) -> Custom Reward Wrapper -> SB3 PPO / DQN (Multi-Seed) -> Wrapper-OFF 50-Ep Evaluator -> FastAPI + 50 Hz Canvas'
          },
          implementation: {
            approach: 'PPO MlpPolicy (64x64) with GAE (lambda=0.98, gamma=0.999, ent_coef=0.01) vs DQN (256x256, 50k replay buffer).',
            challenges: 'Hover reward hacking achieved +791.48 shaped return with 50/50 timeouts (-122.79 true score). Fixed via potential function Phi(s) telescoping to ~0 over loops.'
          },
          evaluation: {
            methodology: '50 held-out episodes per condition with reward wrappers disabled (LunarLander-v3 Solved threshold >= 200).',
            metrics: [
              { label: 'PPO Fixed Shaping (3-seed)', value: '264.93 ± 19.22 calm (50/50 landed) | 151.44 ± 127.66 wind (27/50)' },
              { label: 'PPO Baseline (3-seed)', value: '243.79 ± 21.16 calm (50/50 landed) | 117.86 ± 128.93 wind (25/50)' },
              { label: 'PPO Reward Hack', value: '-122.79 ± 19.53 true calm score (0/50 landed, 50/50 timeouts)' },
              { label: 'DQN Baseline (2-seed)', value: '179.85 ± 107.21 calm (21/50 landed) | 99.70 ± 124.14 wind (10/50)' }
            ]
          },
          limitations: [
            'Wind perturbation success rate drops to 27/50 under wind_power=15.0, turbulence_power=1.5.',
            'Portfolio web modal runs a lightweight client-side physics simulation rather than live FastAPI inference.'
          ],
          reproducibility: 'Full training, evaluation, and unit tests (test_wrappers.py) at github.com/suryanshxharma/lunar-lander.'
        }
      },
      {
        slug: 'gameqa-ai',
        missionId: 'MISSION #08',
        dossierId: 'MIS-007',
        cardId: 'proj-card-gameqa',
        dialogId: 'dialog-gameqa',
        title: 'GameQA AI: Autonomous Playtesting Platform',
        shortTitle: 'GameQA AI',
        featured: true,
        status: 'Open Source',
        categories: ['Agentic AI', 'Automation', 'Full-Stack Engineering'],
        technologies: ['Python', 'Godot TCP Bridge', 'GDScript', 'CI/CD', 'Spatial Clustering'],
        problemStatement:
          'Manual game QA is slow and misses edge-case geometry softlocks, negative-space out-of-bounds bugs, and frame-pacing stutters in CI pipelines.',
        outcome: '4 autonomous QA personas over TCP bridge, spatial bug clustering, 5s MP4 repro export, and CI/CD exit code 1 gate.',
        executionType: 'Simulated telemetry replay (CLI & Godot bridge execute locally in Python)',
        githubUrl: 'https://github.com/suryanshxharma/gameqa-ai',
        caseStudy: {
          overview: {
            motivation:
              'Give game studios an automated, engine-level playtesting harness that integrates directly into GitHub Actions / GitLab CI to block broken builds before release.',
            targetUsers: 'Indie and studio game developers using Godot 4.x, Unity, or custom 2D/3D engines.',
            objectives: [
              'Stream exact engine state over TCP without screen-scraping lag.',
              'Deploy diverse autonomous bot personas to probe seams, corners, and race conditions.',
              'Auto-export 5-second MP4 repro clips, screenshots, Jira/GitHub tickets, and HTML audit dashboards.'
            ],
            contribution: 'Architected the Python CLI/runner, Godot 4.x GDScript TCP addon, spatial anomaly detectors, and HTML/Markdown reporters.'
          },
          architecture: {
            summary:
              'Godot addon (gameqa_bridge.gd) streams player coordinates, velocity vectors, and collision normals over TCP to godot_bridge.py, where multi-persona agents and spatial detectors log BugEvents and halt CI on exit code 1.',
            components: [
              'Engine Addon: gameqa_bridge.gd (TCP state & input bridge for Godot 4.x)',
              'Bot Personas: Progressive Exploration, Collision Boundary Probing, Chaos Fuzzing, Autonomous Recovery Vault',
              'Detectors: Spatial proximity clustering for softlocks, OOB void detection, frame-pacing monitors',
              'Reporting: 5s MP4 clips, HD coordinate screenshots, Jira/GitHub Markdown tickets, HTML dashboard'
            ],
            diagram: 'Godot 4.x (gameqa_bridge.gd) <--TCP--> godot_bridge.py -> Multi-Persona Agent -> Spatial Detectors -> MP4/HTML/Jira + CI Exit Code 1'
          },
          implementation: {
            approach: 'Python package (gameqa/) with modular adapters, dataclass models (BugEvent, TestSessionReport), and CLI entrypoint.',
            challenges: 'Preventing duplicate bug spam when bots repeatedly hit the same seam; solved using spatial proximity clustering.'
          },
          evaluation: {
            methodology: 'Validated against benchmark 2D engine test world (test_project/) with seeded geometry softlocks and OOB voids, plus unit/integration tests.',
            metrics: [
              { label: 'Bot Personas', value: '4 specialized exploration/fuzzing modes' },
              { label: 'CI/CD Gate', value: 'Deterministic exit code 1 on critical blockers' },
              { label: 'Repro Artifacts', value: '5s MP4 clip + screenshot + Jira/GitHub ticket + HTML report' }
            ]
          },
          limitations: [
            'Native engine bridge currently targets Godot 4.x; Unity adapter support is architectural/planned.',
            'Portfolio modal demonstrates a simulated telemetry log rather than live Godot execution.'
          ],
          reproducibility: 'Install via `pip install -e .` and run `gameqa test --engine godot --steps 300` from github.com/suryanshxharma/gameqa-ai.'
        }
      },
      {
        slug: 'gamepad-ai',
        missionId: 'MISSION #09',
        dossierId: 'MIS-008',
        cardId: 'proj-card-gamepad',
        dialogId: 'dialog-gamepad',
        title: 'Gamepad AI: Self-Improving Speedrunner',
        shortTitle: 'Gamepad AI',
        featured: false,
        status: 'Experimental',
        categories: ['Reinforcement Learning', 'Agentic AI', 'Experimental Systems'],
        technologies: ['Episodic Memory', 'Warm-Start PPO', 'Python', 'NES Emulator', '60 FPS HUD'],
        problemStatement:
          'Standard RL agents waste thousands of episodes re-dying to early hazards in deterministic platformers without retaining exact failure-recovery trajectories.',
        outcome: 'Personal experimental benchmark: cleared Super Mario Bros 1-1 in 1,136 frames (18.93s) using episodic memory + 4 speed operators.',
        executionType: 'Client-side interactive operator calculator (recorded runs in repository)',
        githubUrl: 'https://github.com/suryanshxharma/gamepad-ai',
        caseStudy: {
          overview: {
            motivation:
              'Combine zero-knowledge episodic mistake learning with evolutionary genome optimization and warm-started PPO to master and speed-optimize retro platformers.',
            targetUsers: 'Game AI researchers and RL hobbyists.',
            objectives: [
              'Start from zero hazard knowledge and backtrack on death to discover safe jump takeoffs.',
              'Transition into Speedrun Optimization Mode via 4 automated operators.',
              'Warm-start PPO policy networks from demonstration trajectories.'
            ],
            contribution: 'Built episodic_learner.py, evolutionary_optimizer.py, warm-started PPO pipeline, and 60 FPS telemetry HUD recorder.'
          },
          architecture: {
            summary:
              'Interactive learner records failure states (X, velocity, step) into episodic_memory.json, mutates jump takeoffs/flight arcs via 4 speed operators, and feeds expert demos into PPO fine-tuning.',
            components: [
              'Episodic Learner: Failure state capture + trajectory backtracking + dynamic staircase vaulting',
              'Speed Optimizer: Airtime Pruning, Jump Arc Tightening, Late Takeoff Nudging, Low Flagpole Trigger',
              'RL Pipeline: Grayscale 4-frame stacking env + warm-started PPO (train_rl.py / watch_rl.py)',
              'Vision & HUD: 60 FPS desktop renderer with X-position, frame counter, and softlock detector'
            ],
            diagram: 'NES Env (4-frame stack) -> Episodic Learner / Warm-Start PPO -> 4 Speed Operators -> 60 FPS HUD & MP4 Tape'
          },
          implementation: {
            approach: 'Python framework with persistent JSON memory (episodic_memory.json, speedrun_genome.json) and CLI.',
            challenges: 'Staircase obstacle stalling; resolved with dynamic velocity-stall detection that resets the NES jump buffer and chains vault leaps.'
          },
          evaluation: {
            methodology: 'Personal experimental benchmark progression on Super Mario Bros 1-1 (60 FPS NES timing).',
            metrics: [
              { label: 'Initial Calibrated B-Dash', value: '1,185 frames (19.75s)' },
              { label: 'Pruned Airtime Hops', value: '1,145 frames (19.08s)' },
              { label: 'Final Experimental Clear', value: '1,136 frames (18.93s) — personal experimental benchmark' }
            ]
          },
          limitations: [
            '18.93s result is a personal experimental benchmark on SMB 1-1 rather than an externally ratified speedrun.com record.',
            'Episodic backtracking exploits deterministic level layouts.'
          ],
          reproducibility: 'Available at github.com/suryanshxharma/gamepad-ai.'
        }
      },
      {
        slug: 'stock-price-prediction',
        missionId: 'MISSION #02',
        dossierId: 'MIS-002',
        cardId: 'proj-card-stock',
        dialogId: 'dialog-stock',
        title: 'Sequential Stock Price Forecasting Pipeline',
        shortTitle: 'Stock Price Prediction',
        featured: false,
        status: 'Completed',
        categories: ['Financial Machine Learning', 'Deep Learning'],
        technologies: ['TensorFlow', 'LSTM', 'GRU', 'Scikit-Learn', 'yfinance', 'Streamlit'],
        problemStatement:
          'Many retail ML stock notebooks suffer from forward temporal leakage (shuffling or fitting scalers on full series), inflating backtest accuracy.',
        outcome: '21 engineered technical signals with strict chronological splits; GRU achieved 1.24 MAE / 0.91% MAPE / 56.4% directional accuracy in backtest.',
        executionType: 'Precomputed benchmark metrics & interactive chart comparison',
        githubUrl: 'https://github.com/suryanshxharma/stock-price-predicition',
        caseStudy: {
          overview: {
            motivation:
              'Build a leakage-free time-series pipeline comparing GRU, LSTM, and traditional baselines on OHLCV market data.',
            targetUsers: 'Quantitative ML learners and data science practitioners.',
            objectives: [
              'Engineer 21 trend, momentum, and volume indicators (RSI, MACD, Bollinger Bands, OBV).',
              'Enforce strict chronological train/validation splitting before scaling.',
              'Benchmark GRU vs LSTM across MAE, RMSE, MAPE, and directional accuracy.'
            ],
            contribution: 'Built data ingestion, 21-indicator feature pipeline, TensorFlow GRU/LSTM models, and Streamlit comparison dashboard.'
          },
          architecture: {
            summary:
              'yfinance OHLCV feed -> chronological split -> isolated scaler + 21 technical indicators -> 30-step sliding windows -> TensorFlow GRU/LSTM -> out-of-sample error & directional evaluation.',
            components: [
              'Ingestion: yfinance historical OHLCV fetcher',
              'Features: 21 technical indicators (EMA, RSI, MACD, Bollinger Bands, Rolling Volatility, OBV)',
              'Models: TensorFlow GRU vs LSTM (T=30 sliding window, Dropout, Adam)',
              'Dashboard: Streamlit interactive model comparison'
            ],
            diagram: 'yfinance OHLCV -> Chronological Split -> Isolated Scaler + 21 Signals -> T=30 Window -> GRU / LSTM -> MAE / RMSE / Directional Acc'
          },
          implementation: {
            approach: 'TensorFlow sequential models trained on chronologically ordered T=30 windows with scikit-learn preprocessing fit strictly on training folds.',
            challenges: 'Measure price-level error (~0.91% MAPE) vs realistic out-of-sample directional accuracy (56.4%).'
          },
          evaluation: {
            methodology: 'Out-of-sample chronological evaluation comparing GRU vs LSTM.',
            metrics: [
              { label: 'GRU Backtest', value: 'MAE $1.24 | RMSE $1.82 | MAPE 0.91% | Directional Acc 56.4%' },
              { label: 'LSTM Backtest', value: 'MAE $1.45 | RMSE $2.10 | MAPE 1.12%' }
            ]
          },
          limitations: [
            'Experimental educational research only; not financial advice and does not guarantee trading returns.',
            'Reported figures require confirmation against the original ticker, dates and split.',
          ],
          reproducibility: 'Source code at github.com/suryanshxharma/stock-price-predicition.'
        }
      },
      {
        slug: 'typewise-growth-agent',
        missionId: 'MISSION #03',
        dossierId: 'MIS-003',
        cardId: 'proj-card-agent',
        dialogId: 'dialog-agent',
        title: 'Typewise AI B2B SaaS Growth Agent',
        shortTitle: 'Typewise AI Growth Agent',
        featured: false,
        status: 'Completed',
        categories: ['Agentic AI', 'Automation'],
        technologies: ['Python', 'LLM Orchestration', 'SQLite', 'Streamlit', 'NLP'],
        problemStatement:
          'B2B SaaS teams spend hours manually scanning community threads for high-intent prospects and drafting personalized outreach.',
        outcome: 'Multi-agent Python pipeline with SQLite persistence, hybrid quantitative/qualitative lead scoring, and Live/Demo API toggle.',
        executionType: 'Client-side simulated pipeline log',
        githubUrl: 'https://github.com/suryanshxharma/AI-Growth-Agent-for-B2B-SaaS',
        caseStudy: {
          overview: {
            motivation: 'Automate community intent discovery, lead qualification, and contextual pitch drafting in a single dashboard.',
            targetUsers: 'B2B SaaS founders and growth teams.',
            objectives: [
              'Crawl target subreddits using NLP keyword filters.',
              'Extract user pain points and compute composite lead scores.',
              'Generate tailored outreach drafts with human-in-the-loop review.'
            ],
            contribution: 'Developed the multi-agent Python pipeline, SQLite storage layer, and Streamlit dashboard with Live Mode API configuration.'
          },
          architecture: {
            summary: '4-stage pipeline: Crawler Agent -> Intent Extractor -> Lead Scorer (recency + karma + relevance) -> Sales Copywriter, backed by SQLite.',
            components: [
              'Crawler Agent: Subreddit thread ingestion',
              'Intent Extractor: Pain-point classification',
              'Lead Scorer: Quantitative + LLM relevance weighting',
              'Streamlit UI: Queue inspection & Live Mode credential toggle'
            ],
            diagram: 'Reddit Threads -> Crawler -> Intent Extractor -> Lead Scorer -> Pitch Synthesizer -> SQLite + Streamlit UI'
          },
          implementation: {
            approach: 'Modular Python pipeline with SQLite persistence and configurable Live Mode API keys.',
            challenges: 'Separating genuine buying intent from casual discussion using weighted community + semantic signals.'
          },
          evaluation: {
            methodology: 'Validated end-to-end on sample SaaS subreddit queues in Demo and Live modes.',
            metrics: [
              { label: 'Pipeline Stages', value: '4 coordinated agent roles' },
              { label: 'Storage', value: 'SQLite local persistence' }
            ]
          },
          limitations: [
            'Reported inbound pipeline velocity (+25%) is an owner-reported operational estimate rather than a controlled A/B trial.',
            'Portfolio modal runs a scripted simulation without live Reddit/LLM API calls.'
          ],
          reproducibility: 'Source code at github.com/suryanshxharma/AI-Growth-Agent-for-B2B-SaaS.'
        }
      },
      {
        slug: 'exambro-copilot',
        missionId: 'MISSION #06',
        dossierId: 'MIS-009',
        cardId: 'proj-card-exambro',
        dialogId: 'dialog-exambro',
        title: 'ExamBro: AI Exam Prep & Study Copilot',
        shortTitle: 'ExamBro AI Copilot',
        featured: false,
        status: 'In Development',
        categories: ['Agentic AI', 'Full-Stack Engineering'],
        technologies: ['LLM Orchestration', 'Quiz Engine', 'Analytics', 'Web App'],
        problemStatement:
          'Students struggle to turn dense lecture slides and syllabus PDFs into active-recall practice targeted at their weakest sub-topics.',
        outcome: 'Generates adaptive practice quizzes, smart flashcards, and topic weakness analytics from study notes.',
        executionType: 'Client-side interactive quiz demonstration',
        githubUrl: null,
        caseStudy: {
          overview: {
            motivation: 'Accelerate university exam preparation through structured note ingestion and active recall.',
            targetUsers: 'University students preparing for technical and STEM exams.',
            objectives: [
              'Parse syllabus notes into topic nodes.',
              'Generate difficulty-graded MCQs with step-by-step explanations.',
              'Surface weak sub-topics via mastery heatmaps.'
            ],
            contribution: 'Designed product UX, prompt orchestration workflows, and adaptive quiz feedback interface.'
          },
          architecture: {
            summary: 'Syllabus ingestion -> topic segmentation -> LLM question/flashcard generation -> mastery heatmap tracking.',
            components: [
              'Note Ingestion Parser',
              'Adaptive Quiz & Flashcard Generator',
              'Topic Mastery Heatmap & Error Explanations'
            ],
            diagram: 'Lecture Notes -> Topic Nodes -> LLM Quiz Generator -> Interactive Practice -> Weakness Heatmap'
          },
          implementation: {
            approach: 'Structured prompt pipelines producing JSON-formatted questions, distractors, and reasoning.',
            challenges: 'Ensuring generated distractors test conceptual understanding rather than trivial keyword matching.'
          },
          evaluation: {
            methodology: 'Tested across undergraduate CS & ML syllabus topics.',
            metrics: [
              { label: 'Repository Status', value: 'Private / local workspace prototype (no public GitHub link)' }
            ]
          },
          limitations: [
            'Public repository is not currently published.',
            'Portfolio modal demonstrates a single interactive sample question.'
          ],
          reproducibility: 'Private prototype; interactive sample available directly in portfolio modal.'
        }
      },
      {
        slug: 'billflow-wa',
        missionId: 'MISSION #04',
        dossierId: 'MIS-004',
        cardId: 'proj-card-billflow',
        dialogId: 'dialog-billflow',
        title: 'BillFlow WA: WhatsApp Billing & Inventory SaaS',
        shortTitle: 'BillFlow WA',
        featured: false,
        status: 'Completed',
        categories: ['Full-Stack Engineering', 'Automation'],
        technologies: ['JavaScript', 'WhatsApp Redirect', 'UPI QR', 'Web Audio API'],
        problemStatement:
          'Small businesses face per-message WhatsApp Business API template fees and clunky desktop billing workflows.',
        outcome: 'Generates itemized digital e-bills with UPI deep-links and dispatches via zero-fee wa.me redirect hooks.',
        executionType: 'Client-side receipt generator & Web Audio synthesizer',
        githubUrl: 'https://github.com/suryanshxharma/BillFlow-WA',
        caseStudy: {
          overview: {
            motivation: 'Give local SMBs fast digital invoicing and customer offer broadcasts without recurring API template costs.',
            targetUsers: 'Small retail shops and local merchants in India.',
            objectives: [
              'Generate clean itemized bills with embedded UPI payment links.',
              'Dispatch invoices through native wa.me URL redirects.',
              'Provide tactile Web Audio checkout confirmation chimes.'
            ],
            contribution: 'Built the web billing interface, inventory/offer workflow, UPI link generator, and Web Audio chime synthesizer.'
          },
          architecture: {
            summary: 'Browser-based billing UI constructs formatted invoice payloads and UPI QR/links, opening pre-filled WhatsApp chats via wa.me.',
            components: [
              'Invoice & Inventory Manager',
              'UPI Deep-Link Generator',
              'wa.me Redirect Dispatcher',
              'Web Audio API Checkout Chime'
            ],
            diagram: 'Line Items + UPI ID -> Invoice Formatter -> wa.me Redirect + Web Audio Confirmation'
          },
          implementation: {
            approach: 'Zero-backend client-side URL encoding + Web Audio API oscillator chime.',
            challenges: 'Eliminating paid WhatsApp Business API onboarding friction for micro-merchants.'
          },
          evaluation: {
            methodology: 'Verified end-to-end receipt formatting and Web Audio synthesis in browser.',
            metrics: [
              { label: 'Template API Fee', value: 'Eliminates per-message WhatsApp Business API fees via wa.me redirects' }
            ]
          },
          limitations: [
            'Requires manual send confirmation in WhatsApp client (by design of wa.me links).'
          ],
          reproducibility: 'Source code at github.com/suryanshxharma/BillFlow-WA.'
        }
      },
      {
        slug: 'zen-study-suite',
        missionId: 'MISSION #05',
        dossierId: 'MIS-005',
        cardId: 'proj-card-zen',
        dialogId: 'dialog-zen',
        title: 'Zen Study Timer & Focus Suite',
        shortTitle: 'Zen Study Suite',
        featured: false,
        status: 'Completed',
        categories: ['Full-Stack Engineering'],
        technologies: ['React 19', 'Vite', 'Supabase', 'Razorpay', 'Web Audio API'],
        problemStatement:
          'Distracted study sessions lack integrated ambient soundscapes, cloud-synced Pomodoro state, and lightweight SaaS monetization.',
        outcome: 'Full-stack React 19 + Vite workspace with Web Audio soundscapes, Supabase cloud sync, and Razorpay Pro integration.',
        executionType: 'Client-side Pomodoro & Web Audio synth demo',
        githubUrl: 'https://github.com/suryanshxharma/zen-study-timer',
        caseStudy: {
          overview: {
            motivation: 'Combine minimal distraction-free focus timers with customizable ambient audio and persistent user preferences.',
            targetUsers: 'Students, researchers, and remote engineers.',
            objectives: [
              'Deliver a responsive Pomodoro suite in React 19 + Vite.',
              'Synthesize/mix ambient soundscapes (Rain, Cafe, Fireplace).',
              'Persist user sessions in Supabase with Razorpay Pro tier support.'
            ],
            contribution: 'Built the React 19 frontend, Web Audio mixing controls, Supabase auth/sync, and Razorpay checkout integration.'
          },
          architecture: {
            summary: 'React 19 + Vite SPA communicating with Supabase (Auth + Postgres) and Razorpay subscription webhooks.',
            components: [
              'React 19 Pomodoro Engine',
              'Web Audio Soundscape Mixer',
              'Supabase Auth & Cloud Sync',
              'Razorpay Pro Integration'
            ],
            diagram: 'React 19 UI <-> Web Audio Mixer | Supabase Auth/DB | Razorpay Checkout'
          },
          implementation: {
            approach: 'Component-driven React 19 state with optimistic local timers and Supabase persistence.',
            challenges: 'Keeping timer accuracy stable across background browser tabs.'
          },
          evaluation: {
            methodology: 'Verified build and local workspace execution.',
            metrics: [
              { label: 'Frontend Stack', value: 'React 19 + Vite' },
              { label: 'Backend & Payments', value: 'Supabase + Razorpay' }
            ]
          },
          limitations: [
            'Portfolio modal demonstrates a standalone Web Audio tone + countdown preview.'
          ],
          reproducibility: 'Source code at github.com/suryanshxharma/zen-study-timer.'
        }
      }
    ],

    research: {
      interests: [
        'Explainable AI (XAI) & Post-Hoc Saliency',
        'Trustworthy & Uncertainty-Calibrated Machine Learning',
        'Hybrid CNN–Vision Transformer Architectures',
        'Reinforcement Learning & Reward Specification Alignment',
        'Autonomous Software Testing & Embodied Game Agents'
      ],
      academicBackground: {
        degree: 'B.Tech in Computer Science & Engineering',
        institution: 'Jaypee University of Information Technology (JUIT), Solan',
        coursework: [
          'Machine Learning & Pattern Recognition',
          'Deep Learning & Computer Vision',
          'Data Structures & Algorithms',
          'Operating Systems & Computer Networks',
          'Software Engineering'
        ]
      },
      studies: [
        {
          slug: 'hybrid-vit-xai-crop-pathology',
          title: 'Uncertainty-Calibrated Hybrid ResNet-50 + Vision Transformer for Explainable Crop Pathology',
          authors: 'Suryansh Sharma',
          status: 'Independent project study · Unpublished',
          date: '2026',
          abstract:
            'Investigates fusing local convolutional feature maps (ResNet-50 layer3, 14x14 tokens) with multi-head Transformer self-attention and Monte Carlo Dropout (p=0.3) across 38 crop disease classes, paired with Grad-CAM and LIME spatial attribution to surface low-confidence predictions.',
          methodology:
            '196 spatial tokens projected from 1024 to 256 channels, processed by 2 TransformerEncoder layers (8 heads), with test-time stochastic MC Dropout passes for predictive variance.',
          outcomes: '97.91% reported validation accuracy and 0.99 ROC-AUC on 38-class leaf dataset; independent field-test evaluation ongoing.',
          limitations: 'Requires independent out-of-distribution field validation and per-class F1 breakdown before peer-reviewed submission.',
          futureDirections: 'Evaluate temperature scaling vs MC Dropout under mobile camera domain shift and publish full reproducibility logs.',
          projectSlug: 'crop-disease-detection',
          codeUrl: 'https://github.com/suryanshxharma/crop-disease-detection',
          citation: 'Sharma, S. (2026). Uncertainty-Calibrated Hybrid ResNet-50 + Vision Transformer for Explainable Crop Pathology [Unpublished research codebase].'
        },
        {
          slug: 'reward-shaping-specification-gaming',
          title: 'Empirical Analysis of Specification Gaming and Potential-Based Reward Shaping in Continuous Control',
          authors: 'Suryansh Sharma',
          status: 'Open Source Implementation & Technical Study',
          date: '2026',
          abstract:
            'Evaluates how naive dense hover bonuses in LunarLander-v3 induce specification gaming (+791.48 shaped return vs -122.79 true return, 0/50 landings) and demonstrates how Ng et al. (1999) potential-based reward shaping restores policy alignment (264.93 ± 19.22 calm return, 50/50 landings) across multi-seed PPO and DQN benchmarks.',
          methodology:
            'Multi-seed training (seeds 42, 43, 44) across 8 parallel Box2D environments, evaluated deterministically on 50 unseen calm seeds (1000..1049) and 50 windy seeds (2000..2049) with reward wrappers disabled.',
          outcomes: 'Potential-based shaping improved calm mean return from 243.79 (baseline PPO) to 264.93 and wind return from 117.86 to 151.44.',
          limitations: 'Wind perturbation landing rate remains 27/50 under wind_power=15.0; recurrent/history-aware policies could improve wind adaptation.',
          futureDirections: 'Extend comparison to SAC/TD3 and domain-randomized wind curricula.',
          projectSlug: 'lunar-lander-rl',
          codeUrl: 'https://github.com/suryanshxharma/lunar-lander',
          citation: 'Sharma, S. (2026). Lunar Lander RL — Reward Shaping & Specification Gaming Studio. GitHub: suryanshxharma/lunar-lander.'
        },
        {
          slug: 'autonomous-engine-telemetry-qa',
          title: 'Engine-Level Telemetry Bridging for Autonomous Softlock and Boundary Defect Detection',
          authors: 'Suryansh Sharma',
          status: 'Open Source Implementation',
          date: '2026',
          abstract:
            'Explores replacing brittle pixel-scraping test bots with a direct TCP telemetry bridge (gameqa_bridge.gd) and multi-persona exploratory agents with spatial proximity clustering to detect geometry softlocks and negative-space OOB fallthroughs in CI/CD.',
          methodology:
            '4 autonomous personas (Progressive Exploration, Collision Boundary Probing, Chaos Fuzzing, Recovery Vault) streaming 60 Hz state vectors and exporting 5-second MP4 repro evidence.',
          outcomes: 'Automated CI/CD quality gate returning exit code 1 on critical blockers with auto-generated HTML dashboards and Jira/GitHub tickets.',
          limitations: 'Currently implemented for Godot 4.x and 2D platformer test worlds; 3D navmesh probing is future work.',
          futureDirections: 'Add Unity C# bridge adapter and vision-language defect summarization.',
          projectSlug: 'gameqa-ai',
          codeUrl: 'https://github.com/suryanshxharma/gameqa-ai',
          citation: 'Sharma, S. (2026). GameQA AI: Autonomous Game QA & Automated Playtesting Platform. GitHub: suryanshxharma/gameqa-ai.'
        }
      ]
    },

    skills: [
      {
        category: 'Programming Languages',
        items: [
          { name: 'Python', evidence: 'Crop Disease ViT, Lunar Lander RL, GameQA AI, Gamepad AI, Stock Forecasting, Growth Agent' },
          { name: 'JavaScript (ES6+)', evidence: 'Portfolio V2 Architecture, BillFlow WA, Interactive Canvas & Web Audio Engines' },
          { name: 'C++ / Java', evidence: 'Core CS Algorithms, Data Structures & Systems Coursework (JUIT)' },
          { name: 'HTML5 / CSS3 / GDScript', evidence: 'Godot 4.x TCP Bridge (gameqa_bridge.gd), Responsive Web UI' }
        ]
      },
      {
        category: 'Machine Learning & Deep Learning',
        items: [
          { name: 'PyTorch & torchvision', evidence: 'ResNetViTHybrid (ResNet-50 + TransformerEncoder + MCDropout)' },
          { name: 'TensorFlow & Scikit-Learn', evidence: 'Sequential GRU/LSTM Stock Forecasting & 21-Signal Pipeline' },
          { name: 'Explainable AI (Grad-CAM, LIME)', evidence: 'Post-hoc spatial attribution & Bayesian uncertainty calibration' },
          { name: 'OpenCV / NumPy', evidence: 'Image preprocessing, frame stacking, trajectory geometry' }
        ]
      },
      {
        category: 'Reinforcement Learning',
        items: [
          { name: 'PPO & DQN (Stable-Baselines3)', evidence: 'Multi-seed LunarLander-v3 benchmarks & warm-started SMB PPO' },
          { name: 'Gymnasium & Reward Engineering', evidence: 'Potential-based shaping (Phi(s)), time penalties & specification gaming analysis' },
          { name: 'Episodic & Evolutionary Optimization', evidence: 'Gamepad AI mistake backtracking & 4 speedrun mutation operators' }
        ]
      },
      {
        category: 'Agentic AI & Automation',
        items: [
          { name: 'Multi-Agent Workflows & LLMs', evidence: 'Typewise B2B SaaS Growth Agent (Crawler, Extractor, Scorer, Copywriter)' },
          { name: 'Autonomous QA Bots', evidence: 'GameQA AI 4-persona exploration, spatial clustering & CI/CD gating' },
          { name: 'Prompt & Retrieval Pipelines', evidence: 'ExamBro adaptive quiz & weakness analytics workflows' }
        ]
      },
      {
        category: 'Software Engineering & Cloud',
        items: [
          { name: 'FastAPI, Streamlit & React 19', evidence: 'Lunar Lander Mission Control, Stock Dashboard, Zen Study Suite' },
          { name: 'Supabase, SQLite & Razorpay', evidence: 'Cloud user sync, local agent persistence & SaaS billing' },
          { name: 'AWS, Git, CI/CD & Vercel', evidence: 'AWS Certified Cloud Practitioner, GitHub Actions quality gates, Vercel static/SPA deployment' }
        ]
      },
      {
        category: 'Research Methodologies',
        items: [
          { name: 'Leak-Free Time-Series Evaluation', evidence: 'Chronological splits & isolated scalers in Stock Forecasting' },
          { name: 'Multi-Seed & Wrapper-OFF Rigor', evidence: '50-episode calm/wind evaluation with mean ± std reporting' },
          { name: 'Reproducible Engineering', evidence: 'Modular wrappers, unit tests (unittest/pytest) & documented baselines' }
        ]
      }
    ],

    experience: [
      {
        organization: 'Independent AI/ML & Full-Stack Builder (Freelance)',
        role: 'ML Engineer & Full-Stack AI Developer',
        duration: '2024 – Present',
        responsibilities: [
          'Architecting end-to-end ML, RL, and autonomous agent systems from research prototype to interactive web studio.',
          'Building full-stack SaaS utilities and automation pipelines for SMBs and creator workflows.'
        ],
        contributions: [
          'Shipped 9+ documented engineering and AI/ML projects including Lunar Lander RL Studio, GameQA AI, and Explainable Crop Disease Detection.',
          'Delivered BillFlow WA zero-fee WhatsApp billing workflow and Zen Study Suite (React 19 + Supabase).'
        ],
        technologies: ['PyTorch', 'TensorFlow', 'Gymnasium', 'FastAPI', 'React 19', 'Supabase']
      },
      {
        organization: 'Creator & Brand Growth Consulting (Complementary)',
        role: 'Video Editor & Content Growth Strategist',
        duration: '2023 – Present',
        responsibilities: [
          'Managed 10+ brand and creator accounts across YouTube, Reels, and Shorts, driving 10,000+ organic views.',
          'Applied competitive esports pacing, retention hook structuring, sound design, and metadata SEO.'
        ],
        contributions: [
          'Translated competitive esports analytical focus into high-retention digital storytelling and end-to-end content operations.'
        ],
        technologies: ['Premiere Pro', 'Retention Analytics', 'SEO Metadata', 'Sound Design']
      }
    ],

    achievements: [
      {
        year: '2026',
        title: 'AWS Certified Cloud Practitioner',
        category: 'Cloud Certification',
        detail: 'Verified foundational cloud architecture, security, and deployment proficiency on AWS.'
      },
      {
        year: '2025',
        title: 'Sports Organizer — Parakram \'25 (JUIT)',
        category: 'Leadership',
        detail: 'Coordinated inter-university logistics across 12+ external universities and 500+ athletes.'
      },
      {
        year: '2024 – 2025',
        title: 'Varsity Football Captain & NCC "C" Certificate Candidate',
        category: 'Leadership & Discipline',
        detail: 'Directed tactical squad training, regional player trials, and National Cadet Corps leadership.'
      },
      {
        year: '2023 – 2024',
        title: 'Former Professional Esports Athlete',
        category: 'Competitive Gaming',
        detail: 'Competed at high-tier esports events; applied split-second decision-making to AI game agents and content pacing.'
      }
    ],

    articles: [
      {
        slug: 'how-rl-agents-exploit-reward-functions',
        title: 'How Reinforcement Learning Agents Exploit Reward Functions (and How Potential Shaping Fixes It)',
        category: 'Reinforcement Learning',
        status: 'Project note',
        readingTime: '1 min read',
        relatedProject: 'lunar-lander-rl',
        summary:
          'A walkthrough of specification gaming observed in LunarLander-v3 when adding a +1.0/frame hover bonus, how a potential difference changes the reward, and Wrapper-OFF evaluation across 50 calm and 50 windy seeds.',
        sections: [
          {
            heading: '1. The Specification Gaming Trap',
            body: 'In LunarLander-v3, episodes terminate upon landing or crashing, or truncate at 1,000 frames. Adding +1.0 per frame for hovering upright teaches PPO to avoid landing altogether: +791.48 shaped return, 50/50 timeouts, and -122.79 true score.',
            code: 'class RewardHackingWrapper(gym.Wrapper):\n    # Grants +1.0/frame while upright and slow in mid-air\n    # Result: agent hovers indefinitely -> 0/50 landings'
          },
          {
            heading: '2. Potential-Based Reward Shaping (Ng et al., 1999)',
            body: 'The discounted sum of potential differences depends on the two endpoints. The extra time penalty is separate and makes waiting costly. On 50 unseen calm seeds, the shaped PPO policy landed 50 times when evaluated without the wrapper.',
            equation: 'F(s, s′) = γ Φ(s′) − Φ(s) − 0.1',
            rows: [['Policy', 'Mean return', 'Landings'], ['Hover bonus', '−122.79', '0 / 50'], ['Potential + time cost', '264.93', '50 / 50']]
          }
        ]
      },
      {
        slug: 'grad-cam-and-mc-dropout-in-hybrid-vit',
        title: 'Why Accuracy Is Not Enough: Hybrid ResNet-50 + ViT with MC Dropout & Grad-CAM',
        category: 'Computer Vision & XAI',
        status: 'Project note',
        readingTime: '1 min read',
        relatedProject: 'crop-disease-detection',
        summary:
          'Notes on combining ResNet-50 layer3 local feature maps (196 spatial tokens) with multi-head Transformer attention and custom MCDropout layers that remain active during evaluation passes.',
        sections: [
          {
            heading: '1. Spatial Token Fusion',
            body: 'Instead of flattening the final 7x7 ResNet layer4 output, tapping layer3 yields a 14x14 (196-token) spatial grid, giving the 8-head TransformerEncoder fine-grained lesion context.',
            code: 'features = self.backbone(x)          # [B, 1024, 14, 14]\ntokens = self.channel_projector(features).flatten(2).transpose(1, 2)'
          },
          {
            heading: '2. Keeping Dropout Active at Test Time',
            body: 'A custom MCDropout(p=0.3, force_eval_active=True) layer allows T stochastic forward passes during evaluation so predictive entropy can flag ambiguous samples.'
          }
        ]
      },
      {
        slug: 'preventing-data-leakage-in-time-series',
        title: 'Preventing Forward Data Leakage in Sequential Stock Forecasting',
        category: 'Financial ML',
        status: 'Project note',
        readingTime: '1 min read',
        relatedProject: 'stock-price-prediction',
        summary:
          'Why random train/test splits and global feature scaling invalidate financial backtests, and how strict chronological splits + isolated scalers produce honest directional metrics.',
        sections: [
          {
            heading: '1. Chronological Isolation',
            body: 'All rolling indicators (RSI, MACD, Bollinger Bands, OBV) and normalization scalers must be fit strictly on the historical training window before generating T=30 sliding windows for out-of-sample evaluation.'
          }
        ]
      },
      {
        slug: 'building-autonomous-game-testing-agents',
        title: 'Building Autonomous Game-Testing Agents Over Engine TCP Bridges',
        category: 'Autonomous Agents',
        status: 'Project note',
        readingTime: '1 min read',
        relatedProject: 'gameqa-ai',
        summary:
          'How GameQA AI replaces brittle pixel-scraping bots with a lightweight Godot 4.x TCP bridge, multi-persona fuzzers, spatial bug clustering, and CI/CD exit-code gates.',
        sections: [
          {
            heading: '1. Zero-Lag Engine Telemetry',
            body: 'Streaming internal coordinates, velocity vectors, and collision normals over TCP lets spatial detectors distinguish normal exploration from geometry softlocks and negative-space OOB fallthroughs.'
          }
        ]
      }
    ]
  };

  global.PORTFOLIO_DATA = PORTFOLIO_DATA;
})(window);
