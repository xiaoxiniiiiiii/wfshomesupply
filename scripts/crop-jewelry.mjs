import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const sets = [
  ['a', 0],
  ['b', 7],
  ['c', 14],
];
await mkdir('public/images/products', { recursive: true });

for (const [set, offset] of sets) {
  const source = `public/images/jewelry-set-${set}.png`;
  const image = sharp(source);
  const { width, height } = await image.metadata();
  const cellWidth = Math.floor(width / 3);
  const cellHeight = Math.floor(height / 3);
  for (let index = 0; index < 7; index += 1) {
    const left = (index % 3) * cellWidth;
    const top = Math.floor(index / 3) * cellHeight;
    await image.clone()
      .extract({ left, top, width: cellWidth, height: cellHeight })
      .resize(800, 800, { fit: 'cover' })
      .png()
      .toFile(`public/images/products/jewelry-${offset + index}.png`);
  }
}
