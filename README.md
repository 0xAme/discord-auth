# Discord Auth App

A simple Next.js app with Discord OAuth via Supabase.

## Setup

1. Install dependencies:
```
npm install
```

2. Make sure Supabase has these settings:
   - Site URL: https://theorderofportalmages.vercel.app
   - Redirect URLs include: https://theorderofportalmages.vercel.app/auth/callback
   - Discord provider enabled with your Client ID and Secret

3. Make sure Discord Developer Portal has:
   - Redirect URI: https://bylsxetxejoipmmdmbjy.supabase.co/auth/v1/callback

4. Run locally:
```
npm run dev
```

5. Deploy to Vercel:
   - Add environment variables in Vercel:
     - NEXT_PUBLIC_SUPABASE_URL
     - NEXT_PUBLIC_SUPABASE_ANON_KEY

## Pages
- / - Home page
- /login - Discord login button
- /dashboard - Protected dashboard showing Discord profile
- /auth/callback - Handles OAuth callback

## Notes
- Does NOT work on Brave browser with Shields up (blocks cookies)
- Works on Chrome, Edge, Firefox
