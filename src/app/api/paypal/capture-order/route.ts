import { NextResponse } from 'next/server';
import { z } from 'zod';
import { takeawaySchema } from '@/lib/validations';
import { MENU_MAP } from '@/data/menu';
import { capturePayPalOrder } from '@/lib/paypal';
import { getSupabaseAdmin } from '@/lib/supabase';
import { sendBrevoEmail } from '@/lib/brevo';
import type { CartItem } from '@/types/takeaway';

const captureSchema = takeawaySchema.extend({
  orderId: z.string().min(1),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = captureSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid order payload' },
        { status: 400 }
      );
    }

    const {
      orderId,
      name,
      phone,
      email,
      orderType,
      deliveryAddress,
      pickupTime,
      items,
      specialInstructions,
    } = parsed.data;

    const capture = await capturePayPalOrder(orderId);
    if (capture.status !== 'COMPLETED') {
      return NextResponse.json(
        { success: false, error: `Payment not completed (${capture.status})` },
        { status: 400 }
      );
    }

    const resolvedItems: CartItem[] = [];
    let totalJpy = 0;

    for (const entry of items) {
      const menuItem = MENU_MAP.get(entry.id);
      if (!menuItem) continue;
      totalJpy += menuItem.priceYen * entry.quantity;
      resolvedItems.push({
        id: menuItem.id,
        name: menuItem.name.en,
        priceYen: menuItem.priceYen,
        priceFormatted: menuItem.priceFormatted,
        src: menuItem.src,
        quantity: entry.quantity,
      });
    }

    const supabase = getSupabaseAdmin();
    const { data: insertedOrder } = await supabase
      .from('takeaway_orders')
      .insert({
        name,
        phone,
        email,
        order_type: orderType,
        delivery_address: orderType === 'delivery' ? deliveryAddress : null,
        order_status: 'RECEIVED',
        pickup_time: pickupTime,
        items: resolvedItems,
        total_jpy: totalJpy,
        payment_method: 'paypal',
        payment_status: 'PAID',
        paypal_order_id: capture.id,
        special_instructions: specialInstructions,
      })
      .select('id')
      .single();

    const recipient =
      process.env.RESTAURANT_NOTIFICATION_EMAIL ||
      'mithilaindianrestaurant@gmail.com';

    const itemsHtml = resolvedItems
      .map(
        (item) =>
          `<li>${item.name} × ${item.quantity} — ¥${(
            item.priceYen * item.quantity
          ).toLocaleString()}</li>`
      )
      .join('');

    const orderLabel =
      orderType === 'delivery' ? 'Home Delivery' : 'Take Away / Pickup';
    const dbOrderId = insertedOrder?.id ?? '';

    await sendBrevoEmail({
      to: recipient,
      replyTo: email,
      subject: `${orderLabel} Order (PAID via PayPal): ${name}`,
      htmlContent: `
        <h2>New Paid ${orderLabel} Order</h2>
        <p><strong>Order Type:</strong> ${orderLabel}</p>
        ${orderType === 'delivery' ? `<p><strong>Delivery Address:</strong> ${deliveryAddress}</p>` : ''}
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>${orderType === 'delivery' ? 'Delivery' : 'Pickup'} Time:</strong> ${pickupTime}</p>
        <p><strong>Payment:</strong> PayPal (PAID — ${capture.id})</p>
        <p><strong>Total:</strong> ¥${totalJpy.toLocaleString()}</p>
        <ul>${itemsHtml}</ul>
        ${dbOrderId ? `<p><strong>Order Tracking:</strong> /order/${dbOrderId}</p>` : ''}
        <p><strong>Special Instructions:</strong> ${specialInstructions || 'None'}</p>
      `,
    });

    return NextResponse.json({
      success: true,
      orderId: dbOrderId,
      data: { orderId: capture.id, status: capture.status },
      message: 'Payment successful! Your order is confirmed.',
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Unable to capture PayPal payment' },
      { status: 500 }
    );
  }
}
