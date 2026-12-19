import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

export class DataHelper {
  static loadJson<T>(relativeDataPath: string): T {
    const fullPath = path.resolve(__dirname, '../data', relativeDataPath);
    return JSON.parse(fs.readFileSync(fullPath, 'utf-8')) as T;
  }

  static uniqueId(prefix = 'e2e'): string {
    return `${prefix}_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
  }
}
