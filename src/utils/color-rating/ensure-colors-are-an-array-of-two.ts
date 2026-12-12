import { ColorPair } from "../../types";

const isString = (value: unknown): value is string => typeof value === "string";

const isStringArray = (value: unknown): value is Array<string> =>
  Array.isArray(value) && value.every(isString);

const parseColorList = (colors: string): Array<string> | false => {
  try {
    const parsed = JSON.parse(colors);

    return isStringArray(parsed) ? parsed : false;
  } catch {
    return false;
  }
};

export const ensureColorsAreAnArrayOfTwo = (colors: string | Array<string>): ColorPair | false => {
  const arrayOfColors = Array.isArray(colors) ? colors : parseColorList(colors);

  if (arrayOfColors === false || arrayOfColors.length !== 2) {
    return false;
  }

  const [firstColor, secondColor] = arrayOfColors;

  if (!isString(firstColor) || !isString(secondColor)) {
    return false;
  }

  return [firstColor, secondColor];
};
