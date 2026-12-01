import { readFileSync, writeFileSync } from 'node:fs';

const LINE = 'Seventeen socks went in, sixteen came out, and the missing one now lives rent-free in my lint trap, judging me.';
const output = '/output/entry.txt';
const characterCount = [...LINE].length;

if (characterCount < 1 || characterCount > 280 || !LINE.trim()) {
  throw new Error('Entry must contain 1–280 characters and not be blank');
}

writeFileSync(output, LINE, 'utf8');
if (!readFileSync(output).equals(Buffer.from(LINE, 'utf8'))) {
  throw new Error('Output does not match the entry byte for byte');
}
console.log(LINE);
console.log(`Character count: ${characterCount}`);
