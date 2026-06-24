import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  
  const body = await req.json();
  const log = await prisma.workoutLog.create({
    data: {
      userId: session.user.id,
      exerciseId: body.exerciseId,
      sets: Number(body.sets),
      reps: Number(body.reps),
      weight: body.weight ? Number(body.weight) : null,
      duration: body.duration ? Number(body.duration) : null,
      notes: body.notes || null,
      date: body.date ? new Date(body.date) : new Date(),
    }
  });
  return NextResponse.json(log);
}
