/**
 * Wraps the 16:9 page recording into a 4:3 frame: the recording sits full-width
 * in the middle, and the empty space is filled with the same video, zoomed to
 * cover, heavily blurred and slightly darkened (LinkedIn showcase style).
 *
 * Usage: node scripts/compose-video.mjs <input 16:9 mp4> <output mp4>
 *   3840×2160 input → 3840×2880 (4:3 4K) output
 */
import { spawn } from "node:child_process";
import ffmpegPath from "ffmpeg-static";

const [input = "recordings/foreground.mp4", output = "recordings/codesign-showcase-4x3-4k.mp4"] =
  process.argv.slice(2);

const probe = await new Promise((res) => {
  const p = spawn(ffmpegPath, ["-hide_banner", "-i", input]);
  let s = "";
  p.stderr.on("data", (d) => (s += d));
  p.on("close", () => res(s));
});
const m = probe.match(/, (\d{3,5})x(\d{3,5})/);
if (!m) throw new Error("Could not read input size");
const W = Number(m[1]);
const H = Math.round((W * 3) / 4); // 4:3 canvas
const FH = Math.round((W * 9) / 16); // 16:9 foreground height
const Y = Math.round((H - FH) / 2);

// Blur on a small copy (fast + very soft), then scale back up to the canvas
const filter = [
  `[0:v]split=2[fg][bgsrc]`,
  `[bgsrc]scale=960:720:force_original_aspect_ratio=increase,crop=960:720,` +
    `gblur=sigma=28:steps=3,eq=brightness=-0.16:saturation=0.95,` +
    `scale=${W}:${H}:flags=bicubic[bg]`,
  `[bg][fg]overlay=0:${Y}:format=auto,format=yuv420p[out]`,
].join(";");

console.log(`compose ${input} → ${output}  (${W}x${H}, fg at y=${Y})`);
const ff = spawn(
  ffmpegPath,
  [
    "-y", "-hide_banner", "-loglevel", "error", "-stats",
    "-i", input,
    "-filter_complex", filter,
    "-map", "[out]",
    "-c:v", "libx264", "-preset", "slow", "-crf", "16",
    "-profile:v", "high", "-pix_fmt", "yuv420p",
    "-movflags", "+faststart",
    output,
  ],
  { stdio: "inherit" }
);
ff.on("close", (code) => {
  console.log(code === 0 ? `done → ${output}` : `ffmpeg exited with ${code}`);
  process.exit(code ?? 1);
});
