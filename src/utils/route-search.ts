import type { ContrastAlgorithm, HomePageQueryString, PalettePageQueryString } from "../types";

const isString = (value: unknown): value is string => typeof value === "string";

const isBoolean = (value: unknown): value is boolean => typeof value === "boolean";

export const isContrastAlgorithm = (value: unknown): value is ContrastAlgorithm =>
  value === "wcag2" || value === "apca";

interface SiteSearchInput {
  algorithm?: string;
  background?: string;
  isLight?: boolean | string;
  textColor?: string;
}

interface PaletteSearchInput {
  algorithm?: string;
  colors?: string | Array<string | number>;
}

export const parseSiteSearch = (search: SiteSearchInput): Partial<HomePageQueryString> => {
  const parsed: Partial<HomePageQueryString> = {};

  if (isContrastAlgorithm(search.algorithm)) {
    parsed.algorithm = search.algorithm;
  }

  if (isString(search.background)) {
    parsed.background = search.background;
  }

  if (isString(search.textColor)) {
    parsed.textColor = search.textColor;
  }

  if (isBoolean(search.isLight)) {
    parsed.isLight = search.isLight;
  } else if (search.isLight === "true" || search.isLight === "false") {
    parsed.isLight = search.isLight === "true";
  }

  return parsed;
};

export const parsePaletteSearch = (search: PaletteSearchInput): Partial<PalettePageQueryString> => {
  const parsed: Partial<PalettePageQueryString> = {};

  if (isContrastAlgorithm(search.algorithm)) {
    parsed.algorithm = search.algorithm;
  }

  if (Array.isArray(search.colors)) {
    parsed.colors = search.colors.filter(isString);
  } else if (isString(search.colors)) {
    parsed.colors = [search.colors];
  }

  return parsed;
};
