// src/prisma.ts
import { PrismaClient } from '@prisma/client';

// Initialize Prisma Client
const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
});

// Test connection
export const testPrismaConnection = async (): Promise<void> => {
  try {
    const count = await prisma.user.count();
    console.log(`✅ Prisma connected to database. Users count: ${count}`);
  } catch (error: any) {
    console.error('❌ Prisma connection failed:', error.message);
  }
};

export default prisma;
