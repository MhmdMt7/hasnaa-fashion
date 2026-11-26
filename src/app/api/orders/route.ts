import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customer, items, paymentMethod, total } = body || {};

    if (!customer?.fullname || !customer?.phone || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'Missing required customer or cart items.' },
        { status: 400 }
      );
    }

    const orderNumber = `#HS-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    // TODO: Persist order to database (e.g., Supabase / Prisma) and trigger payment gateway webhook
    return NextResponse.json(
      {
        status: 'confirmed',
        orderNumber,
        paymentMethod,
        total,
        createdAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }
}
