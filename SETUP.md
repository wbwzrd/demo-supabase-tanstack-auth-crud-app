# Setup Instructions

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Supabase Setup

1. Go to [supabase.com](https://supabase.com) and create a new project
2. In your Supabase dashboard, go to Settings > API
3. Copy your Project URL and anon/public key
4. Add them to your `.env.local` file

## Running the App

```bash
pnpm dev
```

The app will be available at `http://localhost:3000`

## Features

- **Home Page**: Simple landing page with login/signup buttons
- **Authentication**: Email/password authentication using Supabase Auth
- **Dashboard**: Protected route showing dummy notes and todos
- **Responsive Design**: Works on desktop and mobile devices

## Pages

- `/` - Home page (redirects to dashboard if logged in)
- `/auth` - Authentication page (login/signup)
- `/dashboard` - Protected dashboard with notes and todos
