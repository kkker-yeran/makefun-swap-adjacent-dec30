// readable.ts — clear, commented version of the golfed entry in main.ts.
//
// Spec:
//   - Read all of stdin as UTF-8 text.
//   - For each line, swap adjacent character pairs: positions (0,1), (2,3), …
//   - Characters are Unicode code points, so astral characters (e.g. emoji
//     outside the BMP) count as one character, not two UTF-16 code units.
//   - If a line has an odd number of characters, the last one stays put.
//   - Output ends with a single trailing newline.
//   - Empty input produces empty output (no newline at all).
//
// Run with Node 22:  printf 'abcd\nefg\n\nx\n' | node readable.ts

import { readFileSync } from "node:fs";

/**
 * Swap adjacent character pairs in a single line: (0,1), (2,3), …
 * Characters are Unicode code points; an odd trailing character
 * has no partner and stays in place.
 */
function swapAdjacentPairs(line: string): string {
  // Spread iterates by Unicode code point, keeping surrogate pairs
  // together as single elements.
  const chars: string[] = [...line];

  // Step two at a time and swap each pair in place. When the length
  // is odd, the final index has no partner (i + 1 is out of range)
  // and is left as-is.
  for (let i = 0; i + 1 < chars.length; i += 2) {
    const first: string = chars[i];
    chars[i] = chars[i + 1];
    chars[i + 1] = first;
  }

  return chars.join("");
}

// Read stdin (file descriptor 0) in full.
const input: string = readFileSync(0, "utf8");

// Empty input -> empty output. Writing nothing (rather than a lone
// newline) is part of the spec, so bail out before any output logic.
if (input !== "") {
  // Normalize the ending: drop any trailing newlines so the output can
  // be terminated with exactly one, regardless of how the input ended.
  // (Interior blank lines are untouched — only the tail is trimmed.)
  const body: string = input.replace(/\n+$/, "");

  const transformedLines: string[] = body.split("\n").map(swapAdjacentPairs);

  // Join lines back together and add the single trailing newline.
  process.stdout.write(transformedLines.join("\n") + "\n");
}
