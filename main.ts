import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
const line = "You've been standing on free ice your whole life. This one's artisanal, small-batch, and it makes the free stuff taste like puddle water.";
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line, 'utf8');
const back = readFileSync(`${out}/entry.txt`, 'utf8');
if (back !== line || back.includes('\n') || back.length > 199) throw new Error('entry failed the gate');
