import { writeFile } from 'node:fs/promises';
import { pickTrack } from '../src/utils/lanyardTrack.js';

const DISCORD_ID = '1320056783334539305';
const OUT = new URL('../public/last-played.json', import.meta.url);

const res = await fetch(`https://api.lanyard.rest/v1/users/${DISCORD_ID}`);
if (!res.ok) {
  console.error('Lanyard HTTP', res.status);
  process.exit(0);
}

const json = await res.json();
const track = pickTrack(json?.data);
if (!track) {
  process.exit(0);
}

await writeFile(OUT, `${JSON.stringify(track, null, 2)}\n`);
console.log(`Wrote ${track.song}`);
