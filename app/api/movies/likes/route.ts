import { NextResponse } from 'next/server';
import { getUserLikedIds } from '@/services/db';
import { cookies } from 'next/headers';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get('cinegram_session')?.value;

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const likedIds = await getUserLikedIds(session);
    return NextResponse.json({ likedIds });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
