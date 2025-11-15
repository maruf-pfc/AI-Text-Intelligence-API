import { Body, Controller, Post } from '@nestjs/common';
import { AiService } from './ai.service';
import { SummarizeDto } from './dto/summarize.dto';
import { ExtractDto } from './dto/extract.dto';
import { ClassifyDto } from './dto/classify.dto';
import { TranslateDto } from './dto/translate.dto';
import { ToneDto } from './dto/tone.dto';
import { ApiSecurity, ApiTags } from '@nestjs/swagger';

@ApiTags('AI Tools')
@ApiSecurity('apiKey')
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('summarize')
  async summarize(@Body() body: SummarizeDto) {
    return this.aiService.summarize(body.text);
  }

  @Post('extract')
  async extract(@Body() body: ExtractDto) {
    return this.aiService.extract(body.text, body.fields);
  }

  @Post('classify')
  async classify(@Body() body: ClassifyDto) {
    return this.aiService.classify(body.text, body.labels);
  }

  @Post('translate')
  async translate(@Body() body: TranslateDto) {
    return this.aiService.translate(body.text, body.language);
  }

  @Post('tone')
  async tone(@Body() body: ToneDto) {
    return this.aiService.tone(body.text, body.tone);
  }
}
