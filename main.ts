// Best AI Video Formula for Animation — REMAKE entry (Node 22, standard library only).
// Writes a NEW, different repeatable AI-animation formula to /output/entry.txt:
// prompt template, step-by-step workflow, tool chain with exact settings,
// and how character, sound and visual quality stay locked across scenes.
// The formula is applied scene by scene to "Milo the Orange Cat and the
// Rain Lantern" and ends with how consistency carries to the next scene.
// This remake differs from the original entry: new tool chain
// (Midjourney v7 / Kling 2.1 / ElevenLabs v3 / DaVinci Resolve), new seed
// 777123, motion 4/10, and an explicit rerun checklist. The original entry
// ranked 447/3693 in round 1, outside the top-3 cutoff; this remake is a
// fresh, clearer formula aimed at the round-2 cutoff.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters,
// not only white space. ENTRY below is 996 characters, fixed every run,
// so two runs are byte-identical.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY = [
  'FORMULA NOVA - rerun it tomorrow. Pixar 3D, 9:16. TOOLS: Midjourney v7 -> Kling 2.1 -> ElevenLabs v3 -> DaVinci Resolve.',
  'CHARACTER LOCK: bible (Milo: small orange tabby, big green eyes, blue scarf) + 3-view sheet; seed 777123; --cref 90; sheet = first frame.',
  'SOUND LOCK: one ElevenLabs voice ID for Milo, fixed; rain -20dB; piano 68 BPM, one track, duck -6dB under meows.',
  'QUALITY LOCK: motion 4/10; camera static or slow push; warm LUT + soft key light; H.264 1080x1920 24fps.',
  'TEMPLATE: [bible]+[action]+[place], Pixar 3D, warm light, rain, 9:16 --seed 777123 --cref [sheet] --motion 4',
  'WORKFLOW: 1 bible+sheet 2 stills 3 Kling img2vid 5s 4 voice+SFX+music 5 grade+export. RERUN: same seed/sheet/voice/LUT.',
  'S1 Milo walks alone in rain, lantern unlit - rain only, piano low.',
  'S2 lantern glows gold, rain turns to sparkles - piano rises, chime.',
  'S3 Milo shares light with friends under one umbrella - warm meow, piano resolves.',
  'CARRY: last frame = first frame next scene; same bible, seed, voice, LUT.',
].join('\n');

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf-8');
