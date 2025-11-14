import { IsString, IsArray } from 'class-validator';

export class ExtractDto {
  @IsString()
  text: string;

  @IsArray()
  @IsString({ each: true })
  fields: string[];
}
