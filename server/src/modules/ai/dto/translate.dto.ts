import { IsString } from 'class-validator';

export class TranslateDto {
  @IsString()
  text: string;

  @IsString()
  language: string;
}
