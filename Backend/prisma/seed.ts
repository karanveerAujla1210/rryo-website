import { PrismaClient } from '@prisma/client';
import { hashPassword } from '@utils/auth';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create roles
  const superAdminRole = await prisma.role.upsert({
    where: { name: 'super_admin' },
    update: {},
    create: {
      name: 'super_admin',
      description: 'Super Administrator',
    },
  });

  const adminRole = await prisma.role.upsert({
    where: { name: 'admin' },
    update: {},
    create: {
      name: 'admin',
      description: 'Administrator',
    },
  });

  const creditRole = await prisma.role.upsert({
    where: { name: 'credit_manager' },
    update: {},
    create: {
      name: 'credit_manager',
      description: 'Credit Manager',
    },
  });

  const userRole = await prisma.role.upsert({
    where: { name: 'user' },
    update: {},
    create: {
      name: 'user',
      description: 'Regular User',
    },
  });

  // Create permissions
  const permissions = [
    { name: 'users:read', resource: 'users', action: 'read' },
    { name: 'users:create', resource: 'users', action: 'create' },
    { name: 'users:update', resource: 'users', action: 'update' },
    { name: 'users:delete', resource: 'users', action: 'delete' },
    { name: 'customers:read', resource: 'customers', action: 'read' },
    { name: 'customers:create', resource: 'customers', action: 'create' },
    { name: 'customers:update', resource: 'customers', action: 'update' },
    { name: 'customers:delete', resource: 'customers', action: 'delete' },
    { name: 'loans:read', resource: 'loans', action: 'read' },
    { name: 'loans:create', resource: 'loans', action: 'create' },
    { name: 'loans:approve', resource: 'loans', action: 'approve' },
    { name: 'loans:reject', resource: 'loans', action: 'reject' },
  ];

  for (const perm of permissions) {
    await prisma.permission.upsert({
      where: { name: perm.name },
      update: {},
      create: perm,
    });
  }

  // Create demo organization
  const org = await prisma.organization.upsert({
    where: { email: 'demo@rryo.com' },
    update: {},
    create: {
      name: 'RRYO Demo Organization',
      email: 'demo@rryo.com',
      type: 'FINTECH',
      isActive: true,
      isVerified: true,
    },
  });

  // Create demo user
  const demoUser = await prisma.user.upsert({
    where: { email: 'admin@demo.rryo.com' },
    update: {},
    create: {
      email: 'admin@demo.rryo.com',
      firstName: 'Demo',
      lastName: 'Admin',
      password: await hashPassword('Demo@1234567'),
      organizationId: org.id,
      roleId: superAdminRole.id,
      emailVerified: new Date(),
    },
  });

  console.log('✅ Database seeded successfully!');
  console.log(`
    Demo Credentials:
    Email: admin@demo.rryo.com
    Password: Demo@1234567
  `);
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
