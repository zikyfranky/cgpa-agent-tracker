
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
  const count = await prisma.topic.count();
  console.log(JSON.stringify({count}));
  await prisma.$disconnect();
}
main();
