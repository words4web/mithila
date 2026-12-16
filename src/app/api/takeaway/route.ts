import { NextResponse } from 'next/server';
import { takeawaySchema } from '@/lib/validations';
import { MENU_MAP } from '@/data/menu';
import { getSupabaseAdmin } from '@/lib/supabase';
import { sendBrevoEmail } from '@/lib/brevo';
import type { CartItem } from '@/types/takeaway';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = takeawaySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation failed',
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const {
      name,
      phone,
      email,
      orderType,
      deliveryAddress,
      pickupTime,
      items,
      specialInstructions,
    } = parsed.data;

    const resolvedItems: CartItem[] = [];
    let totalJpy = 0;

    for (const entry of items) {
      const menuItem = MENU_MAP.get(entry.id);
      if (!menuItem) {
        return NextResponse.json(
          { success: false, error: `Invalid menu item: ${entry.id}` },
          { status: 400 }
        );
      }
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
    const { data: insertedOrder, error: dbError } = await supabase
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
        payment_method: 'counter',
        payment_status: 'PENDING',
        special_instructions: specialInstructions,
      })
      .select('id')
      .single();

    if (dbError) {
      return NextResponse.json(
        { success: false, error: 'Failed to save takeaway order' },
        { status: 500 }
      );
    }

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
    const orderId = insertedOrder?.id ?? '';

    await sendBrevoEmail({
      to: recipient,
      replyTo: email,
      subject: `${orderLabel} Order (${orderType === 'delivery' ? 'Cash on Delivery' : 'Pay at Counter'}): ${name}`,
      htmlContent: `
        <h2>New ${orderLabel} Order</h2>
        <p><strong>Order Type:</strong> ${orderLabel}</p>
        ${orderType === 'delivery' ? `<p><strong>Delivery Address:</strong> ${deliveryAddress}</p>` : ''}
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>${orderType === 'delivery' ? 'Delivery' : 'Pickup'} Time:</strong> ${pickupTime}</p>
        <p><strong>Payment:</strong> ${orderType === 'delivery' ? 'Cash on Delivery' : 'Pay at Counter on Pickup'} (PENDING)</p>
        <p><strong>Total:</strong> ¥${totalJpy.toLocaleString()}</p>
        <ul>${itemsHtml}</ul>
        <p><strong>Special Instructions:</strong> ${specialInstructions || 'None'}</p>
        ${orderId ? `<p><strong>Order Tracking:</strong> /order/${orderId}</p>` : ''}
      `,
    });

    return NextResponse.json(
      {
        orderId,
        success: true,
        message: 'Take Away order received! Pay at the counter when you pick up.',
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: 'Unable to process takeaway order' },
      { status: 500 }
    );
  }
}
