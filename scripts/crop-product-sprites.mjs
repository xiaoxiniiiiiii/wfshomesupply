import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const categories = ['living', 'dining', 'lighting', 'decor'];
await mkdir('public/images/products', { recursive: true });

for (const category of categories) {
  const source = `public/images/${category}-sprite.png`;
  const image = sharp(source);
  const { width, height } = await image.metadata();
  const cellWidth = Math.floor(width / 2);
  const cellHeight = Math.floor(height / 5);
  for (let index = 0; index < 10; index += 1) {
    const left = (index % 2) * cellWidth;
    const top = Math.floor(index / 2) * cellHeight;
    await image
      .clone()
      .extract({ left, top, width: cellWidth, height: cellHeight })
      .resize(800, 800, { fit: 'cover' })
      .png()
      .toFile(`public/images/products/${category}-${index}.png`);
  }
}
