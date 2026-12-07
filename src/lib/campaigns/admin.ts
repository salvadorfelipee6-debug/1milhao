import 'server-only'
export function isAdministrator(userId: string) {
  return (process.env.ADMIN_CLERK_USER_IDS ?? '').split(',').map(id => id.trim()).filter(Boolean).includes(userId)
}
