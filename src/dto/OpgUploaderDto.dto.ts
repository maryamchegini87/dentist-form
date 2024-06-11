import { IsOptional } from "class-validator";

export class OpgUploaderDto {
  @IsOptional()
  "1578722574644": FileList | null;
  // opgFile?: string;

  @IsOptional()
  "1578722579550": string;
  // description?: string;
}
