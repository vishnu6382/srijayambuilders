import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import ffmpegPath from 'ffmpeg-static';

const rootDir = process.cwd();
const inputVideo = path.join(rootDir, 'inro_video.mp4');
const publicDir = path.join(rootDir, 'public');
const framesDir = path.join(publicDir, 'frames');

fs.mkdirSync(framesDir, { recursive: true });

if (!fs.existsSync(inputVideo)) {
  console.error('Missing input video:', inputVideo);
  process.exit(1);
}

for (const file of fs.readdirSync(framesDir)) {
  if (file.endsWith('.webp')) {
    fs.unlinkSync(path.join(framesDir, file));
  }
}

console.log('Extracting 130 ultra-sharp 1920x1080 WebP frames (q=95) for instant GPU decoding...');
execFileSync(
  ffmpegPath,
  [
    '-y',
    '-i',
    inputVideo,
    '-vf',
    'fps=13,scale=1920:1080:flags=lanczos',
    '-vcodec',
    'libwebp',
    '-quality',
    '95',
    path.join(framesDir, 'frame_%03d.webp'),
  ],
  { stdio: 'inherit' }
);

console.log('Extracting ultra-sharp Before (0.2s) and After (8.8s) 1920x1080 stills...');
execFileSync(
  ffmpegPath,
  [
    '-y',
    '-ss',
    '0.2',
    '-i',
    inputVideo,
    '-frames:v',
    '1',
    '-vf',
    'scale=1920:1080:flags=lanczos',
    '-q:v',
    '1',
    path.join(publicDir, 'before-structure.jpg'),
  ],
  { stdio: 'inherit' }
);

execFileSync(
  ffmpegPath,
  [
    '-y',
    '-ss',
    '8.8',
    '-i',
    inputVideo,
    '-frames:v',
    '1',
    '-vf',
    'scale=1920:1080:flags=lanczos',
    '-q:v',
    '1',
    path.join(publicDir, 'after-villa.jpg'),
  ],
  { stdio: 'inherit' }
);

const generated = fs.readdirSync(framesDir).filter((f) => f.endsWith('.webp')).sort();
console.log(`Done! Generated ${generated.length} sharp 1080p frames in public/frames.`);
