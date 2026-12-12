import { createFileRoute } from "@tanstack/react-router";
import { ensureColorsAreAnArrayOfTwo, getRating } from "../../utils/color-rating";
import { jsonResponse, parseJsonBody, preflightResponse } from "../../utils/http";
import { logger } from "../../utils/logger";

const invalidJsonMessage = "Error: request body must be valid JSON";

const invalidColorsMessage = "Error: colors must be an array of two color strings";

const isString = (value: unknown): value is string => typeof value === "string";

const isStringArray = (value: unknown): value is Array<string> =>
  Array.isArray(value) && value.every(isString);

const isPlainObject = (value: unknown): value is object =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isStringColorList = (value: unknown): value is string | Array<string> =>
  isString(value) || isStringArray(value);

const jsonError = (message: string, status: number): Response =>
  jsonResponse({ message }, { status });

export const postAreThey = async (request: Request): Promise<Response> => {
  const result = await parseJsonBody(request);

  if (!result.ok) {
    logger.error("invalid json body");

    return jsonError(invalidJsonMessage, 400);
  }

  if (
    !isPlainObject(result.body) ||
    !("colors" in result.body) ||
    !isStringColorList(result.body.colors)
  ) {
    logger.error("invalid colors");

    return jsonError(invalidColorsMessage, 400);
  }

  const colorsArray = ensureColorsAreAnArrayOfTwo(result.body.colors);

  if (!colorsArray) {
    logger.error("invalid colors", { colors: result.body.colors });

    return jsonError(invalidColorsMessage, 400);
  }

  logger.info("colors", { colors: colorsArray });
  const rating = getRating(colorsArray);
  logger.info("rating", { rating });

  return jsonResponse(rating);
};

export const Route = createFileRoute("/api/are-they")({
  server: {
    handlers: {
      OPTIONS: async ({ request }) => preflightResponse(request),
      POST: async ({ request }) => postAreThey(request),
    },
  },
});
