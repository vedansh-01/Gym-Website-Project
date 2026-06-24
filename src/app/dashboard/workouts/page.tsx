import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import WorkoutLoggerClient from './WorkoutLoggerClient';
import { redirect } from 'next/navigation';

export default async function WorkoutLoggerPage() {
  const session = await getServerSession(authOptions);
  
  if (!session?.user?.id) {
    redirect('/login');
  }
  
  const exercises = await prisma.exercise.findMany({
    orderBy: { name: 'asc' },
    select: { id: true, name: true, muscleGroup: true }
  });

  const logs = await prisma.workoutLog.findMany({
    where: { userId: session.user.id },
    include: { exercise: true },
    orderBy: { date: 'desc' }
  });

  return <WorkoutLoggerClient exercises={exercises} initialLogs={logs} />;
}
