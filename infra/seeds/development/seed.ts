/**
 * Development seed — fictional data for local development.
 *
 * Run: pnpm exec ts-node infra/seeds/development/seed.ts
 */

import { PrismaClient } from '@prisma/client';
import * as crypto from 'crypto';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding development database...');

  // ---------------------------------------------------------------------------
  // Roles and Permissions
  // ---------------------------------------------------------------------------
  const adminRole = await prisma.role.upsert({
    where: { name: 'admin' },
    update: {},
    create: { name: 'admin', description: 'Full system access' },
  });

  const staffRole = await prisma.role.upsert({
    where: { name: 'staff' },
    update: {},
    create: { name: 'staff', description: 'Day-to-day inventory operations' },
  });

  const permissions = await Promise.all([
    prisma.permission.upsert({
      where: { name: 'inventory:read' },
      update: {},
      create: { name: 'inventory:read', module: 'inventory', action: 'read', description: 'View inventory items' },
    }),
    prisma.permission.upsert({
      where: { name: 'inventory:write' },
      update: {},
      create: { name: 'inventory:write', module: 'inventory', action: 'write', description: 'Create/update inventory items' },
    }),
    prisma.permission.upsert({
      where: { name: 'catalog:read' },
      update: {},
      create: { name: 'catalog:read', module: 'catalog', action: 'read', description: 'View catalog' },
    }),
    prisma.permission.upsert({
      where: { name: 'catalog:write' },
      update: {},
      create: { name: 'catalog:write', module: 'catalog', action: 'write', description: 'Manage catalog' },
    }),
    prisma.permission.upsert({
      where: { name: 'audit:read' },
      update: {},
      create: { name: 'audit:read', module: 'audit', action: 'read', description: 'View audit log' },
    }),
  ]);

  // Assign all permissions to admin
  for (const permission of permissions) {
    await prisma.rolePermission.upsert({
      where: { roleId_permissionId: { roleId: adminRole.id, permissionId: permission.id } },
      update: {},
      create: { roleId: adminRole.id, permissionId: permission.id },
    });
  }

  // Staff gets read + write on inventory
  for (const perm of permissions.filter((p) => p.module === 'inventory' || p.module === 'catalog')) {
    await prisma.rolePermission.upsert({
      where: { roleId_permissionId: { roleId: staffRole.id, permissionId: perm.id } },
      update: {},
      create: { roleId: staffRole.id, permissionId: perm.id },
    });
  }

  console.log('  ✓ Roles and permissions');

  // ---------------------------------------------------------------------------
  // Users (fictional)
  // ---------------------------------------------------------------------------
  // NOTE: Use bcrypt in production. This is dev-only SHA256 for simplicity.
  const hashPassword = (pw: string) => crypto.createHash('sha256').update(pw).digest('hex');

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@example.local' },
    update: {},
    create: {
      email: 'admin@example.local',
      passwordHash: hashPassword('dev-password-change-me'),
      name: 'Admin User',
      isActive: true,
    },
  });

  await prisma.user.upsert({
    where: { email: 'staff@example.local' },
    update: {},
    create: {
      email: 'staff@example.local',
      passwordHash: hashPassword('dev-password-change-me'),
      name: 'Staff Member',
      isActive: true,
    },
  });

  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: adminUser.id, roleId: adminRole.id } },
    update: {},
    create: { userId: adminUser.id, roleId: adminRole.id },
  });

  console.log('  ✓ Users');

  // ---------------------------------------------------------------------------
  // Catalog — Categories
  // ---------------------------------------------------------------------------
  const categoryCPU = await prisma.category.upsert({
    where: { slug: 'cpu' },
    update: {},
    create: { name: 'Processors (CPU)', slug: 'cpu', sortOrder: 1 },
  });

  const categoryGPU = await prisma.category.upsert({
    where: { slug: 'gpu' },
    update: {},
    create: { name: 'Graphics Cards (GPU)', slug: 'gpu', sortOrder: 2 },
  });

  const categoryRAM = await prisma.category.upsert({
    where: { slug: 'ram' },
    update: {},
    create: { name: 'Memory (RAM)', slug: 'ram', sortOrder: 3 },
  });

  const categoryStorage = await prisma.category.upsert({
    where: { slug: 'storage' },
    update: {},
    create: { name: 'Storage', slug: 'storage', sortOrder: 4 },
  });

  console.log('  ✓ Categories');

  // ---------------------------------------------------------------------------
  // Brands
  // ---------------------------------------------------------------------------
  const brandAMD = await prisma.brand.upsert({
    where: { slug: 'amd' },
    update: {},
    create: { name: 'AMD', slug: 'amd' },
  });

  const brandNvidia = await prisma.brand.upsert({
    where: { slug: 'nvidia' },
    update: {},
    create: { name: 'NVIDIA', slug: 'nvidia' },
  });

  const brandIntel = await prisma.brand.upsert({
    where: { slug: 'intel' },
    update: {},
    create: { name: 'Intel', slug: 'intel' },
  });

  console.log('  ✓ Brands');

  // ---------------------------------------------------------------------------
  // Product Families and Variants (fictional SKUs)
  // ---------------------------------------------------------------------------
  const familyRX6700 = await prisma.productFamily.upsert({
    where: { slug: 'amd-rx-6700-xt' },
    update: {},
    create: {
      name: 'AMD Radeon RX 6700 XT',
      slug: 'amd-rx-6700-xt',
      categoryId: categoryGPU.id,
      brandId: brandAMD.id,
    },
  });

  const variantRX6700 = await prisma.productVariant.upsert({
    where: { sku: 'AMD-RX6700XT-12G-REF' },
    update: {},
    create: {
      name: 'AMD Radeon RX 6700 XT Reference 12GB',
      sku: 'AMD-RX6700XT-12G-REF',
      productFamilyId: familyRX6700.id,
      attributes: { vram_gb: 12, bus_width: 192, tdp_w: 230 },
    },
  });

  const familyRyzen5600 = await prisma.productFamily.upsert({
    where: { slug: 'amd-ryzen-5-5600' },
    update: {},
    create: {
      name: 'AMD Ryzen 5 5600',
      slug: 'amd-ryzen-5-5600',
      categoryId: categoryCPU.id,
      brandId: brandAMD.id,
    },
  });

  const variantRyzen5600 = await prisma.productVariant.upsert({
    where: { sku: 'AMD-R5-5600-BOX' },
    update: {},
    create: {
      name: 'AMD Ryzen 5 5600 (Box)',
      sku: 'AMD-R5-5600-BOX',
      productFamilyId: familyRyzen5600.id,
      attributes: { cores: 6, threads: 12, base_clock_ghz: 3.5, boost_clock_ghz: 4.4, tdp_w: 65 },
    },
  });

  console.log('  ✓ Product families and variants');

  // ---------------------------------------------------------------------------
  // Storage Locations (fictional)
  // ---------------------------------------------------------------------------
  const zoneA = await prisma.storageLocation.upsert({
    where: { code: 'ZONE-A' },
    update: {},
    create: { code: 'ZONE-A', name: 'Zone A', type: 'zone' },
  });

  const shelfA1 = await prisma.storageLocation.upsert({
    where: { code: 'A-01' },
    update: {},
    create: { code: 'A-01', name: 'Shelf A-01', type: 'shelf', parentId: zoneA.id },
  });

  const binA1_01 = await prisma.storageLocation.upsert({
    where: { code: 'A-01-01' },
    update: {},
    create: { code: 'A-01-01', name: 'Bin A-01-01', type: 'bin', parentId: shelfA1.id },
  });

  console.log('  ✓ Storage locations');

  // ---------------------------------------------------------------------------
  // Inventory Items (fictional)
  // ---------------------------------------------------------------------------
  await prisma.inventoryItem.upsert({
    where: { internalCode: 'INV-2024-00001' },
    update: {},
    create: {
      internalCode: 'INV-2024-00001',
      productVariantId: variantRX6700.id,
      status: 'AVAILABLE',
      condition: 'GOOD',
      description: 'Sample GPU — working, minor cosmetic wear on bracket',
      purchasePrice: '49.00',
      sellingPrice: '89.00',
      currency: 'PLN',
      storageLocationId: binA1_01.id,
      sourceType: 'purchase',
    },
  });

  await prisma.inventoryItem.upsert({
    where: { internalCode: 'INV-2024-00002' },
    update: {},
    create: {
      internalCode: 'INV-2024-00002',
      productVariantId: variantRyzen5600.id,
      status: 'RECEIVED',
      condition: 'UNKNOWN',
      description: 'Sample CPU — needs testing',
      purchasePrice: '30.00',
      currency: 'PLN',
      sourceType: 'purchase',
    },
  });

  console.log('  ✓ Inventory items');

  console.log('\nDevelopment seed complete.');
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
