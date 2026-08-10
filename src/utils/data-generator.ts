import { faker } from '@faker-js/faker';
import type { EmployeeData } from '../models/employee';

export function createEmployeeData(): EmployeeData {
  const suffix = faker.string.alphanumeric({ length: 7, casing: 'lower' });

  return {
    firstName: faker.person.firstName().replace(/[^A-Za-z]/g, ''),
    middleName: faker.person.firstName().replace(/[^A-Za-z]/g, ''),
    lastName: faker.person.lastName().replace(/[^A-Za-z]/g, ''),
    employeeId: faker.string.numeric({ length: 8, allowLeadingZeros: false }),
    username: `qa_${suffix}`,
    password: 'Test@1234'
  };
}
