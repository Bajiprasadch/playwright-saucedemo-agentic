export const envConfig = {
  env: process.env.TEST_ENV || 'qa',
  baseUrl: process.env.BASE_URL || 'https://example.com',
  apiBaseUrl: process.env.API_BASE_URL || 'https://api.example.com',
  authLoginEndpoint: process.env.AUTH_LOGIN_ENDPOINT || '/api/auth/login',
  adminUsername: process.env.ADMIN_USERNAME || '',
  adminPassword: process.env.ADMIN_PASSWORD || '',
  userUsername: process.env.USER_USERNAME || '',
  userPassword: process.env.USER_PASSWORD || '',
};
