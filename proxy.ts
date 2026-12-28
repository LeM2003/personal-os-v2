import { NextResponse, type NextRequest } from 'next/server'
import { PAGE_MAINTENANCE } from '@/lib/maintenance'
import { updateSession } from '@/lib/supabase/middleware'

// true : tout le site répond par la page de maintenance, les API répondent 503.
const EN_MAINTENANCE = true

function reponseMaintenance(request: NextRequest) {
  const headers = { 'Retry-After': '3600', 'Cache-Control': 'no-store' }
  if (request.nextUrl.pathname.startsWith('/api/')) {
    return NextResponse.json({ error: 'Personal OS est en maintenance.' }, { status: 503, headers })
  }
  return new NextResponse(PAGE_MAINTENANCE, {
    status: 503,
    headers: { ...headers, 'Content-Type': 'text/html; charset=utf-8' },
  })
}

export async function proxy(request: NextRequest) {
  if (EN_MAINTENANCE) return reponseMaintenance(request)
  const { supabaseResponse } = await updateSession(request)
  return supabaseResponse
}

export const config = {
  matcher: [
    // Rafraîchit la session sur toutes les routes sauf assets statiques
    '/((?!_next/static|_next/image|favicon.ico|icons|manifest.json|sw.js|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
