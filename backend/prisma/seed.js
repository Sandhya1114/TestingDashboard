const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create role permissions
  const rolePermissions = [
    {
      role: 'SUPER_ADMIN',
      permissions: [
        'CREATE_USER',
        'READ_USER',
        'UPDATE_USER',
        'DELETE_USER',
        'MANAGE_ROLES',
        'VIEW_DASHBOARD',
        'MANAGE_CONTENT',
        'VIEW_REPORTS',
        'FULL_ACCESS'
      ]
    },
    {
      role: 'ADMIN',
      permissions: [
        'CREATE_USER',
        'READ_USER',
        'UPDATE_USER',
        'VIEW_DASHBOARD',
        'MANAGE_CONTENT',
        'VIEW_REPORTS'
      ]
    },
    {
      role: 'USER',
      permissions: [
        'READ_USER',
        'VIEW_DASHBOARD'
      ]
    },
    {
      role: 'NORMAL',
      permissions: [
        'VIEW_DASHBOARD'
      ]
    }
  ];

  for (const rp of rolePermissions) {
    await prisma.rolePermission.upsert({
      where: { role: rp.role },
      update: { permissions: rp.permissions },
      create: rp
    });
  }

  console.log('✓ Role permissions created');

  // Create sample users
  const hashedPassword = await bcrypt.hash('password123', 10);

  const users = [
    {
      email: 'superadmin@example.com',
      password: hashedPassword,
      firstName: 'Super',
      lastName: 'Admin',
      role: 'SUPER_ADMIN'
    },
    {
      email: 'admin@example.com',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: 'ADMIN'
    },
    {
      email: 'user@example.com',
      password: hashedPassword,
      firstName: 'Regular',
      lastName: 'User',
      role: 'USER'
    },
    {
      email: 'normal@example.com',
      password: hashedPassword,
      firstName: 'Normal',
      lastName: 'User',
      role: 'NORMAL'
    }
  ];

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: user
    });
  }

  console.log('✓ Sample users created');
  console.log('\nLogin credentials (all users):');
  console.log('Password: password123');
  console.log('\nAccounts:');
  console.log('- superadmin@example.com (SUPER_ADMIN)');
  console.log('- admin@example.com (ADMIN)');
  console.log('- user@example.com (USER)');
  console.log('- normal@example.com (NORMAL)');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
