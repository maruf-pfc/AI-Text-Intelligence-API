# Project Notes (AI Text Intelligence)

## 1. Architecture Philosophy

The project follows a clean, modular structure:

- `modules/ai` → isolated AI features
- `common/*` → reusable global utilities
- `config/*` → environment, provider configs
- `main.ts` → global pipes, filters, interceptors

Separation ensures scalability and production readiness.

## 2. Request Flow

```txt
Client → API Key Middleware → Logging Middleware
→ Validation Pipe → Controller
→ AiService → tryModels()
→ Groq API → ResponseInterceptor
→ Client
```

## 3. Error Handling Strategy

Handled by:

- DTO validation errors
- LLM invalid JSON → `BadRequestException`
- API key errors → `UnauthorizedException`
- Unknown errors → `500` via Global Exception Filter
- All formatted into:

```json
{
  "status": "error",
  "message": "...",
  "path": "...",
  "timestamp": "..."
}
```

## 4. Response Formatting

Every successful response returns:

```json
{
    success: true,
    data: {...},
    path: "/ai/endpoint",
    timestamp: "..."
}
```

## 5. Logging Strategy

LoggingMiddleware logs:

- Method
- URL
- Status code
- Execution time
- Timestamp
- Masked API key

## 6. AI Reliability Layer

### `tryModels()`

- Tries multiple models in order
- Each model → tries 3 attempts
- Fallback order (Groq supported):

```txt
llama-3.1-8b-instant
mixtral-8x7b-32768
gemma-7b-it
llama3-70b-8192
```

### Why?

- Groq sometimes rate-limits
- Ensures API NEVER fails for users
- Enterprise reliability

## 7. DTOs

All inputs validated with:

```txt
class-validator
class-transformer
```

Prevents malformed inputs before calling AI.
