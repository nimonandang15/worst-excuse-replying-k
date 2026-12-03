import * as fs from "node:fs";

// One-line excuse for replying "k" to a three-paragraph message.
// The joke is outsourcing: instead of answering the heartfelt message
// myself, I forwarded it to my group chat for a second opinion, and
// the group held a vote — 7-2 — that "k" was the correct and complete
// response. The sender's three paragraphs got a committee, a ballot,
// and a one-letter verdict; I just typed what democracy decided.
const text =
  "I forwarded your three paragraphs to my group chat for a second opinion, and they voted 7-2 that 'k' was the correct and complete response.";

// Gate: one line, 1-280 characters, UTF-8, not only whitespace.
// The line is 139 characters, all ASCII, so it is 139 bytes with no
// trailing newline. ASCII-only is deliberate: byte count equals char
// count, and a smaller text wins an exact tie on the leaderboard.
if (text.length !== 139) {
  throw new Error(`Expected the 139-character excuse, got ${text.length}`);
}
if (text.length < 1 || text.length > 280) {
  throw new Error(`Expected 1-280 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

// Write the excuse with no trailing newline: the gate counts the
// file's exact bytes, so the entry is the line and nothing else.
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, { encoding: "utf8" });
