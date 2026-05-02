import { Gender, Role } from "@prisma/client";

import { createPrismaClient } from "../src/app/lib/prisma";

const prisma = createPrismaClient();

async function createUsers() {
  console.log("\n--- Creating Users ---");

  // Create staff users
  const staffUsers = [
    {
      email: "drdinej@gmail.com",
      mobile: "0765432189",
      password: "$2a$12$6Den2K94xW.2A1wETFeS9OKjqnFjbIGHYFmsADjMiP7i5H6BkatMa",
      role: Role.DOCTOR,
      gender: Gender.MALE,
      name: "Dinej Chandrasiri",
    },
  ];

  for (const user of staffUsers) {
    await prisma.user.create({ data: user });
    console.log(`Created ${user.role.toLowerCase()}: ${user.name}`);
  }
}

async function main() {
  console.log("\nStarting database seeding...");

  await createUsers();
  console.log("\nDatabase seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("Error during seeding:", e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
