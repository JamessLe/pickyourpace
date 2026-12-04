# Pick Your Pace - Supabase version

## Before publishing
1. Open `supabase-config.js`.
2. Replace `DAN_PROJECT_URL_CUA_BAN_VAO_DAY` with the Project URL from Supabase > Settings > Data API.
3. Replace `DAN_PUBLISHABLE_KEY_CUA_BAN_VAO_DAY` with the Publishable key from Supabase > Settings > API Keys.
4. Save the file and upload all files in this folder to the root of the GitHub repository.

Use only the Project URL and Publishable key in the browser. Never put a Supabase Secret key or database password in this project.

## Database
This project expects these tables in Supabase:
- `public.profiles`
- `public.user_data`

Run the SQL script previously provided in Supabase SQL Editor to create them and enable the listed RLS policies.

## Email confirmation
If Supabase email confirmation is enabled, a newly registered user must confirm their email before logging in. Configure the Site URL and Redirect URLs to your GitHub Pages URL in Supabase Authentication URL Configuration.

## Existing browser data
On the first successful login with the same email, the app attempts to import that email's old `pyp_database` data from the current browser into Supabase. Old passwords are not migrated. Users must create/reset their password through Supabase Auth.
