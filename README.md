# 🔍 RAG Document Chat

Chat with your documents using Retrieval-Augmented Generation (RAG). Upload PDFs, Word docs, or text files and ask questions — powered by LangChain, FastAPI, and a React frontend.

![Demo](assets/demo.gif)

## 🚀 Features

- Upload and index multiple documents (PDF, DOCX, TXT)
- Semantic search using vector embeddings (FAISS / ChromaDB)
- Conversational memory — ask follow-up questions
- Source citations with every answer
- Clean React UI with streaming responses

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Python, FastAPI, LangChain |
| Embeddings | OpenAI `text-embedding-ada-002` / HuggingFace |
| Vector Store | FAISS (local) / ChromaDB |
| LLM | OpenAI GPT-4 / Claude (Anthropic) |
| Frontend | React, Vite, TailwindCSS |
| Deployment | Railway (backend) + Vercel (frontend) |

## 📁 Project Structure

```
rag-document-chat/
├── backend/
│   ├── app/
│   │   ├── main.py          # FastAPI entry point
│   │   ├── routes/
│   │   │   ├── upload.py    # Document upload & indexing
│   │   │   └── chat.py      # Chat & retrieval endpoint
│   │   ├── services/
│   │   │   ├── embedder.py  # Embedding logic
│   │   │   ├── retriever.py # Vector store retrieval
│   │   │   └── llm.py       # LLM chain setup
│   │   └── models.py        # Pydantic schemas
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatWindow.jsx
│   │   │   ├── FileUpload.jsx
│   │   │   └── MessageBubble.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── .env.example
└── docker-compose.yml
```

## ⚡ Quick Start

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env      # Add your API keys
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 🔑 Environment Variables

```env
# backend/.env
OPENAI_API_KEY=your_key_here
ANTHROPIC_API_KEY=your_key_here   # optional, for Claude
CHROMA_PERSIST_DIR=./chroma_db
MAX_UPLOAD_SIZE_MB=20
```

## 🧠 How It Works

1. **Upload** — Documents are chunked and embedded into a vector store
2. **Query** — User question is embedded and top-k similar chunks are retrieved
3. **Generate** — LLM generates an answer grounded in retrieved context
4. **Cite** — Response includes source document + page references

## 📊 Architecture

```
User Question
     │
     ▼
[Embedding Model] ──► [Vector Store] ──► [Top-K Chunks]
                                               │
                                               ▼
                                    [LLM + System Prompt]
                                               │
                                               ▼
                                    Answer + Source Citations
```

## 🚢 Deployment

```bash
# Backend → Railway
railway login && railway up

# Frontend → Vercel
vercel --prod
```

## 📄 License

MIT
