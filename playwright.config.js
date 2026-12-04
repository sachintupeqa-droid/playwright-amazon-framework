require('dotenv').config();

module.exports = {
  testDir: './tests',
  timeout: 60000,
  retries: 1,
  use: {
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    baseURL: 'https://www.amazon.in'
  },
  reporter: [['html', { open: 'never' }]]
};