import { NextResponse } from 'next/server';
import { bookingSchema } from '@/lib/validations';
import { getSupabaseAdmin } from '@/lib/supabase';
import { sendBrevoEmail } from '@/lib/brevo';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = bookingSchema.safeParse(body);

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

    const { name, phone, email, dateTime, people, specialRequest } = parsed.data;
    const supabase = getSupabaseAdmin();

    const { error: dbError } = await supabase.from('bookings').insert({
      name,
      phone,
      email,
      date_time: dateTime,
      people,
      special_request: specialRequest,
    });

    if (dbError) {
      return NextResponse.json(
        { success: false, error: 'Failed to save booking' },
        { status: 500 }
      );
    }

    const recipient =
      process.env.RESTAURANT_NOTIFICATION_EMAIL ||
      'mithilaindianrestaurant@gmail.com';

    await sendBrevoEmail({
      to: recipient,
      replyTo: email,
      subject: `Table Booking: ${name} (${people} guests)`,
      htmlContent: `
        <h2>New Table Booking Received</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Guests:</strong> ${people}</p>
        <p><strong>Date &amp; Time:</strong> ${dateTime}</p>
        <p><strong>Special Request:</strong> ${specialRequest || 'None'}</p>
      `,
    });

    return NextResponse.json(
      { success: true, message: 'Table booking confirmed! We will contact you shortly.' },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: 'Unable to process booking' },
      { status: 500 }
    );
  }
}
