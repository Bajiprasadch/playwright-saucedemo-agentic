export class Logger {
  static info(message: string, meta?: unknown): void {
    console.log(`[INFO] ${new Date().toISOString()} - ${message}`, meta ?? '');
  }

  static error(message: string, error?: unknown): void {
    console.error(`[ERROR] ${new Date().toISOString()} - ${message}`, error ?? '');
  }
}
