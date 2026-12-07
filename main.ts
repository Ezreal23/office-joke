// The One-Sentence Office Joke-Off — the entry program (Node 22, standard
// library only). It writes the joke to /output/entry.txt: exactly one
// sentence about office life, under 200 characters, no trailing newline.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The joke, in two beats: the setup (office passive-aggression, deployed
// where it does not belong) and the turn (the absence itself turns
// passive-aggressive).
const SETUP = "I put 'per my last email' in my out-of-office reply,";
const PUNCHLINE = 'so now even my absence is passive-aggressive.';

const MAX_CHARS = 199;

const joke = `${SETUP} ${PUNCHLINE}`;

// The gate's own rules, checked here before the file is written: 1 to 199
// characters, not only white space, exactly one sentence, no line breaks.
if (joke.length < 1 || joke.length > MAX_CHARS) {
  throw new Error(`joke is ${joke.length} characters (must be 1 to ${MAX_CHARS})`);
}
if (/\n|\r/.test(joke)) {
  throw new Error('joke must stay a single line');
}
if (joke.trim() !== joke) {
  throw new Error('joke must not start or end with white space');
}
const sentenceEnders = (joke.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1) {
  throw new Error(`joke has ${sentenceEnders} sentence enders (must be exactly one sentence)`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), joke, 'utf8');
console.log(`${joke.length} characters written to ${join(out, 'entry.txt')}`);
