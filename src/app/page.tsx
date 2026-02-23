import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function HomePage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', gap: '20px' }}>
      <h1 style={{ fontSize: '2rem', color: '#a855f7' }}>Discord Auth App</h1>
      {user ? (
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#9ca3af' }}>Logged in as {user.email}</p>
          <Link href="/dashboard" style={{ display: 'inline-block', marginTop: '10px', padding: '10px 20px', background: '#7c3aed', color: 'white', borderRadius: '8px', textDecoration: 'none' }}>
            Go to Dashboard
          </Link>
        </div>
      ) : (
        <Link href="/login" style={{ padding: '10px 20px', background: '#5865F2', color: 'white', borderRadius: '8px', textDecoration: 'none' }}>
          Login with Discord
        </Link>
      )}
    </div>
  )
}
