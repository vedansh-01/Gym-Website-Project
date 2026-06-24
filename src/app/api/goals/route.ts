import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  const goals = await prisma.fitnessGoal.findMany({ 
    where: { userId: session.user.id }, 
    orderBy: { createdAt: 'desc' } 
  });
  return NextResponse.json(goals);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  
  const body = await req.json();
  const goal = await prisma.fitnessGoal.create({
    data: {
      userId: session.user.id,
      type: body.type,
      title: body.title,
      target: Number(body.target),
      current: Number(body.current || 0),
      unit: body.unit,
      deadline: body.deadline ? new Date(body.deadline) : null,
    }
  });
  return NextResponse.json(goal);
}
