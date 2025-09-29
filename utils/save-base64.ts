// src/utils/save-base64.ts
import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

export function saveBase64Image(base64Data: string, destFolder = './uploads/profiles'): string {
  // Expect: data:image/png;base64,AAAA...
  const matches = base64Data.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!matches) {
    throw new Error('Invalid base64 image string');
  }

  const mime = matches[1]; // e.g. image/png
  const data = matches[2];
  const ext = mime.split('/')[1]; // e.g. png

  // ensure folder exists
  mkdirSync(destFolder, { recursive: true });

  const fileName = `${Date.now()}-${Math.round(Math.random() * 1e9)}.${ext}`;
  const filePath = join(destFolder, fileName);

  writeFileSync(filePath, Buffer.from(data, 'base64'));
  // return relative URL path (frontend will fetch from BASE_URL + this path)
  return `/uploads/profiles/${fileName}`;
}
