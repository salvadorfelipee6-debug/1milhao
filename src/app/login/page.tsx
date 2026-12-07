import { redirect } from 'next/navigation'

// Older links keep working; the panel now authenticates with the verified e-mail.
export default function LoginPage() {
  redirect('/meu-painel')
}
