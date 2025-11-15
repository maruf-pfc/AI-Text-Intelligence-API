import { BadRequestException, Injectable } from '@nestjs/common';
import Groq from 'groq-sdk';

@Injectable()
export class AiService {
  private readonly client: Groq;

  constructor() {
    this.client = new Groq({ apiKey: process.env.GROQ_API_KEY });
  }

  private ensureContent(raw: string | null | undefined) {
    if (!raw) {
      throw new BadRequestException('Empty response from LLM');
    }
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

  // ---------------------------
  // SUMMARIZE
  // ---------------------------
  async summarize(text: string) {
    const prompt = `
    Summarize the following text in 3-4 sentences:
    ---
    ${text}
    `;

    const response = await this.client.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        { role: 'system', content: 'You are an expert summarizer.' },
        { role: 'user', content: prompt },
      ],
    });

    const raw = this.ensureContent(response.choices[0].message.content);
    return { summary: raw };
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

Return ONLY valid JSON with this exact shape:
{
  "data": {
    "${fields.join('": "", "')}"
  }
}
  `;

    const messages = [
      {
        role: 'system',
        content:
          'You are a precise data extraction engine. Always return pure JSON.',
      },
      { role: 'user', content: prompt },
    ];

    const raw = await this.retryLLMRequest(messages);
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

Return ONLY JSON with this shape:
{
  "label": "chosen_label",
  "confidence": "0.x"
}
  `;

    const response = await this.client.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content: 'You are a classification engine. Return only JSON.',
        },
        { role: 'user', content: prompt },
      ],
    });

    const raw = this.ensureContent(response.choices[0].message.content);
    return this.parseJson(raw);
  }

  // ---------------------------
  // TRANSLATE
  // ---------------------------
  async translate(text: string, language: string) {
    const prompt = `
Translate the following text into ${language}.

Text:
${text}

Return ONLY JSON like:
{
  "translated": "..."
}
  `;

    const response = await this.client.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content: 'You are a translation engine. Always return JSON.',
        },
        { role: 'user', content: prompt },
      ],
    });

    const raw = this.ensureContent(response.choices[0].message.content);
    return this.parseJson(raw);
  }

  // ---------------------------
  // TONE REWRITE
  // ---------------------------
  async tone(text: string, tone: string) {
    const prompt = `
Rewrite the following text in a ${tone} tone.

Text:
${text}

Return ONLY JSON like:
{
  "rewritten": "..."
}
  `;

    const response = await this.client.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content: 'You are a tone rewriting engine. Always return JSON.',
        },
        { role: 'user', content: prompt },
      ],
    });

    const raw = this.ensureContent(response.choices[0].message.content);
    return this.parseJson(raw);
  }
}
