import { Injectable } from '@nestjs/common';
import Groq from 'groq-sdk';

@Injectable()
export class AiService {
  private readonly client: Groq;

  constructor() {
    this.client = new Groq({ apiKey: process.env.GROQ_API_KEY });
  }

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

    const summary = response.choices[0].message.content;

    return { summary };
  }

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

    const response = await this.client.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content:
            'You are a precise data extraction engine. Always return pure JSON.',
        },
        { role: 'user', content: prompt },
      ],
    });

    let raw = response.choices[0].message.content;
    if (!raw) {
      return { error: 'No response content', raw: null };
    }

    // Fix formatting issues if AI returns code blocks
    raw = raw.replace(/```json|```/g, '');

    try {
      return JSON.parse(raw);
    } catch (err) {
      return {
        error: 'Failed to parse JSON',
        raw,
      };
    }
  }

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

    let raw = response.choices[0].message.content;
    if (!raw) {
      return { error: 'No response content', raw: null };
    }

    raw = raw.replace(/```json|```/g, '');

    try {
      return JSON.parse(raw);
    } catch (error) {
      return {
        error: 'Failed to parse JSON',
        raw,
      };
    }
  }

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

    let raw = response.choices[0].message.content;
    if (!raw) {
      return { error: 'No response content', raw: null };
    }

    raw = raw.replace(/```json|```/g, '');

    try {
      return JSON.parse(raw);
    } catch (err) {
      return { error: 'Failed to parse JSON', raw };
    }
  }

  // Common tones:

  // "professional"
  // "friendly"
  // "casual"
  // "aggressive"
  // "motivational"
  // "marketing"
  // "short_form"
  // "long_form"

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

    let raw = response.choices[0].message.content;
    if (!raw) {
      return { error: 'No response content', raw: null };
    }

    raw = raw.replace(/```json|```/g, '');

    try {
      return JSON.parse(raw);
    } catch (err) {
      return {
        error: 'Failed to parse JSON',
        raw,
      };
    }
  }
}
