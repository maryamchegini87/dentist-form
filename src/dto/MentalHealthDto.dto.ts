import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class MentalHealthFormDto {
  // Form1

  @IsString()
  @IsNotEmpty({ message: "یک مورد را انتخاب کنید" })
  "10437"?: string | string[];
  // form1Question1?: string;

  @IsString()
  @IsNotEmpty({ message: "یک مورد را انتخاب کنید" })
  "10441"?: string;
  // form1Question11?: string;

  @IsString()
  @IsNotEmpty({ message: "یک مورد را انتخاب کنید" })
  "10440"?: string;
  // form1Question12?: string;

  @IsString()
  @IsNotEmpty({ message: "یک مورد را انتخاب کنید" })
  "10438"?: string;
  // form1Question13?: string;

  @IsString()
  @IsNotEmpty({ message: "یک مورد را انتخاب کنید" })
  "11892"?: string;
  // form1Question2?: string;

  @IsString()
  @IsNotEmpty({ message: "یک مورد را انتخاب کنید" })
  "12504"?: string;
  // form1Question21?: string;

  @IsString()
  @IsNotEmpty({ message: "یک مورد را انتخاب کنید" })
  "10422"?: string;
  // F1QT1?: string;

  @IsString()
  @IsNotEmpty({ message: "یک مورد را انتخاب کنید" })
  "10423"?: string;
  // F1QT2?: string;

  @IsString()
  @IsNotEmpty({ message: "یک مورد را انتخاب کنید" })
  "10424"?: string;
  // F1QT3?: string;

  @IsString()
  @IsNotEmpty({ message: "یک مورد را انتخاب کنید" })
  "10425"?: string;
  // F1QT4?: string;

  @IsString()
  @IsNotEmpty({ message: "یک مورد را انتخاب کنید" })
  "10427"?: string;
  // F1QT5?: string;

  @IsString()
  @IsNotEmpty({ message: "یک مورد را انتخاب کنید" })
  "10426"?: string;
  // F1QT6?: string;

  @IsNumber({ allowNaN: false, allowInfinity: false })
  "10435"?: number;
  // mentalFinalPoint?: number;

  // Form2

  @IsString()
  @IsNotEmpty({ message: "یک مورد را انتخاب کنید" })
  "10443"?: string;
  // form2Question1?: string;

  @IsString()
  @IsNotEmpty({ message: "یک مورد را انتخاب کنید" })
  "10444"?: string;
  // form2Question2?: string;

  @IsString()
  @IsNotEmpty({ message: "یک مورد را انتخاب کنید" })
  "10445"?: string;
  // form2Question3?: string;

  @IsString()
  @IsNotEmpty({ message: "یک مورد را انتخاب کنید" })
  "10446"?: string;
  // form2Question4?: string;

  @IsNumber({ allowNaN: false, allowInfinity: false })
  "10552"?: number;
  // domesticAbuseFinalPoint?: number;

  @IsString()
  @IsNotEmpty({ message: "یک مورد را انتخاب کنید" })
  "10667"?: string;
  // F2Q7?: string;
}
