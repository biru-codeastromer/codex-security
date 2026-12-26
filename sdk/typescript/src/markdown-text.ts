const skipped = [
  // A fenced block, also in a list or quote. It ends at a line with only a
  // fence that is at least as long, or at the end of the text.
  /^(?:[ \t>]|[-+*][ \t]|\d+[.)][ \t])*(?<fence>`{3,}(?!.*`)|~{3,}).*(?:\n[^]*?^[ \t>]*\k<fence>[`~]*[ \t]*$|[^]*)/mu,
  // An indented block.
  /^(?: {4}|\t).*/mu,
  // A code span.
  /(?<ticks>`+)(?!`)[^]*?(?<!`)\k<ticks>(?!`)|`+/u,
  // An autolink. A mailbox can start just after inline code, and a URL can
  // contain escapes or whole code spans.
  /(?::\/\/|www\.|(?<=^|[\s`])[^\s`]+@)(?:\\.|[^\s`]|`[^\s`]+`)*/mu,
  // An escape, or an underscore inside a word.
  /\\.|[\p{L}\p{N}]_+(?=[\p{L}\p{N}])/u,
];
const pattern = new RegExp(
  [...skipped, /_/u].map((part) => part.source).join("|"),
  "gimu",
);

/** Keep names such as `__proto__` literal instead of showing them as bold. */
export const literalUnderscores = (value: string) =>
  value.replace(pattern, (token) => (token === "_" ? "\\_" : token));
