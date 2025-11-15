# AI Text Intelligence — Fullstack LLM Platform

Modern AI-powered text intelligence system built using **NestJS**, **Next.js 16**, **GROQ LLM**, **ShadCN**, and **TailwindCSS**.

![Demo](./assets/demo.png)

This project includes:

- 🔥 **AI Backend API** (Summarize, Extract, Classify, Translate, Tone Rewrite)
- ⚡ **Multi-Model Fallback Engine** (llama-3.1 → mixtral → gemma → llama3-70b)
- 🔒 **Secure API Key Middleware**
- 📄 **Swagger API Documentation**
- ⚙ **Rate Limiting (Throttler)**
- 🎨 **Frontend Client UI** with Shadcn + Tailwind
- 🐳 **Docker Support (client + server + compose)**

## 📁 Project Structure

```txt
ai-text-intelligence/
┣ server/         # NestJS backend API
┣ client/         # Next.js frontend UI
┣ docker-compose.yml
┣ LICENSE
┗ README.md
```

## 🚀 Features

### **Tools**

```ts
const tools = [
  { title: "Summarize Text", path: "/ai/summarize" },
  { title: "Extract Fields", path: "/ai/extract" },
  { title: "Classify Text", path: "/ai/classify" },
  { title: "Translate Text", path: "/ai/translate" },
  { title: "Tone Rewrite", path: "/ai/tone" },
];
```

### **Backend**

- NestJS modules architecture
- GROQ SDK integration
- Fallback LLM model chain
- Global exception filter
- Response interceptor
- Swagger documentation
- Rate limiting (30 req/min)
- API Key protection
- CORS enabled for frontend
- DTO validation & pipes

### **Frontend**

- Next.js 16 App Router
- Fully responsive UI
- ShadCN + TailwindCSS
- Reusable API client
- Pages for all tools (summarize, extract, classify...)
- Loading states + error boundaries

## Project Demos

### Summarize Text

![Summarize Text](./assets/summarize.png)

### Extract Fields

![Extract Fields](./assets/extract.png)

### Classify Text

![Classify Text](./assets/classify.png)

### Translate Text

![Translate Text](./assets/classify.png)

### Tone Rewrite

![Tone Rewrite](./assets/tone-rewrite.png)

## 🐳 Docker Setup

Run full system:

```bash
docker compose up --build
```

Frontend → [http://localhost:3333](http://localhost:3333)
Backend → [http://localhost:3334/api](http://localhost:3334/api) (swagger)

## 🔑 Environment Variables

### **Server (.env)**

```txt
GROQ_API_KEY=xxxx
AI_API_KEY=xxxx
PORT=3334
```

### **Client (.env.local)**

```txt
NEXT_PUBLIC_API_URL=http://localhost:3334
NEXT_PUBLIC_AI_API_KEY=xxxx
```

## 📦 Production Build

### **Server**

```bash
pnpm --filter server build
pnpm --filter server start:prod
```

### **Client**

```bash
pnpm --filter client build
pnpm --filter client start
```

## 📘 API Documentation (Swagger)

Once server is running:

📄 **Swagger UI:**
👉 [http://localhost:3334/api](http://localhost:3334/api)

## 🤝 Author

**Md. Maruf Sarker**
Software Engineer • Fullstack Developer
