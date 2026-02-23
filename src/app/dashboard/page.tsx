import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const handleSignOut = async () => {
    'use server'
    const supabase = createClient()
    await supabase.auth.signOut()
    redirect('/login')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', gap: '20px' }}>
      <h1 style={{ fontSize: '2rem', color: '#a855f7' }}>Dashboard</h1>
      <div style={{ background: '#1a1a2e', padding: '30px', borderRadius: '12px', border: '1px solid #6b21a8', textAlign: 'center', minWidth: '300px' }}>
        {user.user_metadata?.avatar_url && (
          <img
            src={user.user_metadata.avatar_url}
            alt="avatar"
            width={80}
            height={80}
            style={{ borderRadius: '50%', margin: '0 auto 15px' }}
          />
        )}
        <p style={{ color: 'white', fontSize: '1.2rem', fontWeight: 'bold', margin: '0 0 5px' }}>
          {user.user_metadata?.full_name || user.user_metadata?.name || 'Discord User'}
        </p>
        <p style={{ color: '#9ca3af', margin: '0 0 20px' }}>{user.email}</p>
        <form action={handleSignOut}>
          <button
            type="submit"
            style={{ padding: '10px 20px', background: '#7f1d1d', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' }}
          >
            Sign Out
          </button>
        </form>
      </div>
    </div>
  )
}
