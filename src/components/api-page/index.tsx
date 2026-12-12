import React from "react";
import { Theme } from "@twilio-paste/core/theme";
import { useUID } from "@twilio-paste/core/uid-library";
import { Box } from "@twilio-paste/core/box";
import { Heading } from "@twilio-paste/core/heading";
import { Paragraph } from "@twilio-paste/core/paragraph";
import { Grid, Column } from "@twilio-paste/core/grid";
import { Stack } from "@twilio-paste/core/stack";
import { Separator } from "@twilio-paste/core/separator";
import { Label } from "@twilio-paste/core/label";
import { Container } from "../layouts/container";
import { Footer } from "../footer";
import { Layout } from "../layouts/layout";
import { CodeBlock } from "../CodeBlock";

type JsonValue = string | number | boolean | null | Array<JsonValue> | { [key: string]: JsonValue };

const isJsonPrimitive = (value: unknown): value is string | number | boolean | null =>
  value === null ||
  typeof value === "string" ||
  typeof value === "number" ||
  typeof value === "boolean";

const isJsonValue = (value: unknown): value is JsonValue =>
  isJsonPrimitive(value) ||
  (Array.isArray(value) && value.every(isJsonValue)) ||
  isJsonObject(value);

const isJsonObject = (value: unknown): value is { [key: string]: JsonValue } => {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  return Object.values(value).every(isJsonValue);
};

const defaultForeground = "#5c0700";

const defaultBackground = "#e4ef65";

const requestRating = ({
  background,
  foreground,
  onResult,
}: {
  background: string;
  foreground: string;
  onResult: (result: JsonValue) => void;
}): void => {
  void fetch("/api/are-they", {
    body: JSON.stringify({ colors: [foreground, background] }),
    method: "POST",
    mode: "cors",
  })
    .then(async (response) => response.json())
    .then((json) => {
      if (isJsonValue(json)) {
        onResult(json);
      }
    });
};

const PostURL = `https://www.aremycolorsaccessible.com/api/are-they`.trim();

const PostBody = `
{
  "colors": ["#fff", "#000"]
}
`.trim();

const returnBlock = `
{
  "Small": "AAA" | "AA" | "A" | "Fail",
  "Bold": "AAA" | "AA" | "A" | "Fail",
  "Large": "AAA" | "AA" | "A" | "Fail",
  "Overall": "Yup" | "Kinda" | "Nope",
  "Contrast": string,
}
`.trim();

const APIPage: React.FC = () => {
  const [foreground, setForeground] = React.useState(defaultForeground);
  const foregroundID = useUID();
  const [background, setBackground] = React.useState(defaultBackground);
  const backgroundID = useUID();
  const [postResult, setPostResult] = React.useState<JsonValue | null>(null);

  const defaultRequestRef = React.useCallback((node: HTMLInputElement | null): void => {
    if (node === null) {
      return;
    }

    requestRating({
      background: defaultBackground,
      foreground: defaultForeground,
      onResult: setPostResult,
    });
  }, []);

  const examplePostFetch = `
fetch('https://www.aremycolorsaccessible.com/api/are-they', {
  mode: 'cors',
  method: 'POST',
  body: JSON.stringify({ colors: ['${foreground}', '${background}'] }),
})
  .then((response) => response.json())
  .then((json) => {
    doSomethingWithJSON(json)
  });
`.trim();

  return (
    <Theme.Provider customBreakpoints={["240px", "320px", "468px", "768px", "1024px"]}>
      <Container variant="palette">
        <Layout variant="small">
          <Box as="main" paddingTop="space70">
            <Heading as="h1" variant="heading10">
              Are My Colours Accessible API
            </Heading>
            <Paragraph>
              Use the API to quickly return the colour contrast ratio of two colors and its rating.
            </Paragraph>
            <Heading as="h2" variant="heading30">
              URL:
            </Heading>
            <Paragraph>Post data as the body of a request to:</Paragraph>
            <CodeBlock example={PostURL} language="typescript" />
            <Heading as="h2" variant="heading30">
              Params:
            </Heading>
            <Paragraph>Set the body as a valid JSON string of an array of 2 colors.</Paragraph>
            <CodeBlock example={PostBody} language="json" />
            <Heading as="h2" variant="heading30">
              Return:
            </Heading>
            <Paragraph>You will be returned an object in the following shape:</Paragraph>
            <CodeBlock example={returnBlock} language="typescript" />
            <Heading as="h2" variant="heading30">
              Example:
            </Heading>
            <Paragraph>Your implementation might look like this:</Paragraph>
            <CodeBlock example={examplePostFetch} language="typescript" />
            <Grid
              gutter="space40"
              marginBottom="space70"
              vertical={[true, true, true, true, false]}
            >
              <Column>
                <Stack orientation="vertical" spacing="space70">
                  <>
                    <Label htmlFor={foregroundID}>Foreground</Label>
                    <input
                      aria-label="Foreground"
                      id={foregroundID}
                      onChange={(event) => {
                        const nextForeground = event.currentTarget.value;
                        setForeground(nextForeground);
                        requestRating({
                          background,
                          foreground: nextForeground,
                          onResult: setPostResult,
                        });
                      }}
                      ref={defaultRequestRef}
                      type="color"
                      value={foreground}
                    />
                  </>
                  <>
                    <Label htmlFor={backgroundID}>Background</Label>
                    <input
                      aria-label="Background"
                      id={backgroundID}
                      onChange={(event) => {
                        const nextBackground = event.currentTarget.value;
                        setBackground(nextBackground);
                        requestRating({
                          background: nextBackground,
                          foreground,
                          onResult: setPostResult,
                        });
                      }}
                      type="color"
                      value={background}
                    />
                  </>
                  <Box
                    borderRadius="borderRadius20"
                    padding="space40"
                    style={{ backgroundColor: background }}
                  >
                    <Box style={{ color: foreground }}>Foreground {foreground}</Box>
                  </Box>
                </Stack>
              </Column>
              <Column>
                <Box
                  as="pre"
                  backgroundColor="colorBackground"
                  borderRadius="borderRadius20"
                  fontFamily="fontFamilyCode"
                  overflowX="auto"
                  padding="space40"
                >
                  {JSON.stringify(postResult, undefined, 2)}
                </Box>
              </Column>
            </Grid>
            <Separator orientation="horizontal" verticalSpacing="space140" />
            <Heading as="h2" variant="heading30">
              Example CodeSandbox:
            </Heading>
            <Paragraph>
              Just to give you a full playground to play with, here is a CodeSandbox we prepared
              earlier
            </Paragraph>
            <iframe
              allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
              sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
              src="https://codesandbox.io/embed/are-my-colours-accessible-api-tpdz2?fontsize=14&hidenavigation=1&theme=dark"
              style={{
                border: 0,
                borderRadius: "4px",
                height: "500px",
                overflow: "hidden",
                width: "100%",
              }}
              title="Are My Colours Accessible API"
            />
          </Box>
        </Layout>
        <Footer />
      </Container>
    </Theme.Provider>
  );
};

export { APIPage };
