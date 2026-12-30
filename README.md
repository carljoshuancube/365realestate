# 365 Real Estate

Public site and members' area for checking Zimbabwean property.

- `/` public site. `/portal/` sign-in, registration, member dashboard and admin dashboard. `/admin` goes to the admin dashboard.
- `db/schema.sql` holds the database rules. Browsers can only call the functions granted at the end of that file. Tables are closed.
- Sign-in and data run on Neon. `api/auth.mjs` relays `/auth/*` to the sign-in service so its cookie belongs to this site.
- Personal mobile numbers and emails from the council register are not in this repository. The number check asks the database and returns only which firm matches.
- Nothing a member sends is public until an admin approves it. Edits to a live record wait for approval while the old version stays up.
