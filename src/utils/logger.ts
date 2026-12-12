const log = <Fields>(level: "info" | "error", message: string, fields?: Fields): void => {
  const payload = fields === undefined ? { message } : Object.assign({ message }, fields);
  const line = `${JSON.stringify(payload)}\n`;

  if (level === "error") {
    process.stderr.write(line);

    return;
  }

  process.stdout.write(line);
};

export const logger = {
  error: <Fields>(message: string, fields?: Fields): void => log("error", message, fields),
  info: <Fields>(message: string, fields?: Fields): void => log("info", message, fields),
};
