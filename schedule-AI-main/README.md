# schedule-a

## Supabase auth setup

This project includes a basic login page at `/login` that uses Supabase Auth (magic link / email).

1. Create a Supabase project at https://supabase.com and get the project URL and anon key.
2. Add the following environment variables to your local environment or `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

3. Install dependencies and start the dev server:

```
npm install
npm run dev
```

4. Visit http://localhost:3000/login and use your email to sign in.

Notes: The login page uses Supabase's email OTP (magic link) flow. You can extend it to support OAuth providers in the Supabase dashboard and adjust redirect URLs there.
