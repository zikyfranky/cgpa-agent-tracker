
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
  const oneHourAgo = new Date(Date.now() - 3600000);
  // Based on session search, Topic has columns like title, courseCode, etc. 
  // Let's check for newly created ones (UNSEEN is default for new ones per session search)
  const newTopics = await prisma.topic.findMany({
    where: {
      status: 'UNSEEN',
    },
    take: 10,
    orderBy: { id: 'desc' }
  });
  console.log(JSON.stringify({newTopics}));
  await prisma.$disconnect();
}
main();
