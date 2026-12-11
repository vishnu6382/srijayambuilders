import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import ffmpegPath from 'ffmpeg-static';

const rootDir = process.cwd();
const inputVideo = path.join(rootDir, 'inro_video.mp4');
const publicDir = path.join(rootDir, 'public');
const framesDir = path.join(publicDir, 'frames');
const mobileFramesDir = path.join(publicDir, 'frames-mobile');

fs.mkdirSync(framesDir, { recursive: true });
fs.mkdirSync(mobileFramesDir, { recursive: true });

if (!fs.existsSync(inputVideo)) {
  console.error('Missing input video:', inputVideo);
  process.exit(1);
}

for (const file of fs.readdirSync(mobileFramesDir)) {
  if (file.endsWith('.webp')) {
    fs.unlinkSync(path.join(mobileFramesDir, file));
  }
}

console.log('Extracting 80 fast 960x540 retina WebP frames for silky 60fps mobile scroll...');
execFileSync(
  ffmpegPath,
  [
    '-y',
    '-i',
    inputVideo,
    '-vf',
    'fps=8,scale=960:540:flags=lanczos',
    '-vcodec',
    'libwebp',
    '-quality',
    '88',
    path.join(mobileFramesDir, 'frame_%03d.webp'),
  ],
  { stdio: 'inherit' }
);

const mobileCount = fs.readdirSync(mobileFramesDir).filter((f) => f.endsWith('.webp')).length;
console.log(`Done! Generated ${mobileCount} fast mobile frames in public/frames-mobile.`);
