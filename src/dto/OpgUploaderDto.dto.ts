import { IsNotEmpty } from "class-validator";

export class OpgUploaderDto {
  @IsNotEmpty()
  "1578722574644": FileList | null;
  // opgFile?: string;

  @IsNotEmpty()
  "1578722579550": string;
  // description?: string;
}
