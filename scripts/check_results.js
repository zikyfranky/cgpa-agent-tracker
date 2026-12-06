
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const results = await prisma.result.findMany();
  const state = await prisma.userState.findFirst({
    include: { user: true }
  });

  const anchorLevel = state?.currentLevel || 300;
  const anchorSemester = state?.currentSemester || 'Second Semester';

  const semesterRank = (sem) => sem === 'First Semester' ? 1 : 2;
  const targetRank = semesterRank(anchorSemester);

  let totalQP = 0;
  let totalUnits = 0;
  let included = [];

  results.forEach(res => {
    if (res.grade === 'PENDING' || !res.grade) return;
    
    if (res.level > anchorLevel) return;
    if (res.level === anchorLevel && semesterRank(res.semester) > targetRank) return;

    totalQP += (res.units * res.gradePoint);
    totalUnits += res.units;
    included.push(res.courseCode);
  });

  const cgpa = totalUnits === 0 ? 0 : (totalQP / totalUnits).toFixed(2);

  console.log(JSON.stringify({
    cgpa,
    totalQP,
    totalUnits,
    anchor: `${anchorLevel}L ${anchorSemester}`,
    courseCount: included.length,
    courses: included
  }, null, 2));
}

main().catch(e => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
