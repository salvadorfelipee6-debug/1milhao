import 'server-only'
import { currentUser } from '@clerk/nextjs/server'

export async function verifiedIdentity() {
  const user = await currentUser()
  if (!user) return null
  const emails = user.emailAddresses.filter(email => email.verification?.status === 'verified').map(email => email.emailAddress.trim().toLowerCase())
  return { userId: user.id, emails }
}
