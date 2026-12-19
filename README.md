# Jaya Hareeswar Reddy Gudisa

I build AI agents, document retrieval systems and backend services. My [AI engineering portfolio](https://jayahareeswarreddy.github.io/ai.html) walks through 12 projects, including the design decisions, benchmarks and limitations behind each one.

[Explore the AI portfolio](https://jayahareeswarreddy.github.io/ai.html) · [Play the arcade homepage](https://jayahareeswarreddy.github.io/) · [Download my résumé](https://jayahareeswarreddy.github.io/resume.pdf)

## Three engineering questions

| Question | What I measured | Evidence |
| --- | --- | --- |
| Can an agent stop wasting tokens without interrupting normal work? | **TokenGuard** reduced token use by **84.1%** across seven scripted scenarios. The normal task still completed in five steps using 991 tokens. | [Benchmark report](https://github.com/jayahareeswarreddy/tokenguard/blob/main/benchmarks/results/results.md) |
| Does splitting Python code at function and class boundaries improve search? | **RAG Eval** ranked the right passage first for **144 of 150** development questions, up from 129 with fixed windows. Both runs used BM25 and a 512-character target. | [Results for 27 configurations](https://github.com/jayahareeswarreddy/rag-eval/blob/main/backend/data/grid_results.json) |
| How much can fine-tuning improve a small SQL model? | **NL2SQL** produced **15 more exact matches** after QLoRA fine-tuning, rising from 47 to 62 on 200 held-out questions. Execution agreement rose from 66.7% to 71.5% on 165 executable examples. | [Model card](https://github.com/jayahareeswarreddy/nl2sql/blob/main/MODEL_CARD.md) |

## Explore the portfolio

In [Projects](https://jayahareeswarreddy.github.io/ai.html#projects), open **Case study** and select any step in the architecture diagram to see what it does. Each project links to its repository, demo or model where available.

- **Data and collaboration** — ChangeStream and Collab Notes
- **Developer tools** — Repo Explainer Agent, only-what-i-asked, break-the-loop and where-we-left-off
- **Education and research** — Gradient Isles, FutureTrackAI and Brain Tumor Detection

[Skills](https://jayahareeswarreddy.github.io/ai.html#skills) links each skill group to a project. [Experience](https://jayahareeswarreddy.github.io/ai.html#experience) covers my work across both TaskWin entities, followed by [education and research](https://jayahareeswarreddy.github.io/ai.html#education) and [certifications](https://jayahareeswarreddy.github.io/ai.html#certifications).

**Ask Jaya AI** answers questions about my work using a [curated profile](worker/src/profile.js). Try asking “How does TokenGuard detect a loop?” The [Cloudflare Worker](worker/src/index.js) sends questions to Groq and keeps the model API key on the server. Questions may be logged, so please leave out confidential information.

## Run locally

Both editions use HTML, CSS and vanilla JavaScript with no frontend build step. GitHub Pages serves the static files.

```bash
git clone https://github.com/jayahareeswarreddy/jayahareeswarreddy.github.io.git
cd jayahareeswarreddy.github.io
python -m http.server 8000 --bind 127.0.0.1
```

| Edition | Local preview | Source |
| --- | --- | --- |
| AI engineering | [Open AI portfolio](http://127.0.0.1:8000/ai.html) | [ai.html](ai.html) |
| Arcade homepage | [Open arcade portfolio](http://127.0.0.1:8000/) | [index.html](index.html) |

The arcade edition remains the homepage so existing links keep working. [arcade.html](arcade.html) is a second copy for visitors who bookmarked that address.

Port 8000 is allowed by the deployed chat service. Opening the AI page directly from disk switches the assistant to local keyword search. The contact form uses Web3Forms and sends real messages even during local previews.

## Contact

[LinkedIn](https://www.linkedin.com/in/jayahareeswarreddy/) · [GitHub](https://github.com/jayahareeswarreddy) · [Send a message](https://jayahareeswarreddy.github.io/ai.html#contact)
