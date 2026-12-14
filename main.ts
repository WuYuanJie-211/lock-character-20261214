import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const text: string = `LOCK THE LOOK: run 1-6 in order, one character identical every shot.
1 REF: Mira 1:6.5 head:body, round face, skin #F2C9A4, eyes #B7791F, black bob+white left streak, teal hoodie #0E7C86, brass key necklace, red sneakers. Palette locked; front/3-4/profile+6 expressions, grey, 1024px.
2 SHOT: [Mira+anchors] [action] [place], 35mm wide/85mm close, 45deg softbox key+rim, flat 2D anime 24fps. NEG: extra fingers, face morph, outfit swap, watermark.
3 LOCK: seed 424242, CFG 7.5, IP-Adapter ref 0.85, LoRA 0.7. Same outfit/prop/bg plate every shot; seed fixed. Bridge: last frame>img2img denoise 0.35, 6-frame dissolve.
4 SOUND: alto voice 0.95x seed 77. Dialogue first: 150wpm, 0.4s pauses, lip-sync 25fps. Mix voice -16LUFS, ambience -28dB, SFX -20dB, music ducked -26dB.
5 QC: upscale 2x>2048px, RIFE>48fps, deflicker blend 0.6, inpaint denoise 0.45. Export H.264 CRF18, AAC 320k.
6 FIX: [ ]face drift>IP-Adapter 0.95 [ ]prop/bg shift>re-lock plate denoise 0.3 [ ]lip lag>shift audio -2 frames`;

if (text.length > 1000) {
  throw new Error(`entry text too long: ${text.length} chars (max 1000)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
chmodSync("/output/entry.txt", 0o644);
