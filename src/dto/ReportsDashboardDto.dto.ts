import { IsNotEmpty } from "class-validator";

export class ReportsDashboardDto {
  @IsNotEmpty()
  "5143": string;
  // fromDate: string;

  @IsNotEmpty()
  "5144": string;
  // toDate: string;

  @IsNotEmpty()
  "6018": string;
  // nationalCode: string;
}
