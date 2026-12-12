import { createFileRoute } from "@tanstack/react-router";
import qs from "query-string";
import {
  ensureColorsAreAnArrayOfTwo,
  getRating,
  type GetRatingReturn,
} from "../../utils/color-rating";
import { jsonResponse, parseJsonBody, preflightResponse } from "../../utils/http";
import { logger } from "../../utils/logger";
import type { ColorPair } from "../../types";

const getURL = (colors: ColorPair): string =>
  qs.stringify({
    background: colors[1],
    isLight: true,
    textColor: colors[0],
  });

const getSlashCommandResponse = (rating: GetRatingReturn, colors: ColorPair) => ({
  blocks: [
    {
      text: {
        emoji: true,
        text: rating.overall,
        type: "plain_text",
      },
      type: "header",
    },
    {
      text: {
        text: `*${colors[0]}* on *${colors[1]}* has a contrast ratio of *${rating.contrast}*. You will get the following WCAG ratings:`,
        type: "mrkdwn",
      },
      type: "section",
    },
    {
      text: {
        text: `Any old text: *${rating.small}*`,
        type: "mrkdwn",
      },
      type: "section",
    },
    {
      text: {
        text: `Bold text above 18px: *${rating.bold}*`,
        type: "mrkdwn",
      },
      type: "section",
    },
    {
      text: {
        text: `Large text over 24px: *${rating.large}*`,
        type: "mrkdwn",
      },
      type: "section",
    },
    {
      type: "divider",
    },
    {
      elements: [
        {
          text: `Tweak it <https://www.aremycolorsaccessible.com/?${getURL(colors)}|here>.`,
          type: "mrkdwn",
        },
      ],
      type: "context",
    },
  ],
});

const getHelpResponse = () => ({
  blocks: [
    {
      text: {
        text: `Keep it simple, give me two colors with a space between and I'll tell you if they're an accessible combination. You can try something like:`,
        type: "mrkdwn",
      },
      type: "section",
    },
    {
      text: {
        text: `/color-check #fff #000`,
        type: "mrkdwn",
      },
      type: "section",
    },
    {
      text: {
        text: `/color-check rgb(255,255,255) rgb(0,0,0)`,
        type: "mrkdwn",
      },
      type: "section",
    },
  ],
});

const getColorRatingResponse = (slashText: string) => {
  const colors = slashText.split(" ");
  logger.info("slash colors", { colors });
  const colorsArray = ensureColorsAreAnArrayOfTwo(colors);

  if (!colorsArray) {
    logger.error("slash no array", { text: slashText });

    return {
      response_type: "ephemeral",
      text: "Sorry, fellow color checker, that didn't work. Please try again with two, space separated hex or rgb colors.",
    };
  }

  const rating = getRating(colorsArray);
  logger.info("slash rating", { rating });

  if (!rating) {
    return {
      response_type: "ephemeral",
      text: "Sorry, one of those don't seem to be a valid color.",
    };
  }

  return getSlashCommandResponse(rating, colorsArray);
};

const isString = (value: unknown): value is string => typeof value === "string";

const isSlashTextBody = (value: unknown): value is { text: string } =>
  typeof value === "object" && value !== null && "text" in value && isString(value.text);

const readJsonSlashText = async (request: Request): Promise<string> => {
  const result = await parseJsonBody(request);

  if (!result.ok || !isSlashTextBody(result.body)) {
    return "";
  }

  return result.body.text;
};

export const readSlashText = async (request: Request): Promise<string> => {
  const contentType = request.headers.get("content-type") ?? "";

  if (contentType.toLowerCase().includes("application/json")) {
    return readJsonSlashText(request);
  }

  const text = await request.text();
  const params = new URLSearchParams(text);

  return params.get("text") ?? "";
};

export const Route = createFileRoute("/api/slash-command")({
  server: {
    handlers: {
      OPTIONS: async ({ request }) => preflightResponse(request),
      POST: async ({ request }) => {
        const slashText = await readSlashText(request);
        logger.info("slash body", { text: slashText });

        return jsonResponse(
          slashText === "help" ? getHelpResponse() : getColorRatingResponse(slashText),
        );
      },
    },
  },
});
