import { NextResponse } from 'next/server';
import { getLikes, toggleLike } from '@/services/db';
import { cookies } from 'next/headers';

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const cookieStore = await cookies();
    const session = cookieStore.get('cinegram_session')?.value;

    const data = await getLikes(id, session);
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const cookieStore = await cookies();
    const session = cookieStore.get('cinegram_session')?.value;

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized. Please login to like movies.' }, { status: 401 });
    }

    await toggleLike(id, session);
    const data = await getLikes(id, session);

    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
