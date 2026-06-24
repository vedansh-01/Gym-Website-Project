import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import ProgressClient from './ProgressClient';
import { redirect } from 'next/navigation';

export default async function ProgressPage() {
  const session = await getServerSession(authOptions);
  
  if (!session?.user?.id) {
    redirect('/login');
  }
  
  const entries = await prisma.progressEntry.findMany({
    where: { userId: session.user.id },
    orderBy: { date: 'asc' }
  });

  return <ProgressClient initialEntries={entries} />;
}
