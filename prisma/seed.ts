// prisma/seed.ts
import { PrismaClient, UserRole, MarketCaseStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding data...');

  // 1. Users
  const admin = await prisma.user.upsert({
    where: { email: 'admin@ops.local' },
    update: {},
    create: {
      email: 'admin@ops.local',
      fullName: 'Global Admin',
      role: UserRole.ADMIN,
      countryCode: 'US',
    },
  });

  const manager = await prisma.user.upsert({
    where: { email: 'manager@ops.local' },
    update: {},
    create: {
      email: 'manager@ops.local',
      fullName: 'Vietnam Manager',
      role: UserRole.MANAGER,
      countryCode: 'VN',
    },
  });

  // 2. Market Case
  const case1 = await prisma.marketCase.create({
    data: {
      title: 'Vietnam Q1 Expansion',
      countryCode: 'VN',
      status: MarketCaseStatus.NEGOTIATING,
      createdBy: admin.id,
      policy: { level: 'Silver', support: 'Standard' },
    },
  });

  // 3. Work Order
  await prisma.workOrder.create({
    data: {
      marketCaseId: case1.id,
      title: 'Initial Venue Research',
      description: 'Find top 3 hotels in Hanoi for the seminar.',
      createdBy: manager.id,
    },
  });

  console.log('Seed complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
