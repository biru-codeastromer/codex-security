import { createInterface } from "node:readline";
import { pipeline, Transform, type Readable } from "node:stream";
import { StringDecoder } from "node:string_decoder";

/** JSON allows U+2028 and U+2029 inside strings. Since Node 24, readline ends a line there. */
export function escapeLineSeparators(json: string) {
  return json.replace(/[\u2028\u2029]/gu, (separator) =>
    separator === "\u2028" ? "\\u2028" : "\\u2029",
  );
}

/** Read newline-delimited JSON without splitting records inside their strings. */
export function jsonLines(input: Readable) {
  const decoder = new StringDecoder("utf8");
  const escaped = new Transform({
    encoding: "utf8",
    transform(chunk: Buffer, _encoding, done) {
      done(null, escapeLineSeparators(decoder.write(chunk)));
    },
    flush(done) {
      done(null, decoder.end());
    },
  });
  const lines = createInterface({
    input: pipeline(input, escaped, () => {}),
    crlfDelay: Infinity,
  });
  // Unread output must not keep a child process's pipe open.
  return lines.once("close", () => escaped.resume());
}
