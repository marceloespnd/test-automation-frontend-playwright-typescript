import { test } from '../src/fixtures/auth.fixture';
import { createEmployeeData } from '../src/utils/data-generator';

test.describe('Cadastro de funcionário no OrangeHRM', () => {
  test('@functional @regression cadastro completo de novo funcionário', async ({ authenticatedEmployeePage }) => {
    const employee = createEmployeeData();

    await test.step('Cadastrar funcionário com credenciais de acesso', async () => {
      await authenticatedEmployeePage.createEmployee(employee);
    });
  });

  test('@functional @regression cadastro com upload de foto', async ({ authenticatedEmployeePage }) => {
    const employee = createEmployeeData();

    await authenticatedEmployeePage.createEmployee(employee, {
      photoPath: 'test-data/images/photoEmployee.jpg'
    });
  });
});
