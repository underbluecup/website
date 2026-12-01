// src/content 안의 큰 원본 이미지를 긴 변 2400px, JPEG 품질 85로 줄입니다.
// 저장소 용량을 작게 유지하기 위한 것이며, 사이트용 최적화는 Astro가 빌드 때 따로 합니다.
// 사용법: npm run images  (특정 폴더만: npm run images -- src/content/works/2026-xxx)
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const MAX = 2400;
const target = process.argv[2] ?? 'src/content';
const exts = new Set(['.jpg', '.jpeg', '.png', '.webp']);

async function* walk(dir) {
  for (const d of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) yield* walk(p);
    else if (exts.has(path.extname(d.name).toLowerCase())) yield p;
  }
}

for await (const file of walk(target)) {
  const img = sharp(file, { failOn: 'none' }).rotate(); // EXIF 회전 반영
  const { width = 0, height = 0 } = await img.metadata();
  const before = (await fs.stat(file)).size;
  if (Math.max(width, height) <= MAX && before < 1_500_000) continue;
  const ext = path.extname(file).toLowerCase();
  const out = ext === '.png' ? img.resize(MAX, MAX, { fit: 'inside', withoutEnlargement: true }).png({ compressionLevel: 9 })
    : img.resize(MAX, MAX, { fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 85, mozjpeg: true });
  const buf = await out.toBuffer();
  await fs.writeFile(file, buf);
  console.log(`${file}: ${(before / 1e6).toFixed(1)}MB → ${(buf.length / 1e6).toFixed(1)}MB`);
}
