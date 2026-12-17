export const personalInfo = {
  name: "Swapnil Upadhyay",
  title: "Data Scientist & AI-ML Engineer",
  tagline: "Building Agentic AI workflows, production RAG pipelines, deep learning architectures, and scalable ML systems.",
  bio: "B.Tech Computer Science graduate (2026, CGPA 8.04, GATE 2026 CS Qualified) looking for Data Scientist and AI-ML Engineer roles. Experienced in building machine learning, deep learning (PyTorch), NLP, and Agentic AI workflows — including multi-agent systems with Agno and Groq, a modular RAG pipeline with LangChain and ChromaDB, an unsupervised customer segmentation model on 2,241 records, and low-latency deployed apps using FastAPI, Streamlit, and ONNX Runtime Web. Completed a Software Development Internship (02/2026 – 07/2026) working with React, FastAPI, and Docker Compose. Skilled in Python, SQL, and PostgreSQL. Open to on-site roles in Dehradun, Noida, Gurugram, and Remote opportunities.",
  location: "Uttarakhand, India",
  openToLocations: "Dehradun, Noida, Gurugram & Remote",
  phone: "+91 8958688502",
  email: "swapnilupadhyay4137@gmail.com",
  github: "https://github.com/fireside4137",
  linkedin: "https://www.linkedin.com/in/upadhyay-swapnil/",
  substack: "https://substack.com/@randomexposures",
  resumeUrl: "/Resume.pdf",
  profilePicture: "/profile_picture.jpg",
  status: "Open for Data Scientist, AI-ML Engineer & Remote Roles",
  stats: [
    { label: "GATE 2026 CS Score", value: "367" },
    { label: "12th Board Score", value: "96.6%" },
    { label: "10th Board Score", value: "96.8%" },
    { label: "Graduation CGPA", value: "8.04" }
  ]
};

export const educationList = [
  {
    degree: "Bachelor of Technology in Computer Science and Engineering",
    institution: "THDC Institute of Hydropower Engineering and Technology (THDC-IHET)",
    location: "Tehri Garhwal, Uttarakhand",
    period: "2022 – 2026",
    score: "8.04 CGPA",
    details: "Focus on Data Science, Machine Learning, Database Architecture, and Distributed Systems."
  },
  {
    degree: "Senior Secondary / Intermediate (12th Grade - PCM)",
    institution: "DAV Centenary Public School",
    location: "Haldwani, Uttarakhand",
    period: "Completed 2021",
    score: "96.6% (CBSE Board)",
    details: "Physics, Chemistry, Mathematics & Computer Science specialization."
  },
  {
    degree: "High School (10th Grade)",
    institution: "Sainik School Ghorakhal",
    location: "Nainital, Uttarakhand",
    period: "Completed 2019",
    score: "96.8% (CBSE Board)",
    details: "Premier residential military institution focusing on academic excellence, leadership, and discipline."
  }
];

export const achievements = [
  {
    title: "GATE-2026 (CS) Qualified",
    subtitle: "Graduate Aptitude Test in Engineering",
    detail: "Qualified the national GATE 2026 Computer Science exam with an overall score of 367.",
    badge: "National Exam"
  },
  {
    title: "Inter-Collegiate Football Tournament Runner-Up",
    subtitle: "University Sports Meet",
    detail: "Represented the varsity football team in the University sports meet and secured the runner-up trophy.",
    badge: "Sports Leadership"
  }
];

export const skills = {
  dataScience: [
    "Python", "SQL", "Pandas", "NumPy", "Statsmodels", "SciPy", 
    "Scikit-Learn", "Reinforcement Learning (Q-Learning, SARSA)", "Gymnasium", "OLS Regression", "Hypothesis Testing (t-test, ANOVA)", 
    "A/B Testing & EDA", "Feature Engineering", "Matplotlib / Seaborn", "Tableau"
  ],
  aiBiometrics: [
    "Agentic AI (Agno)", "Multi-Agent Orchestration", "Tool Calling & Persistent Memory",
    "RAG Architecture", "LangChain", "ChromaDB", "SentenceTransformers",
    "Hugging Face (T5)", "LLM APIs (Groq, OpenAI, Anthropic)", "Firecrawl & ElevenLabs",
    "PyTorch (CNN, RNN)", "ONNX Runtime Web (WASM)",
    "Computer Vision (OpenCV, dlib)", "ResNet Embeddings", "Resemblyzer Deep Voice", "NLP (NLTK)"
  ],
  backendDatabase: [
    "FastAPI", "Flask", "Uvicorn", "PostgreSQL", "Row-Level Security (RLS)", "SQLAlchemy", 
    "SQLite (Agent Memory)", "Supabase Vector DB", "SQL (JOINs, GROUP BY, Subqueries)", "bcrypt Security", "Redis", "Celery"
  ],
  frontendDevOps: [
    "Streamlit", "React 18", "Tailwind CSS", "Docker Compose", "Docker (basic)",
    "ONNX Runtime", "Vercel", "Render", "Git / GitHub", "JupyterLab"
  ],
  softSkills: [
    "Writing & Storytelling", "Analytical Problem Solving", "Technical Communication",
    "Team Collaboration", "Sportsmanship & Leadership"
  ]
};

export const projects = [
{
    id: "markit-ai-biometrics",
    title: "MarkIt — AI Powered Biometric Attendance System",
    subtitle: "Dual-Biometric FaceID & Deep Voice Speaker Recognition System",
    category: "AI & Computer Vision",
    featured: true,
    tags: ["Python", "Streamlit", "dlib", "Resemblyzer", "Supabase", "Scikit-Learn", "OpenCV", "bcrypt"],
    shortDescription: "Automated classroom management platform powered by 128-d Computer Vision facial embeddings and 256-d Deep Voice Speaker Verification.",
    metrics: [
      { label: "Face Embedding", value: "128-d Vector" },
      { label: "Voice Embedding", value: "256-d d-vector" },
      { label: "Face Match Cutoff", value: "L2 Norm ≤ 0.6" },
      { label: "Voice Sim Threshold", value: "Cosine ≥ 0.65" }
    ],
    github: null,
    githubPrivateNote: "Private Repository",
    demo: "https://markit-landing-page.vercel.app",
    details: {
      problem: "Traditional classroom attendance leads to proxy sign-ins, manual roll-call time loss, and administrative friction. MarkIt replaces manual check-ins with multi-modal AI biometric verification.",
      keyFindings: [
        "FaceID Pipeline: Extracts 128-d facial vectors using dlib 68-point landmark predictor and deep metric ResNet. Trains a dynamic Linear Support Vector Classifier (SVC) with L2 norm distance verification.",
        "Deep Voice Pipeline: Uses Resemblyzer d-vector neural network encoders to extract 256-d voiceprints. Applies Librosa silence splitting (top_db=30) to parse bulk classroom recordings into phrase utterances.",
        "Cosine Similarity Matching: Evaluates audio utterances against student voiceprints using vector dot-product similarity (threshold ≥ 0.65).",
        "Performance Optimization: Implemented Streamlit's @st.cache_resource memory caching for model loading and SVM fitting, preventing redundant calculations during multi-photo scans."
      ],
      architecture: [
        "Frontend UI built with Streamlit and custom Discord Blurple/Climate CSS styling.",
        "Supabase PostgreSQL Vector DB storing teacher auth, student profiles, and biometric vector embeddings.",
        "Passwordless student authentication flow using webcam stream and face vector classification.",
        "Teacher Management Portal with subject administration, QR share generator (segno), and attendance analytics grids."
      ]
    }
  },
{
    id: "digit-duel-mnist",
    title: "Digit Duel — Real-Time Handwritten Digit Classifier (CNN vs. RNN)",
    subtitle: "PyTorch Spatial vs. Sequential Architecture Benchmark Deployed Client-Side via ONNX WebAssembly",
    category: "Deep Learning & Computer Vision",
    featured: true,
    tags: ["Python", "PyTorch", "ONNX Runtime Web", "WebAssembly", "CNN", "RNN", "JavaScript", "Vercel"],
    shortDescription: "Real-time browser-based MNIST classifier pitting a 3-layer PyTorch CNN (99.22% accuracy) against a 2-layer row-scanning RNN (96.27% accuracy) using ONNX Runtime Web (<4 ms client-side inference, zero cloud cold-starts).",
    metrics: [
      { label: "CNN Test Accuracy", value: "99.22%" },
      { label: "RNN Test Accuracy", value: "96.27%" },
      { label: "ONNX WASM Latency", value: "< 4 ms" },
      { label: "Logit Fix Gain", value: "+11.5% RNN Acc" }
    ],
    github: "https://github.com/fireside4137/Digit_Duel",
    demo: "https://digitduel-web.vercel.app/",
    heatmapImage: "/digitduel/confusion_matrix_cnn.png",
    heatmapTitle: "CNN Confusion Matrix (99.22% Test Accuracy)",
    heatmapAlt: "Confusion matrix for Digit Duel CNN evaluated on the 10,000-image MNIST test set.",
    heatmapDescription: "Confusion matrix of the 3-block ConvNet across 10,000 MNIST test images (Test Loss: 0.0089), paired with Yann LeCun's 20x20 bounding-box aspect scaling and (13.5, 13.5) center-of-mass preprocessing in both Python and browser JavaScript.",
    additionalCharts: [
      {
        src: "/digitduel/confusion_matrix_rnn.png",
        alt: "RNN Confusion Matrix",
        caption: "2-layer sequential RNN confusion matrix achieving 96.27% accuracy (Test Loss: 0.1202) across 28 row-by-row time steps."
      },
      {
        src: "/digitduel/learning_curves_cnn.png",
        alt: "CNN Training Loss Curve",
        caption: "CNN training loss convergence over 10 epochs (~389K parameters)."
      },
      {
        src: "/digitduel/learning_curves_rnn.png",
        alt: "RNN Training Loss Curve",
        caption: "RNN training loss convergence after removing premature sigmoid squashing before CrossEntropyLoss."
      }
    ],
    details: {
      problem: "Deploying PyTorch digit recognizers on standard web canvases often fails in practice (~40% accuracy despite 99% MNIST test scores) due to scale and centering mismatch, while server-hosted inference adds API latency and cold-start costs.",
      keyFindings: [
        "Accidental Sigmoid Trap Debug: Early RNN runs plateaued at ~84.7% accuracy (loss ~1.53) due to applying torch.sigmoid() before nn.CrossEntropyLoss(), saturating gradients before BPTT across 28 time steps. Switching to raw logits jumped RNN accuracy to 96.27% (loss 0.1202).",
        "Architecture Comparison: Benchmarked a ~389K-parameter 3-stage CNN (99.22% accuracy, ~3.2 ms ONNX Web latency) head-to-head against a ~41K-parameter 2-layer RNN (96.27% accuracy, ~2.1 ms ONNX Web latency).",
        "Canvas-to-MNIST Distribution Alignment: Implemented bounding-box cropping, 20x20 aspect-preserving scaling, and center-of-mass translation to (13.5, 13.5) identically in Python and browser JS."
      ],
      architecture: [
        "CNN (src/models/cnn.py): 3x Conv2d + ReLU + MaxPool2d(2,2) blocks (32 -> 64 -> 128 channels) -> Flatten(1152) -> Linear(256) -> Linear(10) raw logits.",
        "RNN (src/models/rnn.py): Treats 28x28 images as 28 sequential 28-px rows -> 2-layer nn.RNN(28, 128, batch_first=True) -> Final hidden state Linear(128, 10).",
        "Zero-Backend Browser Runtime: Exported both models to ONNX binaries (~1.5 MB) and executed locally via ONNX Runtime Web (WebAssembly) hosted on Vercel."
      ]
    }
  },
{
    id: "crux-text-summarizer",
    title: "Crux — AI Text & Dialogue Summarizer API",
    subtitle: "Fine-Tuned Hugging Face T5 Summarization Engine with CPU-Optimized Greedy Inference",
    category: "Generative AI & NLP",
    featured: true,
    tags: ["Python", "FastAPI", "PyTorch", "Hugging Face T5", "Uvicorn", "Pydantic", "Render"],
    shortDescription: "Full-stack abstractive text and dialogue summarization REST API powered by a fine-tuned T5 encoder-decoder model, reducing CPU inference latency by ~75% (30s to 7s) and memory footprint by 50% for cloud deployment.",
    metrics: [
      { label: "Base Model", value: "T5 (6-Layer Enc/Dec)" },
      { label: "CPU Latency Cut", value: "-75% (30s → 7s)" },
      { label: "Memory Footprint", value: "~120 MB (bf16)" },
      { label: "Decoding Mode", value: "Greedy (1 Beam)" }
    ],
    github: "https://github.com/fireside4137/CRUX_TextSummarizer",
    demo: "https://crux-textsummarizer.onrender.com",
    details: {
      problem: "Deploying encoder-decoder transformer models like T5 on free-tier 512 MB RAM CPU containers triggers severe cold-start latency (~30s per summary) and Out-of-Memory (OOM) crashes under multi-beam search and float32 model loading.",
      keyFindings: [
        "75% CPU Latency Reduction: Switched generation from num_beams=4 to fast greedy decoding (num_beams=1, do_sample=False), truncated inputs to 512 tokens without full-length padding, and bounded output lengths (10–100 tokens), dropping CPU inference time from ~30s to ~7s.",
        "Quality Guards under Greedy Search: Added repetition_penalty=1.2 and no_repeat_ngram_size=3 to prevent degenerate token loops common in single-beam decoding.",
        "512 MB Cloud Tier Survival: Implemented thread-safe lazy loading (_model_lock) with bfloat16 precision (~120 MB vs. ~242 MB float32) and torch.set_num_threads(2) to eliminate startup OOM crashes."
      ],
      architecture: [
        "FastAPI + Uvicorn Backend: Sync POST /summarize/ endpoint automatically offloads blocking inference to FastAPI's worker threadpool while keeping GET /health non-blocking.",
        "Dual Model Serving: Loads local fine-tuned weights (./saved_summary_model) when present or automatically pulls fireside4137/Text-Summarizer from Hugging Face Hub.",
        "Input Normalization & UI: Pydantic v2 request validation, HTML/whitespace sanitization, @torch.inference_mode() execution, and a Jinja2 HTML/JS frontend."
      ]
    }
  },
{
    id: "powerpredict-energy-output",
    title: "PowerPredict — Combined Cycle Power Plant Energy Output Predictor",
    subtitle: "ANN Regression Model for Hourly Power Output Forecasting",
    category: "Machine Learning & Energy Systems & ANN",
    featured: true,
    tags: ["Python","PyTorch","Scikit-Learn","Pandas","NumPy","Matplotlib","Streamlit","Joblib","Pytest"],
    shortDescription: "PyTorch ANN predicts net hourly electrical output of a Combined Cycle Power Plant from ambient temperature, vacuum, pressure, and humidity.",
    metrics: [
      { label: "R²", value: "0.9276" },
      { label: "Test RMSE", value: "4.49 MW" },
      { label: "Dataset Size", value: "9,568 samples" },
      { label: "Model", value: "PyTorch MLP (79 params)" }
    ],
    github: "https://github.com/fireside4137/PowerPredict",
    demo: "https://powerpredict-main.streamlit.app/",
    heatmapImage: "/PowerPredict/nn_architecture.png",
    heatmapTitle: "PowerPredict Feedforward Neural Network Architecture",
    heatmapAlt: "Diagram of the PowerPredict neural network with four input features, two six-neuron ReLU hidden layers, and one linear power-output node.",
    heatmapDescription: "Feedforward ANN architecture for predicting power output: four inputs (AT, V, AP, RH), two hidden layers with six ReLU neurons each, and one linear output for PE (MW). The model has 79 trainable parameters and uses mean squared error loss.",
    additionalCharts: [
      { src: "/PowerPredict/Actual_vs_predicted.png", alt: "Actual vs Predicted", caption: "Actual vs. Predicted Power Output" },
      { src: "/PowerPredict/Minimization_of_Loss.png", alt: "Loss Convergence", caption: "Training & Validation Loss Convergence" },
      { src: "/PowerPredict/Distribution_of_residuals.png", alt: "Residual Distribution", caption: "Residual Error Distribution" }
    ],
    details: {
      problem: "Predict the net hourly electrical energy output (PE) of a Combined Cycle Power Plant from four ambient thermodynamic variables (AT, V, AP, RH). Accurate forecasts are essential for grid dispatch, fuel optimization, and operational planning.",
      keyFindings: [
        "PyTorch MLP achieved R² = 0.9276 and RMSE = 4.49 MW on the test set.",
        "Ambient temperature proved to be the dominant factor influencing output.",
        "Model converged within 25 epochs with stable validation loss.",
        "Residuals are zero‑centered and homoscedastic, indicating unbiased predictions."
      ],
      architecture: [
        "Data pipeline – CSV load → StandardScaler (saved with Joblib).",
        "Model – PyTorch nn.Module with 2 hidden layers (6 units each, ReLU).",
        "Training – Adam optimizer (lr = 0.001), MSE loss, batch = 32, early‑stop on validation.",
        "Deployment – Interactive Streamlit UI with sliders, presets, and CSV batch inference."
      ]
    }
  },
{
    id: "cifar10-cnn-classifier",
    title: "CIFAR-10 Image Classification with PyTorch CNN",
    subtitle: "Custom 3-Stage Convolutional Neural Network with Modern Regularization & Overfitting Resolution",
    category: "AI & Computer Vision",
    featured: true,
    tags: ["Python", "PyTorch", "Torchvision", "Streamlit", "Gradio", "Computer Vision", "CNN"],
    shortDescription: "Custom 3-stage hierarchical ConvNet built from scratch in PyTorch for CIFAR-10 classification, featuring an empirical study curing severe overfitting via BatchNorm, Dual-Level Dropout, and Data Augmentation.",
    metrics: [
      { label: "Test Accuracy", value: "74.57%" },
      { label: "Trainable Params", value: "620,810 (~2.37 MB)" },
      { label: "Dataset Size", value: "60,000 RGB (10 Cls)" },
      { label: "Regularization", value: "BN + Dropout (0.25, 0.5)" }
    ],
    github: "https://github.com/fireside4137/cifar10-cnn-from-scratch",
    demo: "https://cifar10-cnn-from-scratch-prototype.streamlit.app/",
    heatmapImage: "/CNN/cnn_architecture.svg",
    heatmapTitle: "Custom 3-Stage CNN Feature Extractor & Classifier Architecture",
    heatmapAlt: "Architectural blueprint of the 3-stage PyTorch CNN featuring Conv2D, BatchNorm, MaxPool, Spatial and Dense Dropout layers.",
    heatmapDescription: "Hierarchical visual feature extractor: 3 consecutive convolutional blocks (32, 64, 128 feature channels with 3x3 kernels and stride 1) accompanied by per-batch normalization and spatial 2D dropout (p=0.25), feeding into a flattened 2,048-dim representation regularized by 50% dense dropout before predicting 10-class CIFAR-10 logits.",
    details: {
      problem: "Visual object classification on the CIFAR-10 benchmark requires capturing complex multi-scale spatial features across low-resolution (32x32) color images. High-capacity deep models quickly memorize pixel noise without regularization, leading to severe generalization divergence where training loss drops to 0.14 while validation loss skyrockets by +53%.",
      keyFindings: [
        "Overfitting Case Study: Baseline model without regularization diverged after epoch 4, memorizing training noise and causing validation loss to jump from 0.7025 to 1.0777 (+53%).",
        "Batch Normalization Stabilization: Added nn.BatchNorm2d after each 2D convolution, normalizing channel activations per mini-batch to eliminate internal covariate shift and smoothen loss curvature.",
        "Dual-Level Dropout Strategy: Deployed nn.Dropout2d(0.25) across spatial feature maps to break inter-channel co-adaptation, and nn.Dropout(0.5) on the 256-unit dense layer which accounts for 84.5% of total parameters.",
        "Monotonic Convergence: Retrained for 25 epochs on Apple Silicon GPU (mps) with dynamic data augmentation (RandomCrop + RandomHorizontalFlip), attaining 74.57% test accuracy with stable validation loss (0.7309)."
      ],
      architecture: [
        "Stage 1 (Low-Level Features): Conv2d(3→32, 3x3, p=1) → BatchNorm2d(32) → ReLU → MaxPool2d(2x2) → Dropout2d(0.25) [16x16x32].",
        "Stage 2 (Mid-Level Textures): Conv2d(32→64, 3x3, p=1) → BatchNorm2d(64) → ReLU → MaxPool2d(2x2) → Dropout2d(0.25) [8x8x64].",
        "Stage 3 (High-Level Semantics): Conv2d(64→128, 3x3, p=1) → BatchNorm2d(128) → ReLU → MaxPool2d(2x2) → Dropout2d(0.25) [4x4x128].",
        "Classification Head: Flatten (2,048 spatial features) → Linear(2048→256) → ReLU → Dropout(0.5) → Linear(256→10) Logits.",
        "Deployment Dual-Stack: Packaged with Streamlit Community Cloud UI for interactive web inference and Gradio for automated public shareable tunnels."
      ]
    }
  },
{
    id: "docquery-rag-pipeline",
    title: "DocQuery — Multi-Provider RAG Ingestion & Synthesis Pipeline",
    subtitle: "End-to-End Modular Retrieval-Augmented Generation Architecture with ChromaDB & Multi-LLM Routing",
    category: "Generative AI & LLM Systems",
    featured: true,
    tags: ["Python", "LangChain", "ChromaDB", "SentenceTransformers", "Scikit-Learn", "OpenAI", "Groq", "Claude", "RAG"],
    shortDescription: "Production-grade modular RAG pipeline indexing multi-domain technical research papers with 384-d dense embeddings, persistent ChromaDB vector storage, cosine ranking, and dynamic multi-provider LLM synthesis (OpenAI, Groq, Claude).",
    metrics: [
      { label: "Vector Dimension", value: "384-d Dense" },
      { label: "Indexed Chunks", value: "320 Chunks" },
      { label: "Embedding Engine", value: "all-MiniLM-L6-v2" },
      { label: "LLM Backends", value: "OpenAI, Groq, Claude" }
    ],
    github: "https://github.com/fireside4137/DocQuery",
    demo: null,
    heatmapImage: "/docquery/docquery_architecture.svg",
    heatmapTitle: "DocQuery Modular RAG Architecture & Synthesis Flow",
    heatmapAlt: "Architectural diagram of DocQuery showing document ingestion, chunking, embedding generation, ChromaDB persistence, cosine ranking, and multi-LLM synthesis.",
    heatmapDescription: "Comprehensive visual schematic of the DocQuery pipeline: ingestion of foundational AI research documents via PyPDFLoader, 500-char semantic chunking with MD5 deduplication hashing, batch generation of 384-dimensional dense vectors using all-MiniLM-L6-v2, persistent ChromaDB HNSW indexing, query-space Scikit-Learn cosine retrieval, and grounded synthesis routed across OpenAI GPT, Groq LPU, and Anthropic Claude.",
    details: {
      problem: "Standard Large Language Models struggle with hallucination, knowledge cutoffs, and inability to cite precise factual evidence from proprietary or technical documents. DocQuery resolves these challenges by building an end-to-end, modular Retrieval-Augmented Generation (RAG) framework capable of ingesting complex AI research corpora, deduplicating semantic segments, maintaining vector persistence, and grounding answers with verifiable citations across multiple interchangeable LLM providers.",
      keyFindings: [
        "Chunk Optimization: Recursive text splitting at 500 characters with 50-character overlap achieved optimal context density without exceeding sub-clause semantic boundaries across transformer architecture literature.",
        "Deterministic Deduplication: Implemented custom MD5 hash generation per document chunk, guaranteeing zero duplicate vector entries upon re-indexing passes.",
        "Dense Embedding Performance: Localized all-MiniLM-L6-v2 embeddings achieved ~15ms batch encoding latency while maintaining high semantic clustering fidelity for domain-specific NLP queries.",
        "Scikit-Learn Cosine Ranking: Decoupled similarity retrieval logic into a dedicated RAGRetriever module, enabling ranked Top-K context extraction with transparent distance scoring.",
        "Multi-LLM Swappable Backends: Integrated OpenAI (GPT-4o/5.4), Groq LPU (Allam-2-7b ultra-low latency inference), and Anthropic (Claude 3.5 Sonnet) into a unified synthesis interface with system-level anti-hallucination constraints."
      ],
      architecture: [
        "Document Ingestion: LangChain PyPDFLoader pipeline ingesting core transformer literature ('Attention Is All You Need', 'RAG Survey') and technical documentation.",
        "Semantic Chunking & Hashing: LangChain RecursiveCharacterTextSplitter with MD5 hex digest chunk identifiers stored in Chroma metadata payloads.",
        "Embedding Pipeline: HuggingFace SentenceTransformers (all-MiniLM-L6-v2) producing 384-dimensional normalized dense vectors.",
        "Persistent Vector Store: ChromaDB persistent client with SQLite metadata engine and HNSW cosine vector index.",
        "Retrieval & Scoring Engine: Scikit-Learn cosine_similarity calculation ranking candidate chunks against user query embeddings.",
        "Multi-Provider Synthesis: Abstracted LLM execution engine supporting ChatOpenAI, ChatGroq, and ChatAnthropic with grounded prompt templates."
      ]
    }
  },
{
    id: "agentic-ai-agno-workflows",
    title: "Agentic AI — Multi-Agent Workflows & Tool-Calling Suite (Agno)",
    subtitle: "Containerized YouTube Analyzer UI, SQLite Persistent Memory, Financial Analyst & Multi-Agent Team",
    category: "Generative AI & Agentic Workflows",
    featured: true,
    tags: ["Python 3.14", "Agno", "Groq", "Streamlit", "SQLite", "Docker", "YFinance", "Firecrawl", "ElevenLabs"],
    shortDescription: "Python 3.14 workspace of autonomous AI agents and a multi-agent Team built with Agno and Groq LLMs, featuring a Dockerized Streamlit YouTube Video Analyzer UI, SQLite persistent memory (agno.db), live financial research, and multimodal audio synthesis.",
    metrics: [
      { label: "Agent Framework", value: "Agno + Groq" },
      { label: "LLM Backends", value: "gpt-oss-120b / qwen3.8" },
      { label: "Agent Modules", value: "5 Autonomous Workflows" },
      { label: "UI Container", value: "Docker + Streamlit" }
    ],
    github: "https://github.com/fireside4137/Agentic_AI",
    demo: null,
    heatmapImage: "/agenticai/agentic_architecture.svg",
    heatmapTitle: "Agno Multi-Agent Architecture & Tool Ecosystem",
    heatmapAlt: "Architectural diagram of the Agentic AI suite showing the Dockerized Streamlit YouTube Analyzer, Agno Team coordinator, SQLite memory, Finance analyst, and Firecrawl/ElevenLabs audio agent.",
    heatmapDescription: "System schematic of the Agentic_AI workspace: a containerized Streamlit frontend (ui.py) caching the YouTubeTools agent (youtube_analyzer.py) on Python 3.14.6, paired with complementary Agno modules for multi-agent Team delegation (team.py), SQLite-persisted user memory (memory.py), financial tool calling (finance.py), and web crawling + ElevenLabs synthesis (agent.py).",
    details: {
      problem: "Single-turn LLM prompts lack live tool access, cross-turn persistent memory, and structured multi-agent delegation—failing on tasks requiring real-time video transcript extraction, up-to-date financial lookups, or coordinated specialist outputs.",
      keyFindings: [
        "Containerized YouTube Video Analyzer (ui.py + youtube_analyzer.py): Built a Streamlit web app backed by Agno's YouTubeTools (youtube-transcript-api) and Groq (openai/gpt-oss-120b), caching the agent via @st.cache_resource and enforcing structured timestamp verification ([start_time, end_time, summary]) to prevent timestamp hallucination.",
        "Multi-Agent Team Orchestration (team.py): Implemented an Agno Team coordinator (Answer & Translation Team) running Groq (qwen/qwen3.8-27b) to route and surface outputs across English, Chinese, and Hindi specialist sub-agents.",
        "Stateful Persistent Memory (memory.py): Connected Agno to SqliteDb(db_file='agno.db') with add_history_to_context=True and update_memory_on_run=True to track conversation history and extract persistent per-user memories.",
        "Autonomous Tool Selection (finance.py & agent.py): Built an investment analyst combining YFinanceTools, DuckDuckGoTools, and WebSearchTools with datetime injection, plus a multimodal composer chaining WebSearchTools, FirecrawlTools, and ElevenLabsTools (eleven_multilingual_v2)."
      ],
      architecture: [
        "Web UI & Caching (ui.py): Streamlit app exposing URL input and spinner execution, caching build_youtube_agent() with @st.cache_resource for fast reruns.",
        "Agent Core (youtube_analyzer.py): Agent(tools=[YouTubeTools()]) using textwrap.dedent step-by-step analytical instructions and Groq gpt-oss-120b.",
        "Multi-Agent & Memory Layers (team.py, memory.py): Team coordination with show_members_responses=True alongside SQLAlchemy-backed SQLite memory persistence (agno.db).",
        "Docker Deployment: Built on python:3.14.6 exposing port 8501 with .dockerignore rules excluding secrets (.env), local venv, and SQLite/audio artifacts."
      ]
    }
  },
{
    id: "telite-lms",
    title: "Telite LMS — Multi-Tenant Learning Platform",
    subtitle: "Enterprise Learning System with PostgreSQL RLS & Celery",
    category: "Full-Stack & Data Architecture",
    featured: true,
    tags: ["Python 3.12", "FastAPI", "PostgreSQL RLS", "SQLAlchemy", "Pandas", "Redis", "Celery", "Docker"],
    shortDescription: "Multi-tenant learning system featuring role-aware access, PostgreSQL Row-Level Security, asynchronous reporting queues, and automated workflows.",
    metrics: [
      { label: "Tenant Isolation", value: "PostgreSQL RLS" },
      { label: "Microservices", value: "6 Docker Containers" },
      { label: "API Endpoints", value: "15+ REST Modules" },
      { label: "Batch Runtime", value: "-60% Latency" }
    ],
    github: null,
    githubPrivateNote: "Proprietary Industry Project (Telite Systems Pvt. Ltd.)",
    demo: null,
    details: {
      problem: "Enterprise training environments require strict tenant data separation, role-based governance across admins and learners, and reliable asynchronous reporting.",
      keyFindings: [
        "Engineered RESTful APIs with FastAPI and SQLAlchemy for an enterprise Learning Management System (LMS) at Telite Systems Pvt. Ltd.",
        "Leveraged Pandas, openpyxl, Celery, and Redis to automate background batch data aggregation, feature reporting, and scheduled user analytics, reducing manual data handling by 60%.",
        "Designed structured relational database schemas utilizing PostgreSQL Row-Level Security (RLS) policies for multi-tenant data isolation.",
        "Orchestrated 6-container Docker Compose microservices for Nginx, FastAPI, PostgreSQL, Redis, Celery Worker, and Celery Beat."
      ],
      architecture: [
        "Backend: FastAPI app with domain context resolution, PyJWT authentication, and HttpOnly cookie security.",
        "Database: PostgreSQL with Alembic migrations and SQLite fallback for local development.",
        "Frontend: React SPA served via Nginx reverse proxy with dynamic Vite API proxying.",
        "Analytics & Reports: Automated Pandas rollups and Redis-backed rate limiting."
      ]
    }
  },
{
    id: "flappybird-dueling-dqn",
    title: "FlappyBird — Deep Q-Network & Dueling DQN Agent",
    subtitle: "Autonomous Gymnasium Reinforcement Learning with Experience Replay & Value-Advantage Decoupling",
    category: "Reinforcement Learning & Decision Science",
    featured: true,
    tags: ["Python", "PyTorch", "Gymnasium", "Deep Q-Learning", "Dueling DQN", "YAML", "Pygame"],
    shortDescription: "End-to-end Deep Reinforcement Learning system training autonomous agents on FlappyBird-v0 (12-D state vector), comparing Standard DQN against Dueling DQN with decoupled State-Value V(s) and Advantage A(s, a) streams.",
    metrics: [
      { label: "Dueling Peak Reward", value: "24.1 (Ep 6.3K)" },
      { label: "Standard DQN Peak", value: "24.7 (Ep 106.7K)" },
      { label: "100-Ep Rolling Avg", value: "3.71 vs 2.62" },
      { label: "State Vector", value: "12-D Continuous" }
    ],
    github: "https://github.com/fireside4137/FlappyBird_Deep_Q_Network",
    demo: null,
    details: {
      problem: "Standard tabular Q-learning cannot scale to continuous 12-dimensional observation spaces in arcade physics environments like FlappyBird-v0, while naive DQN updates often suffer from Q-value overestimation and slow convergence.",
      keyFindings: [
        "16.8x Faster Peak Convergence: Dueling DQN reached a peak episode reward of 24.1 by episode 6,344 (100-episode rolling average 3.71, TD-loss 0.0516), whereas Standard DQN required 106,762 episodes to achieve a comparable 24.7 peak (rolling average 2.62).",
        "Stable Off-Policy Optimization: Combined SmoothL1Loss (Huber loss), target network synchronization every 1,000 steps, 100K-capacity FIFO NumPy replay buffer, and epsilon decay (1.0 -> 0.05 at 0.995 per episode).",
        "Memory-Safe Replay Storage: Stored lightweight NumPy arrays in the replay buffer rather than PyTorch tensors to avoid GPU/MPS memory leaks across 100K+ episodes."
      ],
      architecture: [
        "Standard DQN (dqn.py): Feed-forward network mapping State(12) -> Linear(12, 256) -> ReLU -> Linear(256, 2) Q-values [Idle, Flap].",
        "Dueling DQN (dqn.py): Shared 256-unit trunk splitting into Value stream V(s) and Advantage stream A(s, a), aggregated via Q(s, a) = V(s) + (A(s, a) - mean(A)).",
        "YAML Config & Evaluation: Parameter profiles in parameters.yaml, automatic MPS/CUDA/CPU hardware selection, and headless MP4 gameplay recording via RecordVideo."
      ]
    }
  },
{
    id: "cliff-walking-rl-benchmark",
    title: "Cliff Walking — Q-Learning vs. SARSA Reinforcement Learning Benchmark",
    subtitle: "Empirical Study on On-Policy vs. Off-Policy Temporal Difference Control",
    category: "Reinforcement Learning & Decision Science",
    featured: true,
    tags: ["Python", "Gymnasium", "NumPy", "Matplotlib", "Reinforcement Learning", "OOP", "Pygame"],
    shortDescription: "Comparative benchmark analyzing the safety vs. optimality trade-off between Q-Learning (Off-Policy) and SARSA (On-Policy) on Gymnasium's 4x12 Cliff Walking environment.",
    metrics: [
      { label: "Q-Learning Return", value: "-13 (13 Steps)" },
      { label: "SARSA Return", value: "-17 (17 Steps)" },
      { label: "Benchmark Runs", value: "5 Multi-Seed Runs" },
      { label: "Training Epochs", value: "500 Episodes" }
    ],
    github: "https://github.com/fireside4137/Cliff_Walking_Problem",
    demo: null,
    heatmapImage: "/cliffwalking/path_comparison.png",
    heatmapTitle: "Optimal vs. Safe Trajectory Overlay on CliffWalking-v1",
    heatmapAlt: "Grid map showing Q-Learning taking the 13-step cliff-edge route while SARSA loops around row 0 in 17 steps.",
    heatmapDescription: "Empirical trajectory visualization on the 4x12 grid. Q-Learning (red) commits to the minimum-step ledge route (-13 reward), while SARSA (blue) selects the conservative upper detour (-17 reward) to avoid exploration drops.",
    additionalCharts: [
      { src: "/cliffwalking/learning_curves.png", alt: "Learning Curves", caption: "Smoothed Episodic Return & Cliff Falls Across 5 Multi-Seed Runs" },
      { src: "/cliffwalking/q-learning_policy.png", alt: "Q-Learning Policy Grid", caption: "Q-Learning Vector Field (Greedy Optimality along Row 2 Edge)" },
      { src: "/cliffwalking/sarsa_policy.png", alt: "SARSA Policy Grid", caption: "SARSA Vector Field (Upward Evasion from Cliff States 37-46)" },
      { src: "/cliffwalking/expected_sarsa_policy.png", alt: "Expected SARSA Policy", caption: "Expected SARSA Policy (Variance Reduction via Expectation)" }
    ],
    details: {
      problem: "Evaluate how on-policy vs. off-policy TD control handles catastrophic risk. In a 4x12 grid where stepping into the cliff incurs a -100 penalty, algorithms must decide whether to hazard the minimum-distance edge or route around the hazard.",
      keyFindings: [
        "Q-Learning (Off-Policy) converges to the theoretical optimal path (13 steps, -13 return) by evaluating max Q(S', a), completely ignoring its own ε-greedy exploration risk during training.",
        "SARSA (On-Policy) factors in exploratory stumbles, learning that states adjacent to the cliff have negative expected value. It deliberately settles on a safer 17-step detour route (-17 return).",
        "During 5-seed statistical training, Q-Learning suffered frequent cliff drops (-100 rewards), resulting in high online variance, whereas SARSA stabilized online reward significantly earlier.",
        "Expected SARSA achieved the optimal 13-step path with lower update variance by taking the mathematical expectation over all policy actions instead of sample transitions."
      ],
      architecture: [
        "Modular OOP Architecture: Engineered BaseAgent abstract class with common ε-greedy action selection and Q-table state management.",
        "Vector Field Visualizer: Custom Matplotlib engine plotting directional policy arrows (↑, →, ↓, ←) and agent trajectories.",
        "Multi-Seed Benchmarking: Automated evaluation across 5 independent random seeds with rolling moving average smoothing and standard error bands.",
        "Gymnasium Integration: CLI runner supporting dynamic episode control, custom learning rates (α), discount factors (γ), and optional Pygame rendering."
      ]
    }
  },
{
    id: "imdb-sentiment-rnn",
    title: "IMDB Sentiment Analysis — Leakage-Free TF-IDF & PyTorch RNN",
    subtitle: "Modular NLP Classification Package with Strict Train-Test Isolation, CI & Unit Tests",
    category: "NLP & Machine Learning Engineering",
    featured: true,
    tags: ["Python", "PyTorch", "Scikit-Learn", "TF-IDF", "NLTK", "Pytest", "Mypy", "GitHub Actions"],
    shortDescription: "Production-structured sentiment classification pipeline across 50,000 IMDB movie reviews, fixing TF-IDF data leakage and malformed preprocessing with modular src/ packaging, BCEWithLogitsLoss, early stopping, and full CI.",
    metrics: [
      { label: "Corpus Size", value: "50K Reviews" },
      { label: "Test Accuracy", value: "~85.6%" },
      { label: "Vocabulary Cap", value: "5,000 TF-IDF" },
      { label: "Engineering CI", value: "Pytest + Mypy" }
    ],
    github: "https://github.com/fireside4137/IMDB_Sentiment_Analysis_RNN",
    demo: null,
    details: {
      problem: "Notebook-based NLP prototypes commonly introduce subtle train-test TF-IDF leakage, punctuation-before-HTML stripping bugs, and unstable manual sigmoids paired with binary cross-entropy loss.",
      keyFindings: [
        "Eliminated Data Leakage: Refactored preprocessing so raw reviews undergo 80/20 train-test split strictly prior to fitting TfidfVectorizer(max_features=5000), raising evaluation validity (~85.6% benchmark accuracy).",
        "Ordered Text Normalization: Enforced deterministic cleaning order (HTML tag removal -> punctuation cleaning -> tokenization -> stop-word filtering -> Porter stemming) via NLTK.",
        "Numerical Stability & Early Stopping: Replaced manual sigmoid + BCELoss with raw RNN logits passed directly into nn.BCEWithLogitsLoss() alongside configurable patience-based EarlyStopping."
      ],
      architecture: [
        "Modular Python Package (src/): Decoupled preprocess.py, model.py (many-to-one PyTorch RNN, hidden_size=128), train.py, infer.py, and utils.py.",
        "Artifact Persistence & CLI: Exports trained weights (rnn_model.pt) and fitted vectorizer (tfidf_vectorizer.pkl) for standalone CLI inference (python -m src.infer).",
        "Software Quality Automation: Enforced formatting and type safety via black, isort, flake8, mypy, pre-commit hooks, and pytest coverage in CI."
      ]
    }
  },
{
    id: "ai-personal-assistant",
    title: "AI Personal Assistant — Flask & OpenAI Responses Web App",
    subtitle: "Lightweight Dual-Workflow Assistant for General Q&A and Structured Email Summarization",
    category: "Generative AI & Web Engineering",
    featured: true,
    tags: ["Python", "Flask", "OpenAI API", "Gunicorn", "JavaScript", "HTML/CSS", "python-dotenv"],
    shortDescription: "Lightweight Flask and Gunicorn web application integrating the OpenAI Responses API for interactive Q&A and concise 2–3 sentence email summarization with validated JSON error handling and async vanilla JS UI.",
    metrics: [
      { label: "Backend Stack", value: "Flask + Gunicorn" },
      { label: "LLM Interface", value: "OpenAI Responses" },
      { label: "API Endpoints", value: "POST /ask, /summarize" },
      { label: "Output Limit", value: "512 Max Tokens" }
    ],
    github: "https://github.com/fireside4137/AI_Personal_Assistant",
    demo: null,
    details: {
      problem: "Everyday knowledge tasks like quick technical lookups and digesting lengthy emails benefit from a minimal, fast-loading interface without heavy frontend framework overhead or unhandled API failures.",
      keyFindings: [
        "Unified LLM Helper: Abstracted system prompting, token caps (max_output_tokens=512), and structured HTTP error mapping (400 empty input, 500 config error, 502 upstream OpenAI failure) into generate_response().",
        "Reusable Async Frontend Handler: Built a single attachFormHandler() vanilla JS wrapper managing FormData submissions, loading indicators, button locking, and accessible error display across both forms.",
        "Production-Ready Serving: Configured environment-driven model selection via python-dotenv and multi-worker WSGI serving with Gunicorn."
      ],
      architecture: [
        "Flask Backend (main.py): Exposes GET / UI view plus POST /ask and POST /summarize JSON endpoints.",
        "OpenAI Python SDK: Calls client.responses.create with role-specific system prompts ('personal assistant' and 'expert email assistant').",
        "Frontend (templates/index.html + static/style.css): Clean zero-dependency HTML5, CSS3, and Fetch API client."
      ]
    }
  },
{

    id: "public-health-analytics",
    title: "India Public Health Analytics Pipeline",
    subtitle: "Statistical Modeling & OLS Regression for NFHS-4 Health Indicators",
    category: "Data Science",
    featured: true,
    tags: ["Python", "Pandas", "SciPy", "Statsmodels", "OLS Regression", "ANOVA", "T-Tests", "Seaborn"],
    shortDescription: "Production-grade statistical modeling pipeline analyzing 96 public health indicators across 637 Indian districts from the NFHS-4 dataset.",
    metrics: [
      { label: "OLS Model Fit", value: "R² = 0.5831" },
      { label: "Districts Analyzed", value: "637" },
      { label: "Statistical Tests", value: "t-test, ANOVA, χ²" },
      { label: "Literacy Impact", value: "+25.5% Birth Rate" }
    ],
    github: "https://github.com/fireside4137/India-public-health-analytics",
    demo: null,
    details: {
      problem: "Public health outcomes across India demonstrate substantial regional and socio-economic heterogeneity. The objective was to clean, validate, and run statistical hypothesis testing to evaluate key structural drivers of maternal and child health.",
      keyFindings: [
        "Multiple OLS linear regression (R² = 0.5831, p < 0.0001, VIF < 10) proved 4+ Antenatal Care visits (β = +0.34) and female literacy (β = +0.28) explain 58.3% of institutional birth rate variance.",
        "Independent T-Test (p < 0.001) confirmed districts in the upper female literacy tier achieve 84.2% institutional births vs 58.7% in low literacy districts.",
        "One-Way ANOVA (p < 0.001) revealed Central/Eastern state clusters suffer severe child anaemia (>62%) compared to Southern/Western clusters (<48%).",
        "Data cleaning pipeline with automated domain validation [0, 100%] across 94 numeric indicators."
      ],
      architecture: [
        "Modular class-based Python package (src/preprocessing, src/analysis, src/statistics, src/visualization).",
        "Centralized configuration management via config.py with zero hardcoded paths.",
        "Automated unit testing suite for data cleaning pipelines and statistical calculations.",
        "Exported high-resolution diagnostic charts (Predicted vs Actual fit, residual distribution)."
      ]
    }
  },
{
    id: "smartcart-customer-segmentation",
    title: "SmartCart — E-Commerce Customer Segmentation System",
    subtitle: "Unsupervised Machine Learning & PCA-Driven Behavioral Clustering System",
    category: "Machine Learning & Unsupervised AI",
    featured: true,
    tags: ["Python", "Scikit-Learn", "PCA", "Hierarchical Clustering", "K-Means", "Pandas", "Seaborn", "JupyterLab"],
    shortDescription: "End-to-end unsupervised ML system transforming raw retail transaction data of 2,241 customers into 4 distinct behavioral personas via PCA dimensionality reduction and Hierarchical Clustering.",
    metrics: [
      { label: "Optimal Clusters", value: "K = 4 Segments" },
      { label: "Customer Records", value: "2,241 Rows" },
      { label: "Selected Model", value: "Agglomerative" },
      { label: "Attributes Analyzed", value: "22 Features" }
    ],
    github: "https://github.com/fireside4137/SmartCart",
    demo: null,
    heatmapImage: "/smartcart/correlation_heatmap.png",
    heatmapTitle: "Customer Feature Correlation Heatmap",
    heatmapAlt: "Correlation heatmap of SmartCart customer demographic and purchasing features.",
    heatmapDescription: "Pearson correlation matrix for the engineered customer features used in SmartCart segmentation. The analysis highlights strong positive relationships between income and total spending, as well as catalog purchases and income, while web visits show a negative relationship with income. These patterns informed the PCA reduction and cluster profiling used to identify four distinct customer personas.",
    additionalCharts: [
      {
        src: "/smartcart/pca_3d_projection.png",
        alt: "3D PCA Spatial Projection",
        caption: "3D Principal Component Analysis (PCA) spatial projection reducing multi-dimensional demographic and behavioral features into lower-dimensional space."
      },
      {
        src: "/smartcart/optimal_k_elbow_silhouette.png",
        alt: "Optimal K Evaluation (Elbow vs Silhouette)",
        caption: "Intersection of Elbow Method (WCSS minimization) and Silhouette Analysis confirming K=4 as the optimal cluster count."
      },
      {
        src: "/smartcart/agglomerative_3d_clusters.png",
        alt: "Agglomerative 3D Clusters (Chosen Model)",
        caption: "Hierarchical Agglomerative Clustering (Ward Linkage, K=4) 3D spatial boundaries showing superior cluster separation over K-Means."
      },
      {
        src: "/smartcart/income_vs_spending_clusters.png",
        alt: "Income vs Spending Segmentation",
        caption: "Segmentation mapping Income vs. Total Spending across 4 customer personas: Family Shoppers, High-Income Families, Digital Browsers, and Golden VIPs."
      },
      {
        src: "/smartcart/cluster_distribution.png",
        alt: "Customer Cluster Distribution",
        caption: "Customer population proportion across the 4 identified behavioral clusters."
      },
      {
        src: "/smartcart/kmeans_3d_clusters.png",
        alt: "K-Means 3D Clusters Comparison",
        caption: "Comparative K-Means 3D cluster plot evaluated against Hierarchical Agglomerative clustering."
      }
    ],
    details: {
      problem: "In e-commerce, generic 'one-size-fits-all' marketing strategies cause low conversion rates, customer fatigue, and inflated ad spend. SmartCart automates customer segmentation from 2,241 retail records to deliver targeted, high-ROI marketing strategies tailored to distinct buyer personas.",
      keyFindings: [
        "Identified 4 distinct customer personas using PCA + Hierarchical Clustering: Family Shoppers (Red), High-Income Families (Blue), Digital Browsers (Yellow), and Golden VIP Singles (Green).",
        "Golden Cluster (VIP Singles): High income & spending with the highest marketing campaign response rate — prioritized for white-glove retention and exclusive early access.",
        "Family Shoppers & Digital Browsers: High web visit frequency but low conversion rates — targeted with clearance pricing, bundle deals, and price-drop notifications.",
        "PCA Dimensionality Reduction successfully captured maximum feature variance while eliminating multicollinearity across 22 demographic and purchasing attributes.",
        "Agglomerative Hierarchical Clustering (Ward linkage) outperformed K-Means by establishing significantly clearer cluster boundary separation."
      ],
      architecture: [
        "Data Cleaning & Imputation: Handled missing Income data using column median imputation; filtered demographic outliers (Age > 90).",
        "Feature Engineering: Derived Age (2026 - Year_Birth), Customer_Tenure_Days, Total_Spending (across 6 product categories), and Total_Children (Kidhome + Teenhome).",
        "Pre-processing & Scaling: Consolidated Education and Marital_Status categories; applied StandardScaler normalization to all continuous features.",
        "Dimensionality Reduction: Principal Component Analysis (PCA) used to project high-dimensional features into 2D and 3D space.",
        "Model Evaluation & Tuning: Combined Elbow Method (KneeLocator) and Silhouette Scores to establish K=4, comparing K-Means against Agglomerative Hierarchical Clustering."
      ]
    }
  },
{
    id: "creditwise-loan-prediction",
    title: "CreditWise — Loan Approval Prediction ML Pipeline",
    subtitle: "End-to-End ML Classification Pipeline with Feature Engineering & Model Comparison",
    category: "Machine Learning",
    featured: true,
    tags: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "JupyterLab", "EDA"],
    shortDescription: "End-to-end ML pipeline predicting binary loan approval outcomes from 20 applicant features across 1,001 records — with data cleaning, feature engineering, and 3-model comparative evaluation.",
    metrics: [
      { label: "Best Precision (Naive Bayes)", value: "80.4%" },
      { label: "Best Accuracy (Log. Reg.)", value: "87.0%" },
      { label: "Dataset Size", value: "1,001 Records" },
      { label: "Models Compared", value: "3 Classifiers" }
    ],
    github: "https://github.com/fireside4137/CreditWise",
    demo: null,
    heatmapImage: "/creditwise_heatmap.png",
    heatmapTitle: "Loan Feature Correlation Heatmap",
    heatmapAlt: "Correlation heatmap of engineered loan application features and approval outcomes.",
    heatmapDescription: "Pearson correlation matrix across 28 encoded features after one-hot encoding. It highlights strong positive correlation between Credit_Score² and DTI_Ratio², and negative correlation with loan approval probability.",
    additionalCharts: [
      {
        src: "/LoanApprovalPercentage_piechart.png",
        alt: "Loan Approval Class Imbalance",
        caption: "Target variable distribution showing a ~70/30 class imbalance, emphasizing the need for Precision over Accuracy."
      },
      {
        src: "/Applicant_count_CreditScore_LoanApproval_hue.png",
        alt: "Credit Score vs Loan Approval",
        caption: "Distribution of loan approvals grouped by Credit Score. Higher credit scores strongly correlate with approved loans."
      },
      {
        src: "/Box_plots.png",
        alt: "Feature Distribution Box Plots",
        caption: "Box plots revealing outliers and distribution variance across continuous features prior to standard scaling."
      }
    ],
    details: {
      problem: "Banks and financial institutions process thousands of loan applications daily. Manually reviewing each one is time-consuming and prone to bias. CreditWise automates the loan approval decision using a rigorous end-to-end ML pipeline trained and evaluated on real-world-style applicant data with 20 features.",
      keyFindings: [
        "Naive Bayes achieved the best Precision of 80.4% (primary metric) — minimizing false approvals which carry the highest real-world financial risk.",
        "Logistic Regression achieved the highest Accuracy of 87.0% (Precision: 77.8%, Recall: 80.3%, F1: 79.0%) — strong, interpretable baseline model.",
        "KNN (k=5) underperformed on Precision (62.9%) and Accuracy (76.5%) — highlighting its sensitivity to high-dimensional, mixed feature spaces.",
        "Correlation heatmap analysis revealed Credit_Score and DTI_Ratio as the strongest predictors of loan approval status.",
        "Feature engineering (DTI_Ratio², Credit_Score², log1p(Applicant_Income)) reduced skewness and improved model generalization across classifiers."
      ],
      architecture: [
        "Data Cleaning: Mean imputation for numeric columns and most-frequent (mode) imputation for categorical columns via Scikit-Learn SimpleImputer.",
        "Encoding: Label Encoding for ordinal features (Education_Level, Loan_Approved target) and One-Hot Encoding for nominal categoricals (Employment_Status, Loan_Purpose, Gender, etc.).",
        "Feature Scaling: StandardScaler fit on training set and applied to test set — preventing data leakage.",
        "Feature Engineering: Polynomial (²) and log1p transformations applied to skewed numeric columns post-scaling to improve classifier performance.",
        "Evaluation: All models scored on Precision, Recall, F1 Score, Accuracy, and Confusion Matrix on an 80/20 stratified train-test split (random_state=42)."
      ]
    }
  }
];

export const experiences = [
  {
    role: "Software Development Intern",
    company: "Telite Systems Pvt. Ltd.",
    location: "Tehri Garhwal, Uttarakhand",
    period: "02/2026 – 07/2026",
    type: "Industry Internship",
    bullets: [
      "Fixed card, sidebar, navbar, button, and form layouts on an enterprise Learning Management System (LMS) web app using React, HTML, and CSS, establishing a consistent look and feel across the platform.",
      "Built responsive, mobile-ready layouts with React and CSS ensuring LMS pages seamlessly adapt across varied viewport sizes.",
      "Set up containerized local development environments with Docker Compose and ran the FastAPI backend with Uvicorn, enabling seamless end-to-end testing of UI workflows against live services."
    ],
    skills: ["React", "FastAPI", "Uvicorn", "Docker Compose", "HTML/CSS", "Python"]
  }
];
