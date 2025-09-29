import { NextResponse } from 'next/server';
import { waitlistEmails } from '@/db/schema';
import { db } from '@/db';
import { z } from 'zod'

const waitlistSchema = z.object({
  email: z.email().trim().toLowerCase().nonempty(),
});

export async function POST(request: Request) {
  try {
    const data = await request.json();
    console.log(data)
    const { email } = waitlistSchema.parse(data);
    console.log(email)

    await db
      .insert(waitlistEmails)
      .values({ email })
      .onConflictDoNothing();

    return NextResponse.json(
      { message: 'Email successfully added to the waitlist.' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error adding email to waitlist:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
