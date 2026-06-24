import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  
  const body = await req.json();
  const entry = await prisma.progressEntry.create({
    data: {
      userId: session.user.id,
      weight: body.weight ? Number(body.weight) : null,
      bodyFat: body.bodyFat ? Number(body.bodyFat) : null,
      chest: body.chest ? Number(body.chest) : null,
      waist: body.waist ? Number(body.waist) : null,
      hips: body.hips ? Number(body.hips) : null,
      notes: body.notes || null,
      date: body.date ? new Date(body.date) : new Date(),
    }
  });
  return NextResponse.json(entry);
}
