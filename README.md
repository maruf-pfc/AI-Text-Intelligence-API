

# 📘 API Documentation (Swagger)

Swagger UI is available at:

👉 **[http://localhost:3334/api](http://localhost:3334/api)**

To enable Swagger, install:

```bash
pnpm add @nestjs/swagger swagger-ui-express
```

Then update `main.ts`:

```ts
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";

const config = new DocumentBuilder()
  .setTitle("AI Text Intelligence API")
  .setDescription("API documentation for AI text tools")
  .setVersion("1.0")
  .addBearerAuth()
  .addApiKey(
    {
      type: "apiKey",
      name: "ai-text-intelligence-api-key",
      in: "header",
    },
    "apiKey"
  )
  .build();

const document = SwaggerModule.createDocument(app, config);
SwaggerModule.setup("api", app, document);
```

# 📚 API Endpoints

## **POST /ai/summarize**

Summarizes text in 3-4 sentences.

### Request

```json
{
  "text": "Some long content..."
}
```

### Response

```json
{
  "data": {
    "summary": "..."
  }
}
```

## **POST /ai/extract**

Extracts structured fields.

### Request

```json
{
  "text": "Rahim bought an iPhone for 120000 BDT",
  "fields": ["name", "product", "price"]
}
```

### Response

```json
{
  "data": {
    "name": "Rahim",
    "product": "iPhone",
    "price": "120000 BDT"
  }
}
```

## **POST /ai/classify**

Classifies text.

### Request

```json
{
  "text": "I am very upset",
  "labels": ["positive", "negative", "neutral"]
}
```

### Response

```json
{
  "data": {
    "label": "negative",
    "confidence": "0.92"
  }
}
```

## **POST /ai/translate**

```json
{
  "text": "Hello",
  "language": "Bangla"
}
```

## **POST /ai/tone**

```json
{
  "text": "Hey what's up?",
  "tone": "professional"
}
```

# 🧪 Testing

```bash
pnpm test
```

Includes:

✔ Unit tests
✔ Controller tests
✔ Service tests with Groq mock

# 📝 License

MIT

```

# ✅ 3. *LinkedIn Post* — Announcement

Here is a polished LinkedIn post about your completed project:

### **🚀 Just built a complete AI Text Intelligence Platform (Backend + Frontend) — using NestJS + Next.js + Groq! 🔥**

After several days of designing, coding, testing, and refining, I’m excited to share my latest project:

## **🧠 AI Text Intelligence — A full-stack AI-powered text processing suite**

This platform includes:

✨ **Summarizer**
🕵️ **JSON Extractor (LLM-powered structured data extraction)**
🏷️ **Sentiment & label classifier**
🌍 **Translator**
🎭 **Tone Rewriter**

## **🔧 Tech Stack**

### **Backend — NestJS**
- NestJS 11
- Groq LLM API (Llama 3.1 models)
- Model fallback + retry logic
- Request validation (DTOs)
- Global exception filter
- Response interceptor
- API key middleware
- Full Swagger documentation
- Jest unit tests + mocks

### **Frontend — Next.js 16**
- App Router
- TailwindCSS + shadcn/ui
- Fully responsive UI
- API client wrapper
- Clean route structure for each AI tool

## **🔥 Key Features I Learned & Implemented**
- Production-grade API architecture
- Robust error handling
- Smart fallback models (Llama → Mixtral → Gemma → Llama3-70B)
- Secure API key flow between frontend & backend
- Custom middleware + global response formatting
- Next.js route-based UI tool pages

## **🎯 Goal**

This project helped me master:

- AI API integration
- Clean backend architecture
- Building reusable UI components
- Crafting a full-stack developer-level AI tool

If you want the GitHub repo, documentation, or want me to walk you through the architecture — feel free to ask! 😊

#AI #NestJS #NextJS #Groq #FullStackDevelopment #LLM #OpenSource #WebDevelopment

If you'd like:
✅ GitHub repo template
✅ Preview images for LinkedIn
✅ Project logo
Just ask!
```
