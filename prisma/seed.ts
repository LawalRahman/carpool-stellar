import { PrismaClient, Role, TripStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create an Admin
  const admin = await prisma.user.upsert({
    where: { walletAddress: 'GDADMIN1234567890' },
    update: {},
    create: {
      walletAddress: 'GDADMIN1234567890',
      email: 'admin@droplink.app',
      name: 'Admin User',
      role: Role.ADMIN,
    },
  });

  // Create a Driver
  const driver = await prisma.user.create({
    data: {
      walletAddress: 'GDDRIVER1234567890',
      email: 'driver1@gmail.com',
      name: 'John Driver',
      role: Role.DRIVER,
      driverProfile: {
        create: {
          vehicleModel: 'Toyota Hiace 2022',
          vehiclePlate: 'LAG-123-XY',
          reputationScore: 95,
        },
      },
    },
  });

  // Create a Parent
  const parent = await prisma.user.create({
    data: {
      walletAddress: 'GDPARENT1234567890',
      email: 'parent1@gmail.com',
      name: 'Sarah Parent',
      role: Role.PARENT,
      parentProfile: {
        create: {
          children: 2,
          location: 'Victoria Island, Lagos',
        },
      },
    },
  });

  // Create a Route
  const route = await prisma.route.create({
    data: {
      name: 'Morning School Run - Route A',
      startPoint: 'Victoria Island',
      endPoint: 'Ikoyi International School',
      pricePerMonth: 150.0,
    },
  });

  console.log({ admin, driver, parent, route });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
