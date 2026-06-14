import { NextResponse } from 'next/server';
import { getDB, User } from '@/services/db';

export async function POST(request: Request) {
  try {
    const { emailOrUsername, password } = await request.json();

    if (!emailOrUsername || !password) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }

    const db = await getDB();
    
    // Find user by email or username
    const user = await db.get<User>(
      'SELECT * FROM users WHERE LOWER(email) = LOWER(?) OR LOWER(username) = LOWER(?)', 
      [emailOrUsername, emailOrUsername]
    );

    if (!user || user.passwordHash !== password) {
      return NextResponse.json({ error: 'Invalid email/username or password.' }, { status: 400 });
    }

    const response = NextResponse.json({ 
      success: true, 
      user: { 
        id: user.id, 
        username: user.username, 
        email: user.email 
      } 
    });

    // Set simple dev session cookie
    response.cookies.set('cinegram_session', user.username, {
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 1 week
    });

    return response;
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal server error.' }, { status: 500 });
  }
}
