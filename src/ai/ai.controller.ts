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
}
