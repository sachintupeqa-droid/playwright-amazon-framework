const LoginPage = require('../pages/LoginPage');

async function amazonLogin(page) {
  const email = process.env.AMAZON_EMAIL;
  const password = process.env.AMAZON_PASSWORD;

  if (!email || !password) {
    throw new Error(
      '❌ AMAZON_EMAIL or AMAZON_PASSWORD is missing. Check your .env file'
    );
  }

  const login = new LoginPage(page);
  await page.goto('/');
  await login.login(email, password);
}

module.exports = { amazonLogin };