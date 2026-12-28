// Only add entries with a source. Omit empty groups and unverified credentials.
window.PORTFOLIO_EVIDENCE = {
  employment: [], // {role, organization, dates, outcome}
  awsCredentials: [], // {title, verificationUrl}
  merged: [
    ['ClickHouse/loom', 2100, 'Batch import with redaction, retention controls and deduplication'],
    ['ClickHouse/loom', 2099, 'Discover and parse local Claude Code and Codex sessions'],
    ['ML4SCI/DeepLense-AI-Scientist', 878, 'Guard against overlapping requests within an agent session'],
    ['ML4SCI/DeepLense-AI-Scientist', 683, 'Redact sensitive URL components from model settings'],
    ['pyrite-wiki/pyrite', 2187, 'Use the CLI test fixture for installation hints'],
    ['pyrite-wiki/pyrite', 2155, 'Skip unreadable configuration directories']
  ],
  certifications: ['Machine Learning Foundation', 'Advanced Python Programming', 'Data Visualization Techniques', 'Associate in IT Foundation Skills (Python)'],
  projects: {
    'lunar-lander-rl': {
      tradeoff: 'A per-frame bonus gives immediate feedback but can reward delaying a landing. Potential differences reward progress. A separate time cost discourages waiting.',
      evidence: 'Three wrapper tests passed locally. FastAPI exposes simulation and training routes. The API rejects missing models and conflicting training jobs.',
      question: 'Can a training reward improve landing without making hovering profitable?',
      hypothesis: 'A change in potential plus a time cost should improve the unmodified return relative to a hover bonus. Wind tests whether the gain survives a change in conditions.',
      reproduce: 'Use a fresh checkout with the saved models. Install the requirements and run the commands below. Evaluation writes new JSON files under models/.',
      commands: 'python -m pip install -r requirements.txt\npython -m unittest discover -s tests -v\npython -m src.evaluate fixed_shaping --episodes 50 --seed 1000 --no-gif\npython -m src.evaluate fixed_shaping --episodes 50 --seed 2000 --wind --no-gif',
      source: 'https://github.com/suryanshxharma/lunar-lander/tree/main/models', label: 'Evaluation files and recordings'
    },
    'gameqa-ai': {
      tradeoff: 'Engine telemetry makes position, speed and collision state directly observable. Each engine needs an adapter, and a threshold that works in one level may flag intentional waiting in another.',
      evidence: 'Four tests passed locally. Two exercise softlock and boundary detection. Two use mock sockets to verify action encoding and telemetry decoding. These checks do not measure detection accuracy in a live game.',
      question: 'Can a test agent flag a blocked path using position history and intended movement?',
      hypothesis: 'Repeated movement commands with no displacement should identify a candidate softlock. An isolated idle frame offers weaker evidence.',
      reproduce: 'Install the package in a virtual environment. The tests use mock telemetry. For the live command, run the Godot test project with its bridge enabled.',
      commands: 'python -m pip install -e .\npython -m unittest discover -s tests -v\ngameqa test --engine godot --steps 300',
      source: 'https://github.com/suryanshxharma/gameqa-ai/tree/main/tests', label: 'Detector and bridge tests'
    },
    'crop-disease-detection': {
      tradeoff: 'ResNet layer 3 keeps a 14 × 14 spatial grid. The transformer can compare distant regions, at the cost of attention over 196 tokens. Repeated dropout passes add inference time.',
      evidence: 'The local PyTorch definition confirms a 256-channel projection, two transformer layers and a 38-class head. The résumé reports validation metrics. The public LeafAI app uses Gemini and does not reproduce those metrics.',
      question: 'How stable is a leaf classification when dropout stays active at inference?',
      hypothesis: 'Ambiguous images may produce more variation across passes. Testing that hypothesis requires labeled examples and a deterministic baseline.',
      reproduce: 'In the demo, vary the number of passes and reveal the illustrative heatmap. Reproducing the training result requires the original split, preprocessing and checkpoint, which are unavailable here.',
      source: 'https://github.com/suryanshxharma/Explainable-AI-based-Crop-Disease-Detection-System-using-Leaf-Image-Analysis', label: 'Related LeafAI application · separate model'
    },
    'gamepad-ai': {
      tradeoff: 'Replaying a deterministic action sequence makes small timing changes measurable. Changes to level geometry or emulator timing limit transfer.',
      evidence: 'Two local agent tests passed for initialization and action selection. These tests do not certify the recorded completion time.',
      reproduce: 'Use the operator lab to toggle one optimization at a time and compare frame counts. The repository tests exercise the controller independently of the portfolio calculator.',
      commands: 'python -m pytest tests/test_agents.py'
    },
    'stock-price-prediction': {
      tradeoff: 'A chronological split preserves the order of observations but leaves fewer independent evaluation periods. Price error and directional accuracy answer different questions.',
      evidence: 'The public project documents the LSTM pipeline. The GRU comparison is from the portfolio table. Its original ticker, dates and per-day predictions are unavailable.',
      reproduce: 'Inspect the nested source directory in the repository. Fit preprocessing on training data only. Compare forecasts on the same dates and report directional accuracy separately from price error.'
    },
    'typewise-growth-agent': {
      tradeoff: 'Separate scoring and drafting steps let a reviewer inspect why a lead was selected. Each additional model call can add latency and cost.',
      evidence: 'The repository separates collection, agent orchestration, SQLite queries and report generation. The simulated demo makes no external requests.',
      reproduce: 'Run the sample pipeline in demo mode, then review the score and suggested response before considering any outreach.',
      commands: 'python -m pip install -r requirements.txt\npython scratch/test_pipeline.py\nstreamlit run app.py'
    },
    'exambro-copilot': {
      evidence: 'The browser quiz checks a fixed answer locally. No learning outcome or live generation benchmark is available.',
      tradeoff: 'A fixed answer key makes feedback predictable. A single item cannot establish mastery across a syllabus.',
      reproduce: 'Open the quiz and try each answer. Compare the explanation with the selected option. Generation and account analytics are outside this private prototype demo.'
    },
    'billflow-wa': {
      tradeoff: 'SQLite keeps a small deployment simple. WhatsApp links avoid a template API call but require the merchant to confirm the send.',
      evidence: 'The repository separates a FastAPI application, SQLAlchemy models, database setup and receipt template. The browser demo uses a sample amount only.',
      reproduce: 'From the whatsapp directory, start the API locally and inspect /docs. Use a sample bill without initiating a payment.',
      commands: 'python -m pip install -r requirements.txt\npython -m uvicorn app.main:app --reload'
    },
    'zen-study-suite': {
      tradeoff: 'A local timer responds immediately. Cross-device state and subscriptions require server-side checks and network access.',
      evidence: 'The private repository separates the React interface from Vercel API handlers. The payment webhook rejects missing signatures and missing server configuration.',
      reproduce: 'Start and pause the focus timer, then try a sound control. The public demo has no account or billing connection.'
    }
  },
  // Per condition: mean return, standard deviation, successful landings out of 50.
  lander: [
    {"id": "baseline", "label": "PPO baseline", "calm": [243.79, 21.16, 50], "wind": [117.86, 128.93, 25]},
    {"id": "fixed_shaping", "label": "PPO · potential", "calm": [264.93, 19.22, 50], "wind": [151.44, 127.66, 27]},
    {"id": "reward_hack", "label": "PPO · hover bonus", "calm": [-122.79, 19.53, 0], "wind": [-166.68, 33.58, 0]},
    {"id": "time_penalty", "label": "PPO · time penalty", "calm": [237.15, 20.74, 50], "wind": [69.95, 120.56, 15]},
    {"id": "dqn_baseline", "label": "DQN baseline", "calm": [179.85, 107.21, 21], "wind": [99.7, 124.14, 10]},
    {"id": "random", "label": "Random", "calm": [-228.89, 119.63, 0], "wind": [-267.02, 125.98, 0]},
  ]
};
