# AI Text Intelligence — Client (Next.js)

This is the frontend client for the **AI Text Intelligence Platform**, built with:

- **Next.js 16 (App Router)**
- **TailwindCSS**
- **shadcn/ui**
- **Reusable API Client Wrapper**
- **Fully Responsive UI**

The client provides UI panels for all AI tools:

- ✨ Summarizer
- 🕵️ Extractor
- 🏷️ Classifier
- 🌍 Translator
- 🎭 Tone Rewriter

## 🚀 Getting Started

### 1️⃣ Install Dependencies

```bash
pnpm install
# or npm install
# or yarn install
```

## 2️⃣ Configure Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3334
NEXT_PUBLIC_CLIENT_API_KEY=your_frontend_api_key
```

⚠️ Your frontend API key must match `AI_API_KEY` in the server.

## 3️⃣ Start Dev Server

```bash
pnpm dev
```

App runs at:

👉 **[http://localhost:3333](http://localhost:3333)**

## 📂 Project Structure

```txt
app/
 ┣ ai/
 ┃ ┣ summarize/page.tsx
 ┃ ┣ extract/page.tsx
 ┃ ┣ classify/page.tsx
 ┃ ┣ translate/page.tsx
 ┃ ┣ tone/page.tsx
 ┃ ┗ page.tsx (AI Tools Dashboard)
 ┣ layout.tsx
 ┣ globals.css
 ┗ page.tsx
```

## 🔌 API Client

Requests are centralized in:

```txt
lib/api.ts
```

## 📝 License

MIT — free to use, modify, and build on.
