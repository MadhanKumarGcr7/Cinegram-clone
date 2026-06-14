import { Redis } from '@upstash/redis';

// Lazy singleton — Redis is created on first use (runtime), NOT at build time.
let _kv: Redis | null = null;
function getKV(): Redis {
  if (!_kv) {
    _kv = new Redis({
      url: process.env.KV_REST_API_URL!,
      token: process.env.KV_REST_API_TOKEN!,
    });
  }
  return _kv;
}


export interface User {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

// ─── User helpers ────────────────────────────────────────────────────────────

export async function getUserByEmail(email: string): Promise<User | undefined> {
  const user = await getKV().get<User>(`user:email:${email.toLowerCase()}`);
  return user ?? undefined;
}

export async function getUserByUsername(username: string): Promise<User | undefined> {
  const user = await getKV().get<User>(`user:name:${username.toLowerCase()}`);
  return user ?? undefined;
}

export async function createUser(user: User): Promise<void> {
  await getKV().set(`user:email:${user.email.toLowerCase()}`, user);
  await getKV().set(`user:name:${user.username.toLowerCase()}`, user);
}

// ─── Likes helpers ───────────────────────────────────────────────────────────

export async function getLikes(
  movieId: string,
  username?: string
): Promise<{ count: number; userLiked: boolean }> {
  const count = await getKV().scard(`likes:${movieId}`);
  let userLiked = false;
  if (username) {
    userLiked = (await getKV().sismember(`likes:${movieId}`, username)) === 1;
  }
  return { count: count ?? 0, userLiked };
}

export async function toggleLike(movieId: string, username: string): Promise<boolean> {
  const isMember = (await getKV().sismember(`likes:${movieId}`, username)) === 1;
  if (isMember) {
    await getKV().srem(`likes:${movieId}`, username);
    await getKV().srem(`user_likes:${username}`, movieId);
    return false;
  } else {
    await getKV().sadd(`likes:${movieId}`, username);
    await getKV().sadd(`user_likes:${username}`, movieId);
    return true;
  }
}

export async function getUserLikedIds(username: string): Promise<string[]> {
  const members = await getKV().smembers(`user_likes:${username}`);
  return members as string[];
}

// ─── Compatibility shims (used by login route which calls getDB directly) ─────

/**
 * Thin shim so existing routes that call `const db = await getDB()`
 * and then `db.get(sql, [email, username])` still work.
 *
 * Only the two SQL patterns used in login/signup are emulated.
 */
export async function getDB() {
  return {
    /** Emulates: SELECT * FROM users WHERE LOWER(email)=? OR LOWER(username)=? */
    async get<T = unknown>(sql: string, params?: unknown[]): Promise<T | undefined> {
      const args = Array.isArray(params) ? params : [];
      if (sql.includes('email') && sql.includes('username') && args.length >= 2) {
        // Login: look up by email first, then username
        const byEmail = await getUserByEmail(String(args[0]));
        if (byEmail) return byEmail as unknown as T;
        const byName = await getUserByUsername(String(args[1]));
        return (byName ?? undefined) as unknown as T;
      }
      if (sql.includes('email') && args.length === 1) {
        return (await getUserByEmail(String(args[0]))) as unknown as T;
      }
      if (sql.includes('username') && args.length === 1) {
        return (await getUserByUsername(String(args[0]))) as unknown as T;
      }
      return undefined;
    },
    async all<T = unknown[]>(): Promise<T> {
      return [] as unknown as T;
    },
    async run(): Promise<void> {},
  };
}

// Kept for backwards compatibility
export async function readDB(): Promise<{ users: User[] }> {
  return { users: [] };
}

export async function writeDB(_data: { users: User[] }): Promise<void> {
  throw new Error('writeDB is deprecated. Use createUser or direct KV calls instead.');
}
