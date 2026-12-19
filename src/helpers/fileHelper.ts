import fs from 'fs';
import path from 'path';

export class FileHelper {
  static ensureDir(dirPath: string): void {
    fs.mkdirSync(dirPath, { recursive: true });
  }

  static exists(filePath: string): boolean {
    return fs.existsSync(path.resolve(filePath));
  }
}
