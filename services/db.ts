import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'dev-db.sqlite');

export interface User {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

let dbInstance: Database | null = null;

export async function getDB() {
  if (dbInstance) return dbInstance;
  
  dbInstance = await open({
    filename: DB_PATH,
    driver: sqlite3.Database
  });

  await dbInstance.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      passwordHash TEXT NOT NULL,
      createdAt TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS movie_likes (
      username TEXT NOT NULL,
      movie_id TEXT NOT NULL,
      PRIMARY KEY (username, movie_id)
    );
  `);

  return dbInstance;
}

export async function getUserByEmail(email: string): Promise<User | undefined> {
  const db = await getDB();
  return db.get<User>('SELECT * FROM users WHERE email = ?', email);
}

export async function createUser(user: User): Promise<void> {
  const db = await getDB();
  await db.run(
    'INSERT INTO users (id, username, email, passwordHash, createdAt) VALUES (?, ?, ?, ?, ?)',
    [user.id, user.username, user.email, user.passwordHash, user.createdAt]
  );
}

export async function getLikes(movieId: string, username?: string): Promise<{ count: number, userLiked: boolean }> {
  const db = await getDB();
  const countRow = await db.get<{ count: number }>('SELECT COUNT(*) as count FROM movie_likes WHERE movie_id = ?', movieId);
  let userLiked = false;
  if (username) {
    const likeRow = await db.get('SELECT 1 FROM movie_likes WHERE movie_id = ? AND username = ?', [movieId, username]);
    userLiked = !!likeRow;
  }
  return { count: countRow?.count || 0, userLiked };
}

export async function toggleLike(movieId: string, username: string): Promise<boolean> {
  const db = await getDB();
  const existing = await db.get('SELECT 1 FROM movie_likes WHERE movie_id = ? AND username = ?', [movieId, username]);
  if (existing) {
    await db.run('DELETE FROM movie_likes WHERE movie_id = ? AND username = ?', [movieId, username]);
    return false;
  } else {
    await db.run('INSERT INTO movie_likes (movie_id, username) VALUES (?, ?)', [movieId, username]);
    return true;
  }
}

// Keeping for backwards compatibility if needed, but it's better to migrate usage
export async function readDB(): Promise<{ users: User[] }> {
  const db = await getDB();
  const users = await db.all<User[]>('SELECT * FROM users');
  return { users };
}

export async function writeDB(data: { users: User[] }): Promise<void> {
  throw new Error("writeDB is deprecated. Use createUser or direct SQL instead.");
}
