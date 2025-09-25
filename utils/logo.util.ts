import * as fs from 'fs';
import * as path from 'path';

export function resolveLogoUrl(): string {
  const folder = path.join(process.cwd(), 'uploads'); // root/uploads
  const exts = ['.png', '.jpg', '.jpeg'];

  for (const ext of exts) {
    const filePath = path.join(folder, `logo${ext}`);
    if (fs.existsSync(filePath)) {
      return `/uploads/logo${ext}`; // relative path
    }
  }

  return '/uploads/default.png'; // fallback logo
}
