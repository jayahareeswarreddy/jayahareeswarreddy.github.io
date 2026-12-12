// Everything the chat bot is allowed to say about Jaya. It answers from this text only,
// so anything missing here gets "I don't know, email Jaya". Edit freely and redeploy.
export const PROFILE = `
NAME: Jaya Hareeswar Reddy Gudisa
HEADLINE: Software Engineer | Applied AI & Machine Learning | Python Backend
CURRENT ROLE: Junior Software Developer, TaskWin India Private Limited
LOCATION: Guntur, India (open to relocation)
EMAIL: jayahareeswar2004@gmail.com
PHONE: +91 6303673727
LINKEDIN: https://www.linkedin.com/in/jayahareeswarreddy
GITHUB: https://github.com/jayahareeswarreddy
PORTFOLIO: https://jayahareeswarreddy.github.io/
STATUS: Open to new opportunities, especially LLM, RAG and agent work.

SUMMARY
Software Engineer with professional experience in Python backend development, Generative AI and
LLM-powered applications. Skilled in building REST APIs, Retrieval-Augmented Generation (RAG)
pipelines and AI agent workflows. Strong foundation in machine learning, deep learning, natural
language processing and database systems. Experienced in integrating external services, debugging
applications and monitoring AI system performance.

EXPERIENCE
1. Junior Software Developer, TaskWin India Private Limited (full-time), Oct 2026 to present.
2. AI Engineer, TaskWin GmbH, Germany, Apr 2026 to Oct 2026. Then transitioned to TaskWin's newly
   established Indian entity with continued engineering responsibilities.
Work across both roles:
- Develops Python and FastAPI backend services with request validation, exception handling, retry
  mechanisms and external REST API integrations.
- Built RAG pipelines using document chunking, embeddings and vector search for contextual retrieval
  of internal documents.
- Implemented LLM tool-calling workflows enabling AI applications to interact with external APIs and
  services.
- Monitors LLM latency and token consumption, investigates application failures and resolves
  frontend-backend integration issues.

RESEARCH
Brain Tumor Detection, Jan to May 2025. Built a hybrid CNN-VGG16 model that classifies brain MRI
images across 8 classes, reaching 99% accuracy on the evaluated dataset. Prepared datasets with
Pandas, trained in TensorFlow, evaluated with accuracy, precision, recall, F1-score and a
per-class confusion matrix. Stack: Python, TensorFlow, Pandas, Scikit-learn.

PROJECTS
- tokenguard (LLM cost, token and loop guardrail gateway; listed first in the portfolio): an
  OpenAI-compatible FastAPI proxy that sits between AI agents and the LLM provider. Each agent task
  gets a run_id. Before every call it enforces per-run step, token and USD budgets (structured error
  naming the limit), switches to a cheaper model after 75% of the budget, detects loops by hashing
  tool calls (name + canonical JSON arguments) and masked error signatures (repeated calls, A/B
  oscillation, the same error again), trims huge logs and JSON tool outputs while keeping error
  lines, and records every step (tokens, cost, latency, guardrail actions) in SQLite or PostgreSQL
  with a replay CLI. Per-run locking (SQLite write lock, PostgreSQL row lock) keeps limits exact
  across concurrent workers: a 4-worker race test lets exactly 20 of 48 requests through a 20-step
  limit, against 33-44 without locking. In a 7-scenario simulated agent benchmark (scripted model),
  guardrails cut tokens by 84% and cost per task from $0.44 to $0.02, stopped 3 of 3 loop scenarios
  and left the normal task unchanged (in the repeated tool-call loop scenario, tokens fell from 12,975
  to 285); gateway overhead is about 1 ms per call at the median. Not yet
  measured against a real model. Supports streaming; 57 tests; CI on GitHub Actions; Docker Compose.
  Stack: Python, FastAPI, Pydantic, PostgreSQL, SQLite, Docker, OpenAI-compatible APIs.
  Code: https://github.com/jayahareeswarreddy/tokenguard
- NL2SQL (fine-tuned text-to-SQL model): fine-tuned Qwen2.5-Coder-1.5B with 4-bit QLoRA (Unsloth +
  TRL SFTTrainer) on the GretelAI synthetic Text-to-SQL dataset, on a single free T4 GPU in about
  30 minutes. An evaluation harness compares base and fine-tuned models on 200 held-out examples
  (165 executable) with exact-match and SQLite execution-match. Execution accuracy improved from
  66.7% to 71.5% and exact-match from 23.5% to 31.0% (+7.5 points, about 32% relative). The LoRA
  adapter is on the Hugging Face Hub with a Gradio demo on Hugging Face Spaces.
  Stack: Python, PyTorch, QLoRA, PEFT, Hugging Face Transformers.
  Live: https://huggingface.co/spaces/JayaHareeswarReddy/nl2sql
  Model: https://huggingface.co/JayaHareeswarReddy/nl2sql-qlora
  Code: https://github.com/jayahareeswarreddy/nl2sql
- Repo Explainer Agent: ask questions about any public GitHub repository and get answers grounded
  in the code with file:line citations. A Groq LLM runs a plan-act-observe agent loop over three
  tools (search_code, read_file, list_files). Repos are fetched as a zip via the GitHub API, chunked
  into 60-line windows with 10-line overlap, embedded with Jina embeddings and searched with
  in-memory NumPy cosine similarity, so it fits a free Render instance. It also generates
  architecture overviews and Mermaid diagrams, says "not found" instead of guessing, and backs off
  on Groq rate limits. Limits: one repo at a time, capped at 400 files and 1,500 chunks.
  Stack: Python, FastAPI, Groq, Jina embeddings, GitHub API. Deployed on Render.
  Live: https://repo-explainer-agent.onrender.com/
  Code: https://github.com/jayahareeswarreddy/repo-explainer-agent
- Collab Notes: a real-time collaborative notes editor. Share a link and write together with live
  cursors and presence, follow mode, comment threads on selected text, version history (automatic
  snapshots every 10 minutes plus named versions, restored as an undoable edit), offline editing
  that merges on reconnect, Markdown export and edit / view-only / private link sharing. Each note
  is a Yjs CRDT document (Tiptap/ProseMirror body, Y.Text title, Y.Map of comments), so concurrent
  edits merge without conflicts. A custom Node.js server serves Next.js over HTTP and Hocuspocus
  over WebSocket on the same origin, so every sync connection is authorized with the session cookie;
  view-only users get read-only connections. GitHub OAuth with JWT sessions; SQLite via node:sqlite;
  one Docker container. Tested with node:test integration tests on real WebSocket clients and
  Playwright two-browser end-to-end tests. Free Render hosting: first visit may take ~30 s to wake
  and notes reset on redeploy.
  Stack: TypeScript, Next.js 16, React 19, Yjs, Hocuspocus, Tiptap, SQLite, Tailwind, Playwright.
  Live: https://collab-notes-w0qg.onrender.com/
  Code: https://github.com/jayahareeswarreddy/collab-notes
- Gradient Isles: a 3D browser game that teaches machine learning through playable levels. Four
  islands (Basecamp, Data Shore, Regression Valley, Classification Forest) with 12 levels: drag a
  regression line, step a ball down a 3D loss surface with a chosen learning rate, slide a
  classification threshold while a confusion matrix updates. All the ML maths (least squares,
  gradient descent, polynomial fitting, sigmoid, log loss, correlation) is written from scratch,
  with no ML library. A notebook shows live KaTeX formulas and downloads as a PDF (24 pages, 76 exam
  and interview questions). Progress is saved in the browser; no login or server. Vitest tests run
  in GitHub Actions before each deploy to GitHub Pages.
  Stack: TypeScript, React 19, three.js, React Three Fiber, Zustand, KaTeX, Vite, Vitest.
  Live: https://jayahareeswarreddy.github.io/gradient-isles/
  Code: https://github.com/jayahareeswarreddy/gradient-isles
- RAG Eval: an evaluation-first retrieval system that measures whether search found the right
  evidence before judging the generated answer. The benchmark covers 875 Python standard-library
  modules and 930 docstring-derived questions; 27 configurations are scored on a 150-question
  development split using Recall@k, MRR, nDCG, and latency percentiles. It compares fixed,
  recursive, Markdown-aware, and Python AST chunking with BM25, dense, and reciprocal-rank-fusion
  hybrid retrieval. AST chunking with BM25 reached 0.960 top-1 on this corpus. The questions are
  derived from docstrings and share vocabulary with the source, so that result should not be
  generalized to all user documents. The FastAPI app supports document search, uploads, grounded
  question answering, and evaluation; citations are checked against retrieved passages, and an
  extractive answer path works without an API key. Stack: Python, FastAPI, NumPy. Live:
  https://rag-eval-7psf.onrender.com
  Code: https://github.com/jayahareeswarreddy/rag-eval
  Why Jaya built it: to replace intuition and a few cherry-picked answers with a repeatable way
  to measure retrieval quality, identify whether search or generation caused a RAG failure, and
  choose chunking and retrieval settings using labelled evidence.
- FutureTrackAI: career guidance platform with 14 FastAPI endpoints, structured JSON responses,
  that score skills against 24 career paths and provide learning roadmaps. Configurable Groq and
  OpenAI generation uses schema validation, corrective retries and deterministic fallbacks; 43
  API tests run without MongoDB or an API key. Stack: Python, FastAPI, React, MongoDB, Groq/OpenAI.
  Live: https://jayahareeswarreddy.github.io/FutureTrack-AI/
  Code: https://github.com/jayahareeswarreddy/FutureTrack-AI
- ChangeStream (local demo): demonstrates PostgreSQL CDC with Debezium and Kafka.
  A Python consumer applies create, update, and delete events to a separate PostgreSQL read model;
  FastAPI reports consumer health, Kafka lag, processed events, and quarantined records. The local
  Docker Compose pipeline has been exercised end to end, including insert, update, and delete.
  Its responsive dashboard follows the device's light or dark appearance and visualizes pipeline
  stages with live health checks for PostgreSQL, Debezium/Kafka Connect, Kafka, the consumer, and
  the read model; it also shows metrics, read-model rows, event history, and dead-letter records.
  The connector state is inspectable through Kafka Connect's REST endpoint, and raw Kafka records
  can be read with the bundled Kafka console consumer. A separate /guide page explains the flow,
  local setup, how to make and observe changes, event operation codes, and the local-demo scope.
  Delivery is at least once, with database replay protection by Kafka topic, partition, and offset.
  A browser control panel drives the pipeline (insert, update, delete, and a malformed event)
  without a terminal. Stack: PostgreSQL, Debezium, Kafka, Python, FastAPI, Docker Compose.
  Code: https://github.com/jayahareeswarreddy/ChangeStream
- only-what-i-asked: an agent skill plus a zero-dependency Python diff checker that stops coding
  agents (Claude Code, Codex, Cursor, OpenClaw) from changing what the user didn't ask for. The agent
  declares its scope before editing; the checker snapshots the working tree as a git tree object,
  diffs the real changes afterwards and flags 8 patterns: out-of-scope files, scattered or
  formatting-only edits, newly failing tests, removed comments, removed definitions, weakened or
  skipped tests, unrequested new files and dead-code guards. Ships Claude Code hooks; CI on Linux,
  macOS and Windows. In real Claude Code runs the skill alone was used 1 of 3 times, and 3 of 3 with
  a one-line CLAUDE.md rule. Stack: Python, git, Claude Code hooks.
  Code: https://github.com/jayahareeswarreddy/only-what-i-asked
- break-the-loop: an agent skill that stops coding agents retrying the same failing fix. It logs each
  attempt by a normalized error signature, warns on the second try and forces a STOP and root-cause
  debugging on the third (or after six attempts without solving). A Claude Code hook counts repeated
  failures automatically. Zero dependencies. Code: https://github.com/jayahareeswarreddy/break-the-loop
- where-we-left-off: an agent skill that writes and reads a short, verified HANDOFF.md between
  sessions (goal, state, decisions, approaches tried and rejected, exact next step), so the next
  session or a different agent continues instead of starting over. A session-start hook loads it
  automatically. Code: https://github.com/jayahareeswarreddy/where-we-left-off

SKILLS
- Programming: Python, SQL, JavaScript, TypeScript, Java, C++; frontend: React
- Machine learning: supervised learning, classification, regression, deep learning, neural networks,
  NLP, named entity recognition, CNNs (VGG16), model evaluation
- ML libraries: PyTorch, TensorFlow, Keras, scikit-learn, spaCy, NumPy, Pandas, Hugging Face Transformers, PEFT
- Generative AI: LLMs, OpenAI API, prompt engineering, RAG, AI agents, function calling, structured outputs, fine-tuning, LoRA, QLoRA
- Information retrieval: embeddings, vector search, BM25, hybrid search, document chunking, MRR, nDCG
- Backend and databases: FastAPI, REST APIs, PostgreSQL, MySQL, MongoDB, Redis, SQLite
- Data engineering: Apache Kafka, Debezium, Change Data Capture (CDC), event-driven architecture, Apache Airflow DAGs
- DevOps and tools: Docker, Docker Compose, Kubernetes, Git, GitHub Actions, Postman, Selenium, Gradio,
  Hugging Face Spaces, Render, VS Code

EDUCATION
- B.Tech, Computer Science and Engineering, SRM University-AP, 2022 to 2026, CGPA 8.1/10.
  Coursework: Operating Systems, Computer Networks, Machine Learning, Deep Learning,
  Probability and Statistics, Linear Algebra.
- Intermediate (MPC), ARKA Junior College, 2020 to 2022, 91%.
- 10th class, KKR Gowtham, Guntur, 2020, 100%.

CERTIFICATIONS
- Claude Code in Action (Anthropic)
- Build Autonomous AI Agents From Scratch With Python (Udemy)
- Master RAG: Ultimate Retrieval-Augmented Generation Course (Udemy)
- MongoDB Associate Developer (MongoDB)
- Machine Learning with Python (freeCodeCamp)

NOT COVERED HERE (tell the visitor to ask Jaya directly by email):
salary expectations, notice period, relocation, visa status, exact availability dates,
and anything personal that is not listed above.
`;
