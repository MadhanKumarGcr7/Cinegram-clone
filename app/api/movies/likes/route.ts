import { NextResponse } from 'next/server';
import { getDB } from '@/services/db';
import { cookies } from 'next/headers';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get('cinegram_session')?.value;

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDB();
    const likedRows = await db.all<{ movie_id: string }[]>(
      'SELECT movie_id FROM movie_likes WHERE username = ?',
      session
    );
    
    const likedIds = likedRows.map(row => row.movie_id);
    return NextResponse.json({ likedIds });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
