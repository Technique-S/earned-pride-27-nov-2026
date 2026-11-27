// The single judged line: a quiet, earned moment of pride for someone in a scene.
// The kid who could not swim reaches the deep end first, then turns back for the
// others - the pride is earned inside the action, never asserted.

export const LINE =
  "The kid who couldn't swim touched the deep end first, then turned back for the others.";

// The gate accepts 1 to 240 characters of non-whitespace UTF-8 text, one line.
export function checkLine(text: string): string | null {
  const count = [...text].length;
  if (count < 1 || count > 240) {
    return "entry must be 1 to 240 characters, got " + count;
  }
  if (!text.trim()) {
    return "entry must not be only whitespace";
  }
  if (/[\u0000-\u001f\u007f\u2028\u2029]/.test(text)) {
    return "entry must be one line with no control characters";
  }
  return null;
}
