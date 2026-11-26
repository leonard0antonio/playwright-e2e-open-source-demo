import { faker } from 'faker';

export function generateRandomUser() {
  return {
    name: faker.name.fullName(),
    email: faker.internet.email(),
    phone: faker.phone.number(),
    address: faker.address.streetAddress(),
  };
}