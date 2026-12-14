export const corsHeaders = {
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Origin": "*",
};

const requestedCorsHeaders = (request: Request): string =>
  request.headers.get("Access-Control-Request-Headers") ??
  corsHeaders["Access-Control-Allow-Headers"];

export const jsonResponse = <Body>(body: Body, init: ResponseInit = {}): Response => {
  const headers = new Headers({
    "Content-Type": "application/json",
    ...corsHeaders,
  });

  for (const [key, value] of new Headers(init.headers)) {
    headers.set(key, value);
  }

  return new Response(JSON.stringify(body), {
    ...init,
    headers,
  });
};

export const preflightResponse = (request: Request): Response =>
  new Response(null, {
    headers: {
      ...corsHeaders,
      "Access-Control-Allow-Headers": requestedCorsHeaders(request),
    },
    status: 204,
  });

export type JsonBodyParseResult =
  | {
      body: unknown;
      ok: true;
    }
  | {
      error: "invalid-json";
      ok: false;
    };

export const parseJsonBody = async (request: Request): Promise<JsonBodyParseResult> => {
  const text = await request.text();

  if (!text) {
    return { body: {}, ok: true };
  }

  try {
    return { body: JSON.parse(text), ok: true };
  } catch {
    return { error: "invalid-json", ok: false };
  }
};
