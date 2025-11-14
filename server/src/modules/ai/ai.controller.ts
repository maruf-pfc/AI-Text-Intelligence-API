import { Body, Controller, Post } from '@nestjs/common';
import { AiService } from './ai.service';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('summarize')
  async summarize(@Body() body: { text: string }) {
    return this.aiService.summarize(body.text);
  }

  @Post('extract')
  async extract(@Body() body: { text: string; fields: string[] }) {
    return this.aiService.extract(body.text, body.fields);
  }

  @Post('classify')
  async classify(@Body() body: { text: string; labels: string[] }) {
    return this.aiService.classify(body.text, body.labels);
  }

  @Post('translate')
  async translate(@Body() body: { text: string; language: string }) {
    return this.aiService.translate(body.text, body.language);
  }

  @Post('tone')
  async tone(@Body() body: { text: string; tone: string }) {
    return this.aiService.tone(body.text, body.tone);
  }
}
