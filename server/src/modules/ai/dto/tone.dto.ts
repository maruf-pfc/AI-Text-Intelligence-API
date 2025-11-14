import { IsString } from 'class-validator';

export class ToneDto {
  @IsString()
  text: string;

  @IsString()
  tone: string;
}
