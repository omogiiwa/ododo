# Architecture

## Application areas
- `app/(store)/`: public storefront routes.
- `app/(account)/`: customer account routes.
- `app/(admin)/`: protected administration routes.
- `app/api/`: server endpoints and webhook handlers.
- `components/`: shared presentation components.
- `lib/`: integrations and server-side business services.
- `types/`: shared TypeScript types.
- `supabase/`: database migrations and local configuration.
- `sanity/`: editorial schemas and Studio configuration.
- `public/`: static brand assets.

## System boundaries
- Next.js owns the storefront, application UI and server routes.
- Supabase owns commerce data, authentication and controlled file storage.
- Sanity owns journal articles, brand stories and lookbooks.
- Paystack processes payments; status must be verified server-side.
- Vercel hosts the Next.js application.

This repository currently contains structure only. No database schema, policies, checkout, payment handlers, CMS schemas or functional pages have been implemented.
