import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One funny, painful rewrite of the "your session has expired, please log in again" notice — exactly one line, under 200 characters.
const line =
  "Your session has expired. Please log in again — your work is gone, your password is wrong, and the 'remember me' box was lying.";

// The gate requires 1-199 characters; fail loudly instead of submitting an invalid entry.
if (line.length < 1 || line.length > 199) {
  throw new Error(`line must be 1-199 characters, got ${line.length}`);
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, line, "utf8");

// Verify the write: read it back and fail loudly on any mismatch,
// so a bad write never passes as a valid entry.
if (readFileSync(OUTPUT_FILE, "utf8") !== line) {
  throw new Error("entry.txt does not match the line");
}
