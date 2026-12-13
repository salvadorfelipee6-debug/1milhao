import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

const privatePage = createRouteMatcher([
  '/painel', '/propostas', '/meu-perfil', '/meu-painel', '/minhas-candidaturas',
  '/marcas/painel(.*)', '/conversas/(.*)', '/entregas/(.*)', '/conteudos(.*)',
])

export default clerkMiddleware(async (auth, request) => {
  if (!privatePage(request)) return
  const { userId } = await auth()
  if (userId) return
  const destination = new URL('/entrar', request.url)
  destination.searchParams.set('redirect_url', request.nextUrl.pathname + request.nextUrl.search)
  return NextResponse.redirect(destination)
})
export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
}
