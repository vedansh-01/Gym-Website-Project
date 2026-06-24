import { prisma } from '@/lib/prisma';
import ExercisesClient from './ExercisesClient';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export default async function ExercisesPage() {
  const session = await getServerSession(authOptions);
  
  const exercises = await prisma.exercise.findMany({
    orderBy: { name: 'asc' }
  });

  return <ExercisesClient initialExercises={exercises} session={session} />;
}
