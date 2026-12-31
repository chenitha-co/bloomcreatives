# BLOOM CREATIVES — Admin and email setup

This project uses the existing monochrome site design. This guide configures the private admin area and email alerts without changing the public website palette.

## 1. Configure the website's Supabase public variables

In the Cloudflare deployment's environment variables, set:

- `NEXT_PUBLIC_SUPABASE_URL` = the Supabase project API URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` = the project's legacy anon/public key.

The publishable key can be used instead only after the frontend header implementation is updated to support it. Never place a service-role or secret key in a `NEXT_PUBLIC_` variable.

## 2. Configure email delivery

The two deployed Edge Functions are:

- `send-contact-email`
- `send-feedback-email`

They use Resend for delivery. Create a Resend API key and verify a sender domain in Resend. Then, in Supabase Dashboard → Edge Functions → Secrets, add:

- `RESEND_API_KEY` = the Resend API key.
- `BLOOM_NOTIFICATION_FROM` = a sender address on the verified domain, e.g. `BLOOM CREATIVES <notifications@your-verified-domain.com>`.
- `BLOOM_NOTIFICATION_TO` = `bloom.creativesss@gmail.com`.

Do not put these secrets in GitHub, frontend code, or Cloudflare public variables. The notification recipient defaults to the Bloom email above if the recipient secret is omitted. The sender and API key are required.

## 3. Create the administrator account

1. In Supabase Dashboard → Authentication → Users, create the administrator user with the email address you want to use for `/admin`.
2. Copy that user's UUID.
3. In Supabase SQL Editor, run the following after replacing the placeholder with the exact UUID:

```sql
insert into public.admin_users (user_id)
values ('PASTE_AUTH_USER_UUID_HERE')
on conflict (user_id) do nothing;
```

Only users listed in `public.admin_users` can read or update private feedback and client requests. Do not create a public sign-up route for admin users.

## 4. Open the dashboard

Visit `https://bloomcreatives.pages.dev/admin` and sign in using the administrator email and password created in step 3.

The dashboard allows the administrator to approve/hide feedback and update client request status. Public visitors cannot read pending feedback or client requests.

## 5. Verify

- Submit a test client request. Confirm it appears in `public.client_requests` and an email arrives at the studio inbox.
- Submit a test feedback entry. Confirm it appears in `public.client_feedback` with `approved = false`, and an email arrives.
- Sign in at `/admin`, approve the test feedback, and confirm it becomes visible on the public Feedback page.
- Delete test submissions from the Supabase dashboard if they are not needed.

The database tables have Row Level Security enabled. Never disable RLS to troubleshoot access.
