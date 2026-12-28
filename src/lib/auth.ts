// Simple SHA-256 hash (Web Crypto API) — the plaintext password is never stored or compared directly.
export async function sha256(text: string): Promise<string> {
  const data = new TextEncoder().encode(text)
  const buf = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('')
}

// Only the HASH of the demo password is kept in the code — never the plaintext.
export const DEMO_USERNAME = 'project'
export const DEMO_PASSWORD_HASH = '801572e25ac195aa08115b40a1bfc8a5dafb9992982676244eaac5ef87e932f8' // SHA-256 of the demo password

export async function verifyCredentials(username: string, password: string): Promise<boolean> {
  if (username.trim() !== DEMO_USERNAME) return false
  const hash = await sha256(password)
  return hash === DEMO_PASSWORD_HASH
}
