import { NextResponse } from 'next/server';
import { getDB, createUser, User } from '@/services/db';

export async function POST(request: Request) {
  try {
    const { username, email, password } = await request.json();

    if (!username || !email || !password) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }

    const db = await getDB();
    
    // Check if email already exists
    const emailExists = await db.get('SELECT id FROM users WHERE LOWER(email) = LOWER(?)', email);
    if (emailExists) {
      return NextResponse.json({ error: 'Email already registered.' }, { status: 400 });
    }

    // Check if username already exists
    const usernameExists = await db.get('SELECT id FROM users WHERE LOWER(username) = LOWER(?)', username);
    if (usernameExists) {
      return NextResponse.json({ error: 'Username already taken.' }, { status: 400 });
    }

    const newUser: User = {
      id: Math.random().toString(36).substring(2, 11),
      username,
      email,
      passwordHash: password, // For mock dev DB, store directly
      createdAt: new Date().toISOString()
    };

    await createUser(newUser);

    return NextResponse.json({ success: true, user: { username, email } });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal server error.' }, { status: 500 });
  }
}
