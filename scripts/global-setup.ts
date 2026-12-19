import { request, FullConfig } from '@playwright/test';
import fs from 'fs';
import path from 'path';

async function authenticateViaApi(
  apiBaseURL: string,
  baseURL: string,
  loginEndpoint: string,
  username: string,
  password: string,
  outputPath: string
): Promise<void> {
  const apiContext = await request.newContext({ baseURL: apiBaseURL });
  const response = await apiContext.post(loginEndpoint, {
    data: { username, password },
  });

  if (!response.ok()) {
    throw new Error(`API login failed for ${username}: ${response.status()} ${await response.text()}`);
  }

  const state = await apiContext.storageState();
  const body = await response.json().catch(() => ({}));
  const token = body?.token || body?.accessToken || body?.data?.token;

  if (token) {
    state.origins = [
      {
        origin: baseURL,
        localStorage: [{ name: 'auth_token', value: String(token) }],
      },
    ];
  }

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(state, null, 2));
  await apiContext.dispose();
}

export default async function globalSetup(config: FullConfig): Promise<void> {
  const baseURL = config.projects[0]?.use?.baseURL || process.env.BASE_URL;
  const apiBaseURL = process.env.API_BASE_URL || baseURL;
  const loginEndpoint = process.env.AUTH_LOGIN_ENDPOINT || '/api/auth/login';

  if (!baseURL || !process.env.ADMIN_USERNAME || !process.env.USER_USERNAME) {
    console.warn('Skipping API auth setup: BASE_URL or credentials not set in .env');
    return;
  }

  const authDir = path.resolve(__dirname, '../playwright/.auth');

  await authenticateViaApi(
    apiBaseURL!,
    baseURL,
    loginEndpoint,
    process.env.ADMIN_USERNAME,
    process.env.ADMIN_PASSWORD || '',
    path.join(authDir, 'admin.json')
  );

  await authenticateViaApi(
    apiBaseURL!,
    baseURL,
    loginEndpoint,
    process.env.USER_USERNAME,
    process.env.USER_PASSWORD || '',
    path.join(authDir, 'user.json')
  );
}
