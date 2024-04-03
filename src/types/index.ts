export interface IOption {
  label: string;
  value: string;
}

export interface IToken {
  token: string;
}

export interface IData {
  key: string;
  value: string;
}
export interface IResponse {
  token: string;
  error: boolean;
  error_code: number;
  data: object;
}
export interface INutritionScore {
  itemOne: Record<string, number>;
  itemTwo: Record<string, number>;
  itemThree: Record<string, number>;
  itemFour: Record<string, number>;
  itemFive: Record<string, number>;
  itemSix: Record<string, number>;
}
