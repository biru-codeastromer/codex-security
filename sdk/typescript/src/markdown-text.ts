// Quotes and list items can contain every kind of block.
const start = /^(?:[ \t>]|[-+*][ \t]|\d+[.)][ \t])*/u.source;
const skipped = [
  // An indented block.
  start + /(?: {4}|\t).*/u.source,
  // A fenced block. It ends at a line with only a fence that is at least as
  // long, or at the end of the text.
  start +
    /(?<fence>`{3,}(?!.*`)|~{3,}).*(?:\r?\n[^]*?^[ \t>]*\k<fence>[`~]*[ \t]*$|[^]*)/mu
      .source,
  // A code span. It ends at an equally long run of backticks in the same block.
  /(?<ticks>`+)(?!`)(?:[^`\n]|(?!\k<ticks>(?!`))`+(?!`)|\n(?![ \t>]*(?:$|`{3}|~{3}|#{1,6}[ \t]|[-+*][ \t]|\d+[.)][ \t])))*\k<ticks>(?!`)|`+/mu
    .source,
  // An autolink. A mailbox can start just after inline code, and a URL can
  // contain escapes or whole code spans.
  /(?::\/\/|www\.|(?<=^|[\s`])[^\s`]+@)(?:\\.|[^\s`]|`[^\s`]+`)*/mu.source,
  // An escape, or an underscore inside a word.
  /\\.|[\p{L}\p{N}]_+(?=[\p{L}\p{N}])/u.source,
];
const pattern = new RegExp(`${skipped.join("|")}|_`, "gimu");

/** Keep names such as `__proto__` literal instead of showing them as bold. */
export const literalUnderscores = (value: string) =>
  value.replace(pattern, (token) => (token === "_" ? "\\_" : token));
