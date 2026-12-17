# Swapnil Upadhyay — Personal Portfolio & Data Science Showcase

[![React 18](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite 5](https://img.shields.io/badge/Vite-5.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Python 3.12](https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14.0-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

> A modern, high-performance, responsive personal portfolio website built in a **Notebook Chronology** layout (with dual Light Paper & Dark Obsidian modes) to showcase **Agentic AI workflows**, **Generative AI / RAG pipelines**, **Deep Learning & Reinforcement Learning systems**, **Data Science pipelines**, and **Full-Stack Engineering projects**.

---

## 👨‍💻 About Me

I am a **Computer Science Graduate (B.Tech 2026, CGPA 8.04, GATE 2026 CS Qualified - Score 367)** from **THDC Institute of Hydropower Engineering and Technology (THDC-IHET)** and an alumnus of **Sainik School Ghorakhal (10th: 96.8%)** and **DAV Centenary Public School (12th: 96.6%)**.

My core technical focus lies at the intersection of:
1. **Agentic AI, RAG & NLP Systems:** Autonomous multi-agent workflows (**Agno**, SQLite persistent memory, tool-calling via YFinance/Firecrawl/YouTubeTools/ElevenLabs), modular RAG pipelines (**LangChain**, **ChromaDB**, **SentenceTransformers**), fine-tuned Hugging Face **T5** inference optimization, and LLM APIs (OpenAI, Groq, Anthropic Claude).
2. **Deep Learning, Vision & Biometrics:** PyTorch CNN/RNN architectures, browser-side **ONNX Runtime Web (WebAssembly)** deployments, facial recognition (`dlib` 128-d embeddings + Linear SVM), and deep audio speaker verification (`Resemblyzer` 256-d d-vectors + `Librosa` DSP).
3. **Reinforcement Learning & Decision Systems:** Deep RL (**DQN**, **Dueling DQN**) and tabular TD control (**Q-Learning**, **SARSA**, **Expected SARSA**) on Gymnasium benchmarks.
4. **Data Analytics & Econometric Modeling:** OLS regression, hypothesis testing ($t$-tests, ANOVA, $\chi^2$), PCA dimensionality reduction, and unsupervised clustering.
5. **Backend & Full-Stack Engineering:** **FastAPI**, **Flask**, **React**, **PostgreSQL Row-Level Security (RLS)**, and **Docker Compose**.

---

## 🌟 Featured Projects Highlighted in Portfolio

> Projects with **Live Deployments** are listed first (`LOG-01`–`LOG-05`), followed by repository and research implementations (`LOG-06`–`LOG-15`).

### 🎯 1. MarkIt — AI Powered Biometric Attendance System
* **Domain:** AI, Computer Vision & Deep Voice Biometrics
* **Stack:** Python, Streamlit, dlib, Resemblyzer, Supabase Vector DB, Scikit-Learn, OpenCV, bcrypt
* **Key Achievements:**
  * **FaceID Pipeline:** Extracted 128-d facial feature vectors using dlib's 68-point landmark predictor and ResNet deep metric model, training an on-the-fly Linear SVM classifier with $L_2$ norm distance verification ($\text{threshold} \le 0.6$).
  * **Deep Voice Pipeline:** Utilized Resemblyzer d-vector neural network encoders to extract 256-d speaker voiceprints, matching utterance samples against enrolled templates via cosine similarity ($\text{threshold} \ge 0.65$).
  * Cached heavy biometric models and fitted classifiers with `@st.cache_resource` to eliminate redundant recomputation across multi-photo scans.
* 🚀 **Live Demo Web Application:** [markit-landing-page.vercel.app](https://markit-landing-page.vercel.app)

### ⚔️ 2. Digit Duel — Real-Time Handwritten Digit Classifier (CNN vs. RNN)
* **Domain:** Deep Learning & Computer Vision
* **Stack:** Python, PyTorch, ONNX Runtime Web, WebAssembly, CNN, RNN, JavaScript, Vercel
* **Key Achievements:**
  * Trained and benchmarked a 3-stage PyTorch **CNN (99.22% test accuracy, ~3.2 ms)** head-to-head against a 2-layer row-scanning **RNN (96.27% test accuracy, ~2.1 ms)** on the 10,000-image MNIST test set.
  * Diagnosed and fixed a vanishing-gradient bug caused by wrapping RNN outputs in `torch.sigmoid()` before `nn.CrossEntropyLoss()`, raising RNN test accuracy from **~84.7% to 96.27%**.
  * Implemented LeCun's $20\times 20$ bounding-box scaling and $(13.5, 13.5)$ center-of-mass preprocessing identically in Python and browser JS, running client-side via **ONNX Runtime Web (WASM)** at **< 4 ms** with zero cloud hosting cost.
* 🔗 **GitHub Repository:** [Digit_Duel](https://github.com/fireside4137/Digit_Duel)
* 🚀 **Live Demo:** https://digitduel-web.vercel.app/

### ✂️ 3. Crux — AI Text & Dialogue Summarizer API
* **Domain:** Generative AI & NLP
* **Stack:** Python, FastAPI, PyTorch, Hugging Face T5, Uvicorn, Pydantic, Render
* **Key Achievements:**
  * Built and deployed an abstractive text/dialogue summarization REST API using a fine-tuned 6-layer **T5** encoder-decoder model (local weights or Hugging Face Hub `fireside4137/Text-Summarizer`).
  * Reduced CPU inference latency by **~75% (30s $\to$ 7s)** by switching from beam search (`num_beams=4`) to greedy decoding (`num_beams=1`, `do_sample=False`), bounding output lengths (`10–100` tokens), and guarding quality with `repetition_penalty=1.2` and `no_repeat_ngram_size=3`.
  * Eliminated OOM crashes on 512 MB cloud tiers via thread-safe lazy loading and `bfloat16` weights (~120 MB footprint).
* 🔗 **GitHub Repository:** [CRUX_TextSummarizer](https://github.com/fireside4137/CRUX_TextSummarizer)
* 🚀 **Live Demo:** https://crux-textsummarizer.onrender.com

### 🚀 4. PowerPredict — ANN Regression for Power Plant Energy Output
* **Domain:** Machine Learning & Energy Systems & ANN
* **Stack:** Python, PyTorch, Scikit-Learn, Pandas, NumPy, Matplotlib, Streamlit, Joblib, Pytest
* **Key Achievements:**
  * Predicts net hourly electrical output of a Combined Cycle Power Plant from four ambient variables with $R^2 = 0.9276$.
  * PyTorch MLP model (79 parameters) converges in 25 epochs, achieving RMSE = 4.49 MW.
  * Deployed via Streamlit UI with interactive sliders and batch CSV inference.
* 🔗 **GitHub Repository:** [PowerPredict](https://github.com/fireside4137/PowerPredict)
* 🚀 **Live Demo:** https://powerpredict-main.streamlit.app/

### 🖼️ 5. CIFAR-10 Image Classification with PyTorch CNN
* **Domain:** AI & Computer Vision
* **Stack:** Python, PyTorch, Torchvision, Streamlit, Gradio, Matplotlib, NumPy
* **Key Achievements:**
  * Implemented a custom 3-stage hierarchical ConvNet from scratch with 620,810 trainable parameters (~2.37 MB) on the CIFAR-10 benchmark.
  * Resolved baseline overfitting (+53% validation loss divergence) using `BatchNorm2d`, dual-level dropout (`Dropout2d(0.25)` + `Dropout(0.5)`), and dynamic data augmentation (`RandomCrop`, `RandomHorizontalFlip`).
  * Attained **74.57% test accuracy** with monotonic validation loss convergence (0.7309) across 25 epochs.
* 🔗 **GitHub Repository:** [cifar10-cnn-from-scratch](https://github.com/fireside4137/cifar10-cnn-from-scratch)
* 🚀 **Live Demo:** https://cifar10-cnn-from-scratch-prototype.streamlit.app/

### ⚡ 6. DocQuery — Multi-Provider RAG Ingestion & Synthesis Pipeline
* **Domain:** Generative AI & LLM Systems
* **Stack:** Python, LangChain, ChromaDB, SentenceTransformers, Scikit-Learn, OpenAI GPT, Groq LPU, Anthropic Claude
* **Key Achievements:**
  * Built an end-to-end modular RAG pipeline loading research PDFs with `PyPDFLoader` and splitting into **320 unique chunks** (`chunk_size=500`, `chunk_overlap=50`) with MD5 deduplication IDs.
  * Generated 384-d dense embeddings with `all-MiniLM-L6-v2` stored in persistent **ChromaDB**, retrieving top-$K$ chunks via Scikit-Learn cosine similarity with configurable score thresholds.
  * Integrated a unified synthesis interface across **OpenAI**, **Groq (`allam-2-7b`)**, and **Anthropic Claude** models.
* 🔗 **GitHub Repository:** [DocQuery](https://github.com/fireside4137/DocQuery)

### 🤖 7. Agentic AI — Multi-Agent Workflows & Tool-Calling Suite (Agno)
* **Domain:** Generative AI & Agentic Workflows
* **Stack:** Python 3.14, Agno, Groq (`openai/gpt-oss-120b`, `qwen/qwen3.8-27b`), Streamlit, SQLite (`agno.db`), Docker, `YFinanceTools`, `YouTubeTools`, `FirecrawlTools`, `ElevenLabsTools`
* **Key Achievements:**
  * **YouTube Video Analyzer App (`youtube_analyzer.py` + `ui.py` + `Dockerfile`):** Containerized Streamlit app (`python:3.14.6`) caching an Agno `YouTubeTools` agent (`@st.cache_resource`) to extract transcripts, verify timestamps against captions, and produce structured breakdowns.
  * **Multi-Agent Team & Persistent Memory (`team.py` + `memory.py`):** Coordinated a Groq-backed `Team` router delegating across English, Chinese, and Hindi sub-agents alongside SQLite (`SqliteDb`) conversation/user memory tracking.
  * **Financial & Multimodal Tool Agents (`finance.py` + `agent.py`):** Built an investment analyst using `YFinanceTools`, `DuckDuckGoTools`, and `WebSearchTools`, plus a web-crawling audio composer integrating `FirecrawlTools` and `ElevenLabsTools`.
* 🔗 **GitHub Repository:** [Agentic_AI](https://github.com/fireside4137/Agentic_AI)

### 🏢 8. Telite LMS — Multi-Tenant Learning Platform
* **Domain:** Full-Stack & Data Architecture (Software Development Internship @ Telite Systems Pvt. Ltd.)
* **Stack:** Python 3.12, FastAPI, PostgreSQL RLS, SQLAlchemy, Pandas, Redis, Celery, Docker
* **Key Achievements:**
  * Engineered backend REST APIs and asynchronous batch data reporting pipelines for an enterprise Learning Management System (LMS).
  * Reduced batch report generation latency by **60%** using Celery task queues and Redis caching, and implemented PostgreSQL Row-Level Security (RLS) for multi-tenant isolation.

### 🐦 9. FlappyBird — Deep Q-Network & Dueling DQN Agent
* **Domain:** Reinforcement Learning & Decision Science
* **Stack:** Python, PyTorch, Gymnasium, Deep Q-Learning, Dueling DQN, YAML, Pygame
* **Key Achievements:**
  * Built and compared **Standard DQN** and **Dueling DQN** (separating State-Value $V(s)$ and Advantage $A(s, a)$ streams via $Q(s,a) = V(s) + (A(s,a) - \text{mean}(A))$) on `FlappyBird-v0` (12-D state vector).
  * **Dueling DQN** reached a **24.1** peak reward by episode 6,344 (100-episode rolling average **3.71**), converging ~16.8× faster than Standard DQN (peak 24.7 at episode 106,762; rolling average **2.62**).
  * Combined Huber loss (`SmoothL1Loss`), target network syncing, NumPy-backed FIFO replay memory (100K transitions), YAML hyperparameter profiles, and headless MP4 evaluation recording.
* 🔗 **GitHub Repository:** [FlappyBird_Deep_Q_Network](https://github.com/fireside4137/FlappyBird_Deep_Q_Network)

### 🧗 10. Cliff Walking — Q-Learning vs. SARSA Reinforcement Learning Benchmark
* **Domain:** Reinforcement Learning & Decision Science
* **Stack:** Python, Farama Gymnasium, NumPy, Matplotlib, OOP Architecture, Pygame
* **Key Achievements:**
  * Implemented and benchmarked **Q-Learning (Off-Policy)**, **SARSA (On-Policy)**, and **Expected SARSA** on Gymnasium's $4 \times 12$ `CliffWalking-v1` grid.
  * Quantified the Optimality vs. Safety trade-off across 5 independent 500-episode seeds: Q-Learning follows the risky cliff-edge (13 steps, $-13$ return) while SARSA learns the safer upper detour (17 steps, $-17$ return).
* 🔗 **GitHub Repository:** [Cliff_Walking_Problem](https://github.com/fireside4137/Cliff_Walking_Problem)

### 🎬 11. IMDB Sentiment Analysis — Leakage-Free TF-IDF & PyTorch RNN
* **Domain:** NLP & Machine Learning Engineering
* **Stack:** Python, PyTorch, Scikit-Learn, TF-IDF, NLTK, Pytest, Mypy, GitHub Actions
* **Key Achievements:**
  * Refactored a 50,000-review sentiment classification notebook into a modular `src/` Python package achieving **~85.6% test accuracy**.
  * Eliminated train-test TF-IDF leakage by enforcing an 80/20 raw-text split strictly before fitting `TfidfVectorizer(max_features=5000)`, and paired raw RNN logits with `nn.BCEWithLogitsLoss()` and patience-based early stopping.
  * Automated engineering quality checks with `pytest`, `black`, `isort`, `flake8`, `mypy`, and pre-commit hooks.
* 🔗 **GitHub Repository:** [IMDB_Sentiment_Analysis_RNN](https://github.com/fireside4137/IMDB_Sentiment_Analysis_RNN)

### 🤖 12. AI Personal Assistant — Flask & OpenAI Responses Web App
* **Domain:** Generative AI & Web Engineering
* **Stack:** Python, Flask, OpenAI API, Gunicorn, JavaScript, HTML/CSS, `python-dotenv`
* **Key Achievements:**
  * Built a lightweight Flask + Gunicorn web application integrating OpenAI's `responses.create` API with `POST /ask` (general Q&A) and `POST /summarize` (concise 2–3 sentence email summaries) capped at 512 output tokens.
  * Implemented structured HTTP/JSON validation and error handling (`400`/`500`/`502`) paired with an async Vanilla JS (`fetch` + `FormData`) frontend.
* 🔗 **GitHub Repository:** [AI_Personal_Assistant](https://github.com/fireside4137/AI_Personal_Assistant)

### 📊 13. India Public Health Analytics Pipeline
* **Domain:** Data Science & Econometrics
* **Stack:** Python 3.10+, Pandas, SciPy, Statsmodels, Seaborn
* **Key Achievements:**
  * Analyzed **96 public health indicators across 637 Indian districts** (NFHS-4 dataset) with OLS linear regression ($R^2 = 0.5831, p < 0.0001, \text{VIF} < 10$), independent $t$-tests (+25.5% hospital births in high female-literacy districts), and ANOVA.
* 🔗 **GitHub Repository:** [India-public-health-analytics](https://github.com/fireside4137/India-public-health-analytics)

### 🛒 14. SmartCart — E-Commerce Customer Segmentation System
* **Domain:** Machine Learning & Unsupervised AI
* **Stack:** Python 3.8+, Scikit-Learn (PCA, Agglomerative Clustering, K-Means), Pandas, Seaborn, Matplotlib, JupyterLab
* **Key Achievements:**
  * Segmented **2,241 customer records** (22 attributes) using PCA (3D spatial projection), Elbow Method (`KneeLocator`), and Silhouette Score converging at $K = 4$.
  * Selected **Agglomerative Hierarchical Clustering (Ward linkage)** over K-Means for cleaner boundary separation, profiling 4 actionable buyer personas (*Golden VIP Singles*, *High-Income Families*, *Family Shoppers*, *Digital Browsers*).
* 🔗 **GitHub Repository:** [SmartCart](https://github.com/fireside4137/SmartCart)

### 💳 15. CreditWise — Loan Approval Prediction ML Pipeline
* **Domain:** Machine Learning & Financial Risk Modeling
* **Stack:** Python, Scikit-Learn, Pandas, NumPy, Seaborn, Matplotlib, JupyterLab
* **Key Achievements:**
  * Trained and compared **Logistic Regression (87.0% Accuracy)**, **Gaussian Naive Bayes (80.4% Precision)**, and **KNN ($k=5$)** on 1,001 applicant records with polynomial ($DTI\_Ratio^2$, $Credit\_Score^2$) and $\log1p$ engineered features.
* 🔗 **GitHub Repository:** [CreditWise](https://github.com/fireside4137/CreditWise)

---

## 🛠️ Portfolio Website Tech Stack & Architecture

This portfolio website was designed from scratch emphasizing clean editorial readability, scientific clarity, and fast performance.

* **Core Framework:** React 18 (Vite 5)
* **Styling:** Tailwind CSS 3.4 (Dual Light `paper` + Dark `obsidian` Notebook Chronology theme with `sage` accents, persisted in `localStorage`)
* **Typography:** `Newsreader` (Serif), `Plus Jakarta Sans` (Sans), `JetBrains Mono` (Monospace)
* **Icons & Visuals:** Lucide React Icons + inline Matplotlib/SVG case study figures
* **Form & Mail Handling:** FormSubmit API (Direct AJAX delivery to Gmail)

### 📐 Project Folder Layout
```text
portfolio-website/
├── public/                         # Static assets (Resume.pdf, profile_picture.jpg, football photos, CreditWise charts)
│   ├── CNN/                        # Custom 3-stage CNN architecture SVG
│   ├── agenticai/                  # Agno multi-agent & tool-calling architecture SVG schematic
│   ├── PowerPredict/               # PowerPredict loss curves, residuals & NN architecture diagram
│   ├── cliffwalking/               # Cliff Walking RL policy vectors, trajectories & learning curves
│   ├── digitduel/                  # Digit Duel CNN & RNN confusion matrices & training curves
│   ├── docquery/                   # DocQuery modular RAG architecture SVG schematic
│   └── smartcart/                  # SmartCart EDA, Elbow/Silhouette & PCA 3D cluster visualizations
├── src/
│   ├── main.jsx                    # React DOM entrypoint
│   ├── App.jsx                     # Main application layout & Light/Dark theme state wrapper
│   ├── index.css                   # Tailwind directives & base typography styles
│   ├── data/
│   │   └── portfolioData.js        # Single source of truth for bio, skills, experience & 15 projects
│   ├── hooks/
│   │   └── useAccessibleDialog.js  # Accessible focus-trap & Escape handler for modals
│   └── components/
│       ├── Navbar.jsx              # Responsive header with theme toggle, social links (GitHub, LinkedIn, Substack) & nav
│       ├── Hero.jsx                # Headline, bio, credentials strip, avatar, Substack/social & resume actions
│       ├── Projects.jsx            # Chronological research log cards (`LOG-01`..`LOG-15`) with inline figures
│       ├── ProjectModal.jsx        # Deep-dive case study modal with metrics & diagnostic charts
│       ├── Skills.jsx              # Categorized 4-quadrant technical stack ledger + Soft Skills & Substack card
│       ├── SubstackIcon.jsx        # Reusable Substack SVG brand icon component
│       ├── Experience.jsx          # Work experience, education & achievements timeline
│       ├── FootballPhotosModal.jsx # Image lightbox carousel for sports achievements
│       ├── ResumeModal.jsx         # Inline PDF resume viewer popup
│       ├── Contact.jsx             # Direct FormSubmit email form & social links
│       └── Footer.jsx              # Copyright & quick links footer
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## ⚡ Local Setup & Installation

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/fireside4137/portfolio-website.git
   cd portfolio-website
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Start Local Development Server:**
   ```bash
   npm run dev
   ```
   Navigate to `http://localhost:3000` in your browser.

4. **Build for Production:**
   ```bash
   npm run build
   ```

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for details.

---
**Created by Swapnil Upadhyay** • [LinkedIn](https://www.linkedin.com/in/upadhyay-swapnil/) • [GitHub](https://github.com/fireside4137) • [Substack](https://substack.com/@randomexposures) • [Email](mailto:swapnilupadhyay4137@gmail.com)
