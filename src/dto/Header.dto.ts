import { IsNotEmpty } from "class-validator";

export class HeaderDto {
  @IsNotEmpty()
  "6365"?: string;
  // rfId?: string;

  @IsNotEmpty()
  "4942"?: string;
  // familyName?: string;

  @IsNotEmpty()
  "6018"?: string;
  // nationalCode?: string;

  @IsNotEmpty()
  "1585472454126"?: string;
  // serviceStatus?: string;
}
