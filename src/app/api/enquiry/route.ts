import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, mobile, email, product } = body ?? {};

    if (!fullName || !mobile || !email || !product) {
      return NextResponse.json(
        { error: 'Please fill in Full Name, Mobile Number, Email Address, and Product.' },
        { status: 400 }
      );
    }

    // Backend integration point: forward to SMTP, CRM, or webhook in production.
    return NextResponse.json(
      {
        ok: true,
        message: 'Enquiry received successfully.',
        referenceId: `UFS-${Date.now()}`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}
