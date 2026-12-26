const EXPECTED_USERNAME_HASH = '52ce4436bb6c591822c3b50f8e1baa6d45a3259cc63c9c025f10e5d262114b3d';
const EXPECTED_PASSWORD_HASH = 'b10aa8e4abf009211ba3ebf826a3bba9011e3c5665fbacf7ae34f1184619028a';
const SALT_PREFIX = 'kalaamunaa-auth:';

async function sha256Hex(input: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const data = new TextEncoder().encode(input);
    const buffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Safe fallback for restricted non-secure contexts
  throw new Error('Web Crypto API is required for login verification.');
}

function constantTimeEquals(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i += 1) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}

export async function verifyMudarrisCredentials(
  username: string,
  password: string
): Promise<boolean> {
  try {
    const userHash = await sha256Hex(`${SALT_PREFIX}${username.trim()}`);
    const passHash = await sha256Hex(`${SALT_PREFIX}${password}`);
    return (
      constantTimeEquals(userHash, EXPECTED_USERNAME_HASH) &&
      constantTimeEquals(passHash, EXPECTED_PASSWORD_HASH)
    );
  } catch {
    return false;
  }
}

export function createSessionToken(): string {
  const bytes = new Uint8Array(16);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}
