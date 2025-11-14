import { IsString, IsArray } from 'class-validator';

export class ClassifyDto {
  @IsString()
  text: string;

  @IsArray()
  @IsString({ each: true })
  labels: string[];
}
