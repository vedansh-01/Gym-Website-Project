import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { razorpay, RAZORPAY_KEY_ID } from '@/lib/razorpay';

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { planId } = await req.json();
    if (!planId) {
      return NextResponse.json({ message: 'Missing planId' }, { status: 400 });
    }

    const plan = await prisma.plan.findUnique({ where: { id: planId } });
    if (!plan || !plan.active) {
      return NextResponse.json({ message: 'Invalid or inactive plan' }, { status: 400 });
    }

    const amountInPaise = Math.round(plan.price * 100);

    // Check if keys are default placeholders
    const isMock = !RAZORPAY_KEY_ID || RAZORPAY_KEY_ID.includes('rzp_test_yourkey') || RAZORPAY_KEY_ID.includes('xxxxxxxx');

    let orderId = `order_mock_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    
    if (!isMock) {
      const order = await razorpay.orders.create({
        amount: amountInPaise,
        currency: 'INR',
        receipt: `receipt_${session.user.id}_${Date.now()}`,
      });
      orderId = order.id;
    }

    // Record the payment
    await prisma.payment.create({
      data: {
        userId: session.user.id,
        amount: plan.price,
        currency: 'INR',
        status: 'PENDING',
        razorpayOrderId: orderId,
        description: `Subscription to ${plan.name} plan`,
      }
    });

    return NextResponse.json({
      orderId,
      amount: amountInPaise,
      currency: 'INR',
      isMock,
      keyId: RAZORPAY_KEY_ID
    });

  } catch (error) {
    console.error('Create order error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
