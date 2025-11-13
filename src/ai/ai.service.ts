import { Injectable } from '@nestjs/common';

@Injectable()
export class AiService {
  async summarize(text: string) {
    return { summary: 'dummy summary' };
  }
}
