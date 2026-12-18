import { faker } from '@faker-js/faker';
// faker.seed(42);  //use only for get fixed data everytime

export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export function generateCustomer(overrides: Partial<Customer> = {}): Customer {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    postalCode: faker.location.zipCode(),
    ...overrides,
  };
}