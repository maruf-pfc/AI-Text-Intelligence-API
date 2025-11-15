import { BadRequestException, Injectable } from '@nestjs/common';
import Groq from 'groq-sdk';

@Injectable()
export class AiService {
  private readonly client: Groq;

  constructor() {
    this.client = new Groq({ apiKey: process.env.GROQ_API_KEY });
  }

  // ---------------------------
  // UTILITIES
  // ---------------------------
  private ensureContent(raw: string | null | undefined) {
    if (!raw) throw new BadRequestException('Empty response from LLM');
    return raw.replace(/```json|```/g, '').trim();
  }

  private parseJson(raw: string) {
    try {
      return JSON.parse(raw);
    } catch (_) {
      throw new BadRequestException('Invalid JSON returned by LLM');
    }
  }

  private async retryLLMRequest(messages: any[], retries = 3): Promise<string> {
    let lastError: unknown = null;

    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        const response = await this.client.chat.completions.create({
          model: 'llama-3.1-8b-instant',
          messages,
        });

        const raw = response.choices[0].message.content;
        if (!raw) throw new Error('Empty response');

        return raw.replace(/```json|```/g, '').trim();
      } catch (error) {
        lastError = error;
        console.log(`LLM Retry Attempt ${attempt} Failed`);
      }
    }

    throw new Error(
      `LLM failed after ${retries} attempts: ${
        lastError instanceof Error ? lastError.message : String(lastError)
      }`,
    );
  }

  private async tryModels(
    messages: any[],
    models: string[],
    retries = 3,
  ): Promise<string> {
    let lastError: unknown = null;

    for (const model of models) {
      console.log(`Attempting model: ${model}`);

      for (let attempt = 1; attempt <= retries; attempt++) {
        try {
          const response = await this.client.chat.completions.create({
            model,
            messages,
          });

          const raw = response.choices[0].message.content;
          if (!raw) throw new Error('Empty response');

          return raw.replace(/```json|```/g, '').trim();
        } catch (error) {
          lastError = error;
          console.log(`Model ${model}, Attempt ${attempt} Failed`);
        }
      }

      console.log(`Model ${model} failed. Trying next model...`);
    }

    throw new Error(
      `All models failed (${models.join(', ')}): ${
        lastError instanceof Error ? lastError.message : String(lastError)
      }`,
    );
  }

  // Fallback model list used in every endpoint
  private readonly fallbackModels = [
    'llama-3.1-8b-instant', // Primary
    'mixtral-8x7b-32768', // Fallback 1
    'gemma-7b-it', // Fallback 2
    'llama3-70b-8192', // Fallback 3 (strong model)
  ];

  // ---------------------------
  // SUMMARIZE (fallback-enabled)
  // ---------------------------
  async summarize(text: string) {
    const prompt = `
Summarize the following text in 3-4 sentences:
---
${text}
    `;

    const messages = [
      {
        role: 'system',
        content: 'You are an expert summarizer. Return only JSON if asked.',
      },
      { role: 'user', content: prompt },
    ];

    const raw = await this.tryModels(messages, this.fallbackModels);
    const cleaned = this.ensureContent(raw);
    return { summary: cleaned };
  }

  // ---------------------------
  // EXTRACT
  // ---------------------------
  async extract(text: string, fields: string[]) {
    const prompt = `
Extract the following fields from the text:

Fields: ${fields.join(', ')}

Text:
${text}

Return ONLY valid JSON:
{
  "data": {
    "${fields.join('": "", "')}"
  }
}
    `;

    const messages = [
      {
        role: 'system',
        content: 'You extract JSON precisely. Return pure JSON only.',
      },
      { role: 'user', content: prompt },
    ];

    const raw = await this.tryModels(messages, this.fallbackModels);
    return this.parseJson(raw);
  }

  // ---------------------------
  // CLASSIFY
  // ---------------------------
  async classify(text: string, labels: string[]) {
    const prompt = `
Classify the text into one of these labels:
${labels.join(', ')}

Text:
${text}

Return ONLY JSON:
{
  "label": "chosen_label",
  "confidence": "0.x"
}
    `;

    const messages = [
      {
        role: 'system',
        content: 'You classify text with high accuracy. Return JSON only.',
      },
      { role: 'user', content: prompt },
    ];

    const raw = await this.tryModels(messages, this.fallbackModels);
    const cleaned = this.ensureContent(raw);
    return this.parseJson(cleaned);
  }

  // ---------------------------
  // TRANSLATE
  // ---------------------------
  async translate(text: string, language: string) {
    const prompt = `
Translate the following text into ${language}.
Text: ${text}

Return ONLY JSON:
{
  "translated": "..."
}
    `;

    const messages = [
      {
        role: 'system',
        content: 'You translate text accurately. Return JSON only.',
      },
      { role: 'user', content: prompt },
    ];

    const raw = await this.tryModels(messages, this.fallbackModels);
    const cleaned = this.ensureContent(raw);
    return this.parseJson(cleaned);
  }

  // ---------------------------
  // TONE REWRITE
  // ---------------------------
  async tone(text: string, tone: string) {
    const prompt = `
Rewrite this text in a ${tone} tone:

${text}

Return ONLY JSON:
{
  "rewritten": "..."
}
    `;

    const messages = [
      {
        role: 'system',
        content: 'You rewrite tone precisely. Return JSON only.',
      },
      { role: 'user', content: prompt },
    ];

    const raw = await this.tryModels(messages, this.fallbackModels);
    const cleaned = this.ensureContent(raw);
    return this.parseJson(cleaned);
  }
}
