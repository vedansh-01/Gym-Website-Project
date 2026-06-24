import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  
  const body = await req.json();
  const updated = await prisma.fitnessGoal.update({
    where: { id: params.id, userId: session.user.id },
    data: {
      current: body.current !== undefined ? Number(body.current) : undefined,
      status: body.status,
    }
  });
  return NextResponse.json(updated);
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  
  await prisma.fitnessGoal.delete({
    where: { id: params.id, userId: session.user.id }
  });
  return NextResponse.json({ success: true });
}
