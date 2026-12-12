import { postAreThey } from "../routes/api/are-they";

const postBody = (body: string): Promise<Response> =>
  postAreThey(
    new Request("https://example.com/api/are-they", {
      body,
      headers: { "content-type": "application/json" },
      method: "POST",
    }),
  );

describe("postAreThey", (): void => {
  it("rejects a JSON array of numbers as the wrong color shape", async (): Promise<void> => {
    const response = await postBody(JSON.stringify({ colors: [1, 2] }));

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      message: "Error: colors must be an array of two color strings",
    });
  });

  it("keeps the JSON parse error for malformed JSON", async (): Promise<void> => {
    const response = await postBody("{");

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      message: "Error: request body must be valid JSON",
    });
  });
});
