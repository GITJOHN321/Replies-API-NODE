import jwt from 'jsonwebtoken'

const SECRET = process.env.JWT_SECRET ?? 'supersecretkey'

export function signToken(payload: { id_user: string }): string {
  return jwt.sign(payload, SECRET, { expiresIn: '7d' })
}

export function verifyToken(token: string): { id_user: string } {
  return jwt.verify(token, SECRET) as { id_user: string }
}
