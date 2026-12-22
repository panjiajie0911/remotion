import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { serializeSrt } from "@remotion/captions";

const episode = process.argv[2];
if (!/^episode-\d+$/.test(episode))
  throw Error("npm run subtitles -- episode-05");
const root = path.join("src/episodes", episode);
const assets = path.join(root, "assets");
const output = path.join(root, "script/subtitles");
const files = fs
  .readdirSync(assets, { recursive: true })
  .filter((f) => /\.(mp4|mov|webm|mkv)$/i.test(f));
if (!files.length) throw Error("没有找到视频素材");
const require = createRequire(import.meta.url);
const exe = process.platform === "win32" ? ".exe" : "";
let ffmpeg = "ffmpeg";
try {
  const pkg = require.resolve(
    "@remotion/compositor-" +
      process.platform +
      "-" +
      process.arch +
      (exe ? "-msvc" : "") +
      "/package.json",
    { paths: [require.resolve("@remotion/renderer")] },
  );
  ffmpeg = path.join(path.dirname(pkg), "ffmpeg" + exe);
} catch {
  /* Use system FFmpeg. */
}
const model = ".whisper/ggml-" + (process.env.WHISPER_MODEL || "base") + ".bin";
const args = [
  "-m",
  model,
  "-l",
  "zh",
  "--prompt",
  "以下是普通话简体中文字幕。",
  "-ojf",
];
fs.mkdirSync("tmp/subtitles", { recursive: true });
for (const file of files) {
  const input = path.join(assets, file);
  const dest = path.join(output, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const hash = createHash("sha256").update(JSON.stringify(args));
  for await (const chunk of fs.createReadStream(input)) hash.update(chunk);
  const cache = "tmp/subtitles/" + hash.digest("hex");
  const wav = cache + ".wav";
  if (!fs.existsSync(cache + ".json") || process.argv.includes("--force")) {
    execFileSync(
      ffmpeg,
      [
        "-loglevel",
        "error",
        "-y",
        "-i",
        input,
        "-ar",
        "16000",
        "-ac",
        "1",
        wav,
      ],
      { stdio: "inherit" },
    );
    try {
      execFileSync(".whisper/main" + exe, [...args, "-f", wav, "-of", cache], {
        stdio: "inherit",
      });
    } finally {
      fs.rmSync(wav, { force: true });
    }
  }
  const read = (name) =>
    JSON.parse(fs.readFileSync(name, "utf8").replace(/^\uFEFF/, ""));
  const edits = fs.existsSync(dest + ".edits.json")
    ? read(dest + ".edits.json")
    : {};
  const captions = [];
  for (const {
    text,
    tokens = [],
    offsets: { from, to },
  } of read(cache + ".json").transcription) {
    const line = edits[text.trim()] ?? text.trim();
    if (!line || to <= from) continue;
    const parts = line
      .split(/[，。！？、；,!?|]+/)
      .flatMap((p) => p.trim().match(/.{1,16}/gu) ?? []);
    const total = parts.join("").length;
    let n = 0;
    const time = () => from + Math.round((n / total) * (to - from));
    // Anchor cue boundaries to nearby recognized words when available.
    const words = tokens.filter((t) => t.offsets && !t.text.startsWith("["));
    const anchors = words.map((t, i) => ({
      ms: t.offsets.from,
      text: words
        .slice(i, i + 6)
        .map((w) => w.text)
        .join("")
        .trim(),
    }));
    let cursor = from;
    for (const [i, part] of parts.entries()) {
      const startMs = cursor;
      n += part.length;
      const estimate = time();
      const next = parts[i + 1];
      const match =
        next &&
        anchors
          .filter(
            (a) =>
              a.ms > cursor + 400 &&
              a.ms < to - 400 &&
              Math.abs(a.ms - estimate) < 1200 &&
              a.text.startsWith(next.slice(0, 2)),
          )
          .sort(
            (a, b) => Math.abs(a.ms - estimate) - Math.abs(b.ms - estimate),
          )[0];
      cursor = match?.ms ?? estimate;
      if (cursor <= startMs) throw Error("请检查断句 " + part);
      captions.push({
        text: part,
        startMs,
        endMs: cursor,
        timestampMs: null,
        confidence: null,
      });
    }
  }
  if (!captions.length) throw Error("未识别到语音 " + input);
  fs.writeFileSync(dest + ".json", JSON.stringify(captions, null, 2) + "\n");
  fs.writeFileSync(
    dest + ".srt",
    serializeSrt({ lines: captions.map((c) => [c]) }),
  );
  console.log(file, captions.length);
}
