/**
 * Testing seed — minimal, deterministic, well-known IDs.
 * Used in integration and e2e test setups.
 */

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Well-known UUIDs for test references
export const TEST_IDS = {
  adminRole: '00000000-0000-0000-0000-000000000001',
  adminUser: '00000000-0000-0000-0000-000000000010',
  categoryGPU: '00000000-0000-0000-0000-000000000100',
  brandAMD: '00000000-0000-0000-0000-000000000200',
  productFamily: '00000000-0000-0000-0000-000000000300',
  productVariant: '00000000-0000-0000-0000-000000000400',
  inventoryItem1: '00000000-0000-0000-0000-000000000500',
};

async function main() {
  // Minimal role
  await prisma.role.upsert({
    where: { name: 'test-admin' },
    update: {},
    create: { id: TEST_IDS.adminRole, name: 'test-admin', description: 'Test admin role' },
  });

  // One category
  await prisma.category.upsert({
    where: { slug: 'test-gpu' },
    update: {},
    create: { id: TEST_IDS.categoryGPU, name: 'Test GPU', slug: 'test-gpu' },
  });

  // One brand
  await prisma.brand.upsert({
    where: { slug: 'test-brand' },
    update: {},
    create: { id: TEST_IDS.brandAMD, name: 'Test Brand', slug: 'test-brand' },
  });

  // One product family
  await prisma.productFamily.upsert({
    where: { slug: 'test-product-family' },
    update: {},
    create: {
      id: TEST_IDS.productFamily,
      name: 'Test Product Family',
      slug: 'test-product-family',
      categoryId: TEST_IDS.categoryGPU,
      brandId: TEST_IDS.brandAMD,
    },
  });

  // One product variant
  await prisma.productVariant.upsert({
    where: { sku: 'TEST-SKU-001' },
    update: {},
    create: {
      id: TEST_IDS.productVariant,
      name: 'Test Variant',
      sku: 'TEST-SKU-001',
      productFamilyId: TEST_IDS.productFamily,
      attributes: { test: true },
    },
  });

  console.log('Testing seed complete.');
}

main()
  .catch((e) => {
    console.error('Test seed failed:', e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
