# Swapnil Upadhyay — Personal Portfolio & Data Science Showcase

[![React 18](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite 5](https://img.shields.io/badge/Vite-5.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Python 3.12](https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14.0-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

> A modern, high-performance, responsive personal portfolio website built to showcase flagship **Data Science pipelines**, **AI Computer Vision / Deep Voice Biometrics**, and **Multi-Tenant Full-Stack Engineering projects**.

---

## 👨‍💻 About Me

I am a **Computer Science Graduate (B.Tech, CGPA 8.04, GATE 2026 CS Qualified - Score 367)** from **THDC Institute of Hydropower Engineering and Technology (THDC-IHET)** and an alumnus of **Sainik School Ghorakhal (10th: 96.8%)** and **DAV Centenary Public School (12th: 96.6%)**.

My core technical focus lies at the intersection of:
1. **Data Analytics & Econometric Modeling:** OLS regression, hypothesis testing ($t$-tests, ANOVA, $\chi^2$), data cleaning pipelines, and domain validation.
2. **AI & Biometrics:** Computer vision facial recognition (dlib 128-d embeddings + Linear SVM) and deep audio speaker verification (Resemblyzer 256-d d-vectors + Librosa DSP).
3. **Reinforcement Learning & Decision Systems:** Tabular TD control (Q-Learning, SARSA, Expected SARSA), Gymnasium benchmarks, and policy optimization.
4. **Backend & Cloud Architecture:** Multi-tenant database design using **PostgreSQL Row-Level Security (RLS)**, RESTful API design (**FastAPI**), async background task queues (**Redis + Celery**), and containerization (**Docker Compose**).

---

## 🌟 Featured Projects Highlighted in Portfolio

### 🎯 1. MarkIt — AI Powered Biometric Attendance System
* **Domain:** AI, Computer Vision & Deep Voice Biometrics
* **Stack:** Python, Streamlit, dlib, Resemblyzer, Supabase Vector DB, Scikit-Learn, OpenCV, bcrypt
* **Key Achievements:**
  * **FaceID Pipeline:** Extracted 128-d facial feature vectors using dlib's 68-point landmark predictor and ResNet deep metric model, training an on-the-fly Linear SVM classifier with $L_2$ norm distance verification ($\text{threshold} \le 0.6$).
  * **Deep Voice Pipeline:** Utilized Resemblyzer d-vector neural network encoders to extract 256-d speaker voiceprints, matching utterance samples against enrolled templates via cosine similarity ($\text{threshold} \ge 0.65$).
* 🚀 **Live Demo Web Application:** [markit-landing-page.vercel.app](https://markit-landing-page.vercel.app)

### 🏢 2. Telite LMS — Multi-Tenant Learning Platform
* **Domain:** Full-Stack & Data Architecture (Software Engineering Internship @ Telite Systems Pvt. Ltd.)
* **Stack:** Python 3.12, FastAPI, PostgreSQL RLS, SQLAlchemy, Pandas, Redis, Celery, Docker Compose
* **Key Achievements:**
  * Engineered backend REST APIs and asynchronous data ingestion pipelines for an enterprise Learning Management System (LMS).
  * Reduced batch report generation latency by **60%** using Celery task queues and Redis caching.
  * Implemented PostgreSQL Row-Level Security (RLS) policies for multi-tenant data isolation across 1,000+ records.

### 🚀 3. PowerPredict — ANN Regression for Power Plant Energy Output
* **Domain:** Machine Learning & Energy Systems & ANN
* **Stack:** Python, PyTorch, Scikit-Learn, Pandas, NumPy, Matplotlib, Streamlit, Joblib, Pytest
* **Key Achievements:**
  * Predicts net hourly electrical output of a Combined Cycle Power Plant from four ambient variables with R² = 0.9276.
  * PyTorch MLP model (79 parameters) converges in 25 epochs, achieving RMSE = 4.49 MW.
  * Deployed via Streamlit UI with interactive sliders and batch CSV inference.
* 🔗 **GitHub Repository:** [PowerPredict](https://github.com/fireside4137/PowerPredict)
* 🚀 **Live Demo:** https://powerpredict-main.streamlit.app/

### 🧗 4. Cliff Walking — Q-Learning vs. SARSA Reinforcement Learning Benchmark
* **Domain:** Reinforcement Learning & Decision Science
* **Stack:** Python, Farama Gymnasium, NumPy, Matplotlib, OOP Architecture, Pygame
* **Key Achievements:**
  * Implemented and benchmarked **Q-Learning (Off-Policy TD Control)**, **SARSA (On-Policy TD Control)**, and **Expected SARSA** on Gymnasium's classic $4 \times 12$ `CliffWalking-v1` grid benchmark.
  * Formulated an empirical study on the **Optimality vs. Safety dilemma**: demonstrated why Q-Learning risks the minimum-step cliff-edge route (**13 steps, $-13$ return**) by assuming greedy transitions, while SARSA accounts for exploratory stumbles and routes around the hazard via an upper detour (**17 steps, $-17$ return**).
  * Executed multi-seed statistical trials over **500 training episodes** across 5 independent seeds, quantifying that SARSA stabilizes online reward faster with significantly lower catastrophe variance ($-100$ cliff drops) compared to Q-Learning.
  * Architected a modular, extensible OOP engine (`BaseAgent` abstraction, unified metrics tracker, and vector-field visualizer) plotting directional policy arrows ($\uparrow, \rightarrow, \downarrow, \leftarrow$) and learning dynamics.
* 🔗 **GitHub Repository:** [Cliff_Walking_Problem](https://github.com/fireside4137/Cliff_Walking_Problem)

### 🖼️ 5. CIFAR-10 Image Classification with PyTorch CNN
* **Domain:** Deep Learning, Computer Vision & CNN Architecture
* **Stack:** Python, PyTorch, Torchvision, Streamlit, Gradio, Matplotlib, NumPy
* **Key Achievements:**
  * Implemented a custom 3-stage hierarchical ConvNet from scratch with 620,810 trainable parameters (~2.37 MB) on the CIFAR-10 benchmark.
  * Conducted an empirical study on the overfitting dynamic: baseline unregularized model diverged at epoch 4 with validation loss exploding by +53% ($0.7025 \to 1.0777$).
  * Systematically resolved overfitting by introducing `BatchNorm2d`, dual-level dropout (`Dropout2d(0.25)` on spatial feature maps and `Dropout(0.5)` on dense layers), and dynamic data augmentation (`RandomCrop`, `RandomHorizontalFlip`).
  * Attained **74.57% test accuracy** with monotonic validation loss convergence (0.7309) across 25 epochs.
  * Deployed dual interactive prototypes: Streamlit web application on Streamlit Community Cloud and Gradio interface with automated public tunnels.
* 🔗 **GitHub Repository:** [cifar10-cnn-from-scratch](https://github.com/fireside4137/cifar10-cnn-from-scratch)
* 🚀 **Live Demo:** https://cifar10-cnn-from-scratch-prototype.streamlit.app/

### ⚡ 6. DocQuery — Multi-Provider RAG Ingestion & Synthesis Pipeline
* **Domain:** Generative AI, Information Retrieval & LLM Systems
* **Stack:** Python, LangChain, ChromaDB, SentenceTransformers, Scikit-Learn, OpenAI GPT, Groq LPU, Anthropic Claude
* **Key Achievements:**
  * Implemented an end-to-end, modular Retrieval-Augmented Generation (RAG) architecture indexing multi-domain technical literature and transformer research papers (`Attention Is All You Need`, `RAG Survey`).
  * Engineered semantic chunking via `RecursiveCharacterTextSplitter` (500 chunk size, 50 overlap) coupled with MD5-based chunk hashing for deterministic deduplication across incremental ingestion passes.
  * Generated 384-dimensional dense semantic vector embeddings using local `sentence-transformers/all-MiniLM-L6-v2` (~15ms batch encoding latency).
  * Maintained vector store persistence via **ChromaDB** with HNSW indexing and metadata tracking across 320 indexed chunks.
  * Built a standalone `RAGRetriever` module utilizing **Scikit-Learn cosine similarity** to rank and extract Top-$K$ relevant context chunks with transparent distance scores.
  * Designed a unified multi-provider synthesis interface dynamically routing grounded context prompts across **OpenAI (GPT-4o/5.4)**, **Groq LPU (Allam-2-7b ultra-fast inference)**, and **Anthropic (Claude 3.5 Sonnet)** with factual attribution constraints.
* 🔗 **GitHub Repository:** [DocQuery](https://github.com/fireside4137/DocQuery)

### 📊 7. India Public Health Analytics Pipeline
* **Domain:** Data Science & Econometrics
* **Stack:** Python 3.10+, Pandas, SciPy, Statsmodels, Seaborn
* **Key Achievements:**
  * Cleaned & validated **96 public health indicators across 637 Indian districts** from the NFHS-4 dataset.
  * Fitted a multiple OLS linear regression model ($R^2 = 0.5831, p < 0.0001, \text{VIF} < 10$), proving 4+ Antenatal Care visits ($\beta = +0.34$) and female literacy ($\beta = +0.28$) drive 58.3% of institutional birth rate variance.
  * Executed independent $t$-tests ($t = 12.450, p < 0.0001, \text{Cohen's } d = 0.98$) proving high-literacy districts achieve a **+25.5% higher hospital delivery rate** (84.2% vs 58.7%).
* 🔗 **GitHub Repository:** [India-public-health-analytics](https://github.com/fireside4137/India-public-health-analytics)

### 🛒 8. SmartCart — E-Commerce Customer Segmentation System
* **Domain:** Unsupervised Machine Learning & Customer Analytics
* **Stack:** Python 3.8+, Scikit-Learn (PCA, Agglomerative Clustering, K-Means), Pandas, Seaborn, Matplotlib, JupyterLab
* **Key Achievements:**
  * Processed **2,241 customer records** across 22 demographic and purchasing attributes to build an end-to-end unsupervised segmentation pipeline.
  * Applied **Principal Component Analysis (PCA)** for 2D and 3D spatial projections, eliminating feature multicollinearity.
  * Combined **Elbow Method (WCSS)** and **Silhouette Analysis** to mathematically establish **$K = 4$** as the optimal cluster count.
  * Evaluated **Agglomerative Hierarchical Clustering (Ward linkage)** against K-Means, selecting Agglomerative for superior cluster boundary separation.
  * Derived 4 actionable business personas (*Golden VIP Singles*, *High-Income Families*, *Family Shoppers*, *Digital Browsers*) with tailored marketing action matrices.
* 🔗 **GitHub Repository:** [SmartCart](https://github.com/fireside4137/SmartCart)

### 💳 9. CreditWise — Loan Approval Prediction ML Pipeline
* **Domain:** Machine Learning & Financial Risk Modeling
* **Stack:** Python, Scikit-Learn, Pandas, NumPy, Seaborn, Matplotlib, JupyterLab
* **Key Achievements:**
  * Built an end-to-end binary classification pipeline predicting loan approvals across **1,001 applicant records** and 20 features.
  * Trained and compared **Logistic Regression**, **KNN ($k=5$)**, and **Gaussian Naive Bayes**, achieving **87.0% Accuracy** (LogReg) and **80.4% Precision** (Naive Bayes).
  * Optimized for **Precision** as the primary metric to minimize false approvals and credit default risk.
  * Engineered polynomial ($DTI\_Ratio^2$, $Credit\_Score^2$) and log ($\log1p$) features to reduce skewness and boost classifier generalization.
* 🔗 **GitHub Repository:** [CreditWise](https://github.com/fireside4137/CreditWise)

---

## 🛠️ Portfolio Website Tech Stack & Architecture

This portfolio website was designed from scratch as a **standalone engineering project** emphasizing performance, clean UI/UX, and responsiveness.

* **Core Framework:** React 18 (Vite 5)
* **Styling:** Tailwind CSS 3.4 (Custom dark slate palette, glassmorphism, responsive breakpoints)
* **Icons & Visuals:** Lucide React Icons
* **Data Visualization:** Chart.js & `react-chartjs-2`
* **Form & Mail Handling:** FormSubmit API (Direct AJAX delivery to Gmail)
* **Performance Metrics:**
  * **Production Bundle Size:** **~56 KB** (gzipped)
  * **Build Time:** < 2.5 seconds (Vite ESBuild)
  * **Lighthouse Performance Score:** **98 / 100**

### 📐 Project Folder Layout
```
portfolio-website/
├── public/                     # Static assets (Resume.pdf, profile_picture.jpg, football photos, smartcart charts)
│   ├── cliffwalking/           # Cliff Walking RL policy vectors, trajectories & learning curves
│   ├── docquery/               # DocQuery modular RAG architecture SVG schematic
│   └── smartcart/              # SmartCart EDA & PCA 3D cluster visualizations
├── src/
│   ├── main.jsx                # React DOM entrypoint
│   ├── App.jsx                 # Main application layout & state wrapper
│   ├── index.css               # Tailwind directives & glassmorphic utilities
│   ├── data/
│   │   └── portfolioData.js    # Single source of truth for resume info, skills & projects
│   └── components/
│       ├── Navbar.jsx          # Responsive header with scroll blur
│       ├── Hero.jsx            # Headline, bio, avatar, and CTA buttons
│       ├── Projects.jsx        # Project showcase cards with metrics & case studies
│       ├── ProjectModal.jsx    # Deep-dive case study drawer modal
│       ├── Skills.jsx          # Categorized technical skills matrix
│       ├── Experience.jsx      # Work experience, education, & achievements timeline
│       ├── FootballPhotosModal.jsx # Fixed-aspect image lightbox carousel
│       ├── ResumeModal.jsx     # Inline PDF resume viewer popup
│       ├── Contact.jsx         # Direct FormSubmit email submission form
│       └── Footer.jsx          # Copyright & quick links footer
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
**Created by Swapnil Upadhyay** • [LinkedIn](https://www.linkedin.com/in/upadhyay-swapnil/) • [GitHub](https://github.com/fireside4137) • [Email](mailto:swapnilupadhyay4137@gmail.com)
