/** Keep names such as `__proto__` literal instead of showing them as bold. */
export const literalUnderscores = (value: string) =>
  // Skip code spans, fenced blocks and indented blocks. Do not alter autolink
  // targets either: a mailbox can start just after inline code, and a URL can
  // contain escapes or whole code spans.
  value.replace(
    /^(?: {4}|\t).*|(`+)(?!`)[^]*?(?<!`)\1(?!`)|`+|~{3,}[^]*?~{3,}|(?::\/\/|www\.|(?<=^|[\s`])[^\s`]+@)(?:\\.|[^\s`]|`[^\s`]+`)*|\\.|[\p{L}\p{N}]_+(?=[\p{L}\p{N}])|_/gimu,
    (token) => (token === "_" ? "\\_" : token),
  );
