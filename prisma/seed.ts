import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("Admin@123", 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@apanagrow.com" },
    update: {},
    create: {
      name: "ApnaGrow Admin",
      email: "admin@apanagrow.com",
      password,
      role: Role.ADMIN,
    },
  });

  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "kits" },
      update: {},
      create: { name: "Kits", slug: "kits" },
    }),
    prisma.category.upsert({
      where: { slug: "boosters" },
      update: {},
      create: { name: "Boosters", slug: "boosters" },
    }),
    prisma.category.upsert({
      where: { slug: "accessories" },
      update: {},
      create: { name: "Accessories", slug: "accessories" },
    }),
  ]);

  const sampleProduct = await prisma.product.upsert({
    where: { slug: "terrace-garden-starter-kit" },
    update: {},
    create: {
      name: "Terrace Garden Starter Kit",
      slug: "terrace-garden-starter-kit",
      description:
        "Everything you need to start your organic terrace garden with curated soil, seeds, and tools.",
      basePrice: 1999,
      categoryId: categories[0].id,
      stock: 40,
      variants: {
        create: [
          { label: "5 kg", price: 1999, stock: 20 },
          { label: "10 kg", price: 2999, stock: 20 },
        ],
      },
      images: {
        create: [
          {
            url: "https://res.cloudinary.com/demo/image/upload/v1699999999/apanagrow/kit.jpg",
            publicId: "apanagrow/kit",
          },
        ],
      },
    },
  });

  await prisma.product.upsert({
    where: { slug: "organic-growth-booster" },
    update: {},
    create: {
      name: "Organic Growth Booster",
      slug: "organic-growth-booster",
      description: "Neem-based growth booster for vibrant leaves and stronger roots.",
      basePrice: 899,
      categoryId: categories[1].id,
      stock: 100,
      variants: {
        create: [
          { label: "500 ml", price: 899, stock: 50 },
          { label: "1 L", price: 1499, stock: 50 },
        ],
      },
      images: {
        create: [
          {
            url: "https://res.cloudinary.com/demo/image/upload/v1699999999/apanagrow/booster.jpg",
            publicId: "apanagrow/booster",
          },
        ],
      },
    },
  });

  await prisma.product.upsert({
    where: { slug: "bamboo-garden-tool-set" },
    update: {},
    create: {
      name: "Bamboo Garden Tool Set",
      slug: "bamboo-garden-tool-set",
      description: "Hand-crafted bamboo tool set with eco-friendly packaging.",
      basePrice: 1299,
      categoryId: categories[2].id,
      stock: 60,
      variants: {
        create: [{ label: "Standard", price: 1299, stock: 60 }],
      },
      images: {
        create: [
          {
            url: "https://res.cloudinary.com/demo/image/upload/v1699999999/apanagrow/tools.jpg",
            publicId: "apanagrow/tools",
          },
        ],
      },
    },
  });

  await prisma.cart.upsert({
    where: { userId: admin.id },
    update: {},
    create: { userId: admin.id },
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
