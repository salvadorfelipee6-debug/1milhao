export function canAccessPaidProfile(contactEmail: string | null, verifiedEmails: string[], status: string) {
  return status === 'active' && !!contactEmail && verifiedEmails.includes(contactEmail.trim().toLowerCase())
}
