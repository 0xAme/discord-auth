import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Discord Auth App',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'sans-serif', background: '#0b0b12', color: 'white', minHeight: '100vh' }}>
        {children}
      </body>
    </html>
  )
}
