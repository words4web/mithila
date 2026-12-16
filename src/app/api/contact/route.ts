import { NextResponse } from 'next/server';
import { contactSchema } from '@/lib/validations';
import { getSupabaseAdmin } from '@/lib/supabase';
import { sendBrevoEmail } from '@/lib/brevo';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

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

    const { name, email, subject, message } = parsed.data;
    const supabase = getSupabaseAdmin();

    const { error: dbError } = await supabase.from('enquiries').insert({
      name,
      email,
      subject,
      message,
    });

    if (dbError) {
      return NextResponse.json(
        { success: false, error: 'Failed to save enquiry' },
        { status: 500 }
      );
    }

    const recipient =
      process.env.RESTAURANT_NOTIFICATION_EMAIL ||
      'mithilaindianrestaurant@gmail.com';

    await sendBrevoEmail({
      to: recipient,
      replyTo: email,
      subject: `Customer Query: ${subject}`,
      htmlContent: `
        <h2>New Customer Enquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    return NextResponse.json(
      { success: true, message: 'Query sent successfully! We will contact you shortly.' },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: 'Unable to process enquiry' },
      { status: 500 }
    );
  }
}
