import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';
import { generateGymCardNumber } from '@/lib/razorpay';

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { orderId, paymentId, signature, planId } = await req.json();
    if (!orderId || !paymentId || !signature || !planId) {
      return NextResponse.json({ message: 'Missing parameters' }, { status: 400 });
    }

    const isMock = orderId.startsWith('order_mock_');

    if (isMock) {
      if (signature !== 'mock_signature') {
        return NextResponse.json({ message: 'Invalid mock signature' }, { status: 400 });
      }
    } else {
      const secret = process.env.RAZORPAY_KEY_SECRET;
      if (!secret) {
        return NextResponse.json({ message: 'Missing Razorpay Secret' }, { status: 500 });
      }
      
      const generatedSignature = crypto
        .createHmac('sha256', secret)
        .update(orderId + "|" + paymentId)
        .digest('hex');

      if (generatedSignature !== signature) {
        return NextResponse.json({ message: 'Invalid signature' }, { status: 400 });
      }
    }

    // Verify payment in DB
    const payment = await prisma.payment.findFirst({
      where: { razorpayOrderId: orderId, userId: session.user.id, status: 'PENDING' }
    });

    if (!payment) {
      return NextResponse.json({ message: 'Payment record not found or already processed' }, { status: 400 });
    }

    // Get the plan to set duration
    const plan = await prisma.plan.findUnique({ where: { id: planId } });
    if (!plan) {
      return NextResponse.json({ message: 'Plan not found' }, { status: 404 });
    }

    const startDate = new Date();
    const endDate = new Date();
    endDate.setMonth(endDate.getMonth() + plan.duration);

    // Create membership & mark payment SUCCESS transactionally
    await prisma.$transaction(async (tx) => {
      const membership = await tx.membership.create({
        data: {
          userId: session.user.id,
          planId: plan.id,
          status: 'ACTIVE',
          cardNumber: generateGymCardNumber(session.user.id),
          startDate,
          endDate,
          autoRenew: true
        }
      });

      await tx.payment.update({
        where: { id: payment.id },
        data: {
          status: 'SUCCESS',
          razorpayPaymentId: paymentId,
          razorpaySignature: signature,
          membershipId: membership.id
        }
      });
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Verify payment error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
