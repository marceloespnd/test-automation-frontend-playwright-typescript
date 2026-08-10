import { test, expect } from '../src/fixtures/auth.fixture';

const validCredentials = [
  { username: 'Admin', password: 'admin123' },
  { username: 'admin', password: 'admin123' },
  { username: 'ADMIN', password: 'admin123' }
];

const invalidCredentials = [
  { username: 'admin', password: 'errado123' },
  { username: 'errado', password: 'admin123' },
  { username: 'ADMIN', password: 'admin124' },
  { username: 'ADMIN', password: 'admin125' }
];

test.describe('Login no OrangeHRM', () => {
  for (const credentials of validCredentials) {
    test(`@functional @smoke login válido: ${credentials.username}`, async ({ loginPage }) => {
      await test.step('Acessar a página de login', async () => {
        await loginPage.goto();
      });

      await test.step('Informar credenciais válidas', async () => {
        await loginPage.login(credentials.username, credentials.password);
      });

      await test.step('Validar redirecionamento para a dashboard', async () => {
        await loginPage.expectDashboard();
      });
    });
  }

  for (const credentials of invalidCredentials) {
    test(`@functional @regression login inválido: ${credentials.username}/${credentials.password}`, async ({ loginPage, page }) => {
      await loginPage.goto();
      await loginPage.login(credentials.username, credentials.password);
      await loginPage.expectInvalidCredentials();
      await expect(page).toHaveURL(/auth\/login/);
    });
  }
});
