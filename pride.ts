// One Line of Earned Pride entry
// One line written to /output/entry.txt

export const ENTRY_LINE = "The kid who couldn't swim touched the deep end first, then turned back for the others.";

export function writeEntry(): void {
    const fs = require('fs');
    const outDir = '/output';
    if (!fs.existsSync(outDir)) {
        fs.mkdirSync(outDir, { recursive: true });
    }
    fs.writeFileSync('/output/entry.txt', ENTRY_LINE, 'utf8');
    console.log(`Wrote ${ENTRY_LINE.length} chars to /output/entry.txt`);
}

