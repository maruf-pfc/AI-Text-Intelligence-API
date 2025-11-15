# AI Text Intelligence (NestJS + Groq + Enterprise Architecture)

A fully production-ready AI backend built with **NestJS**, featuring:

- AI-powered endpoints (summarize, extract, classify, translate, tone)
- Multi-model fallback (LLaMA → Mixtral → Gemma → LLaMA-70B)
- Retry system for LLM failures
- Global exception handler
- Global response formatter
- Global validation pipe
- API key authentication middleware
- Logging middleware
- Full modular folder structure
- DTO validation
- Unit tests with mocked services

## 🚀 Features

### ✔ AI Endpoints

| Endpoint             | Description                       |
| -------------------- | --------------------------------- |
| `POST /ai/summarize` | Summarize text                    |
| `POST /ai/extract`   | Extract structured JSON from text |
| `POST /ai/classify`  | Text classification               |
| `POST /ai/translate` | Translation                       |
| `POST /ai/tone`      | Rewrite tone                      |

### ✔ Production Enhancements

- Retry mechanism (3 tries)
- Multi-model fallback
- Global error filter
- Response interceptor
- Logging middleware
- API key security layer
- DTO validation

## 📁 Project Structure

```txt
src/
┣ common/
┃ ┣ filters/
┃ ┃ ┗ http-exception.filter.ts
┃ ┣ interceptors/
┃ ┃ ┗ response.interceptor.ts
┃ ┗ middleware/
┃   ┣ api-key.middleware.ts
┃   ┗ logging.middleware.ts
┣ config/
┣ modules/
┃ ┗ ai/
┃   ┣ dto/
┃   ┣ ai.controller.ts
┃   ┣ ai.service.ts
┃   ┗ ai.module.ts
┣ main.ts

```

## 🔐 API Key

Every request must include:

```txt
ai-text-intelligence-api-key: YOUR_API_KEY
```

Store key in `.env`:

```txt
AI_API_KEY=supersecret123
GROQ_API_KEY=your_groq_key
```

## 🧪 Testing

- Controller tests use **mocked AiService**
- Service tests use **mocked Groq client**

Run tests:

```bash
pnpm run test
```

## ⚙️ Environment Setup

Install dependencies:

```bash
pnpm install
```

Run server:

```bash
pnpm run start:dev
```

Server runs at:

```txt
http://localhost:3333
```

## 🧠 Notes

See [docs/README.md](../docs/README.md) for all internal concepts, architecture notes, flow charts, and comments.
