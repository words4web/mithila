import { NextResponse } from 'next/server';
import { z } from 'zod';
import { takeawayItemSchema } from '@/lib/validations';
import { MENU_MAP } from '@/data/menu';
import { createPayPalOrder } from '@/lib/paypal';

const createOrderSchema = z.object({
  items: z.array(takeawayItemSchema).min(1),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = createOrderSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid cart items' },
        { status: 400 }
      );
    }

    let totalJpy = 0;
    for (const entry of parsed.data.items) {
      const menuItem = MENU_MAP.get(entry.id);
      if (!menuItem) {
        return NextResponse.json(
          { success: false, error: `Invalid menu item: ${entry.id}` },
          { status: 400 }
        );
      }
      totalJpy += menuItem.priceYen * entry.quantity;
    }

    const orderId = await createPayPalOrder(totalJpy);

    return NextResponse.json({
      success: true,
      data: { orderId, totalJpy },
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Unable to create PayPal order' },
      { status: 500 }
    );
  }
}
