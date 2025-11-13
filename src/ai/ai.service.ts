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
}
