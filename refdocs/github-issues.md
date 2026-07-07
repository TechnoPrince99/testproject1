# GitHub Issues Plan

Repository: https://github.com/TechnoPrince99/testproject1

This project should be developed issue by issue. Each issue below is scoped so it can be implemented, reviewed, and deployed independently.

## Issue 1: Project setup: Next.js, TypeScript, Tailwind, and UI foundation

### Goal
Create the base web application that will run on Vercel.

### Scope
- Initialize a Next.js app with TypeScript and App Router.
- Add Tailwind CSS.
- Add a small reusable UI foundation for buttons, inputs, forms, cards, and layout.
- Add linting and formatting scripts.
- Add a basic responsive dashboard shell.

### Acceptance Criteria
- The app runs locally with `npm run dev`.
- The app builds successfully with `npm run build`.
- The first screen is an app experience, not a marketing landing page.
- No secrets are committed.

## Issue 2: Configure Supabase client and environment variables

### Goal
Connect the app to Supabase without hardcoding secrets.

### Scope
- Add Supabase browser and server clients.
- Add `.env.example`.
- Document required Vercel environment variables.
- Add defensive handling for missing environment variables.

### Acceptance Criteria
- Supabase URL and anon key are read from environment variables.
- `.env.local` is ignored by Git.
- The app does not contain hardcoded Supabase credentials.

## Issue 3: Add Supabase Auth and protected routes

### Goal
Allow users to sign up, sign in, and access their private finance dashboard.

### Scope
- Add email/password authentication.
- Add sign in and sign up screens.
- Add sign out.
- Protect dashboard routes.
- Redirect unauthenticated users to sign in.

### Acceptance Criteria
- A signed-out user cannot access private dashboard data.
- A signed-in user can access the dashboard.
- Auth state survives refresh.

## Issue 4: Create initial Supabase database schema and RLS policies

### Goal
Create secure tables for the core finance data.

### Scope
- Add schema for `profiles`.
- Add schema for `expenses`.
- Add schema for `uploads`.
- Add schema for `bank_transactions`.
- Add schema for `insight_reports`.
- Add Row Level Security policies for each user-owned table.

### Acceptance Criteria
- Every user-owned table includes `user_id`.
- RLS is enabled on all user-owned tables.
- Users can only read and write their own records.
- Schema changes are documented in a migration file.

## Issue 5: Build manual daily expense entry flow

### Goal
Let users enter, view, edit, and delete daily expenses.

### Scope
- Add expense form.
- Add categories.
- Add expense list.
- Add edit and delete actions.
- Persist expenses to Supabase.

### Acceptance Criteria
- Users can add an expense with date, amount, category, merchant, and notes.
- Users can edit and delete their own expenses.
- Empty, loading, and error states are handled.

## Issue 6: Build CSV bank statement upload flow

### Goal
Let users upload bank statements in CSV format.

### Scope
- Add CSV upload UI.
- Store uploaded CSV files in Supabase Storage.
- Parse CSV rows server-side.
- Show a preview before import.
- Support common date, description, and amount columns.

### Acceptance Criteria
- Users can upload a CSV file.
- The app shows parsed transactions before saving them.
- Invalid CSV files show a helpful error.
- Uploaded files are associated with the signed-in user.

## Issue 7: Add transaction import and duplicate detection

### Goal
Save parsed bank transactions while reducing duplicate entries.

### Scope
- Save confirmed parsed transactions.
- Compare date, amount, and description to detect likely duplicates.
- Show duplicate warnings before import.
- Store raw CSV row data for traceability.

### Acceptance Criteria
- Imported transactions are saved to `bank_transactions`.
- Likely duplicates are flagged before import.
- Users can skip or confirm flagged rows.

## Issue 8: Build screenshot upload flow

### Goal
Let users upload financial screenshots securely.

### Scope
- Add screenshot upload UI.
- Store screenshots in Supabase Storage.
- Track screenshot uploads in the `uploads` table.
- Show upload history.

### Acceptance Criteria
- Users can upload image files.
- Screenshots are stored privately.
- Users can only see their own screenshots.
- The UI makes clear that screenshot extraction is not part of the first version.

## Issue 9: Build financial dashboard

### Goal
Show users a clear picture of spending and saving.

### Scope
- Show total spending for the current month.
- Show spending by category.
- Show recent manual expenses and bank transactions.
- Show spending vs estimated saving when income is provided.
- Add simple responsive charts.

### Acceptance Criteria
- Dashboard combines manual expenses and imported transactions.
- Charts render on desktop and mobile.
- Empty states guide the user to add expenses or upload data.

## Issue 10: Build assistant insights MVP

### Goal
Generate beginner-friendly financial observations from user data.

### Scope
- Aggregate manual expenses and bank transactions.
- Identify high-spend categories.
- Identify simple saving opportunities.
- Add beginner investment education.
- Add clear financial education disclaimer.

### Acceptance Criteria
- Insights are based on the user's stored data.
- Suggestions are practical and beginner-friendly.
- Investment content is educational and avoids regulated personalized advice.
- The disclaimer is visible near investment suggestions.

## Issue 11: Add non-technical Vercel and Supabase deployment guide

### Goal
Help a non-technical user deploy the app.

### Scope
- Document GitHub to Vercel setup.
- Document Supabase project setup.
- Document database migration setup.
- Document environment variables.
- Add first-deployment checklist.

### Acceptance Criteria
- A non-technical user can follow the guide step by step.
- Secret values are described by name only, never included.
- Common deployment mistakes are covered.

## Issue 12: Security and privacy review

### Goal
Review the app before treating it as usable with real financial data.

### Scope
- Verify Row Level Security policies.
- Verify private storage access.
- Check environment variable usage.
- Check financial disclaimer wording.
- Check upload validation.

### Acceptance Criteria
- No secrets are committed.
- Users cannot access each other's data.
- Uploads are private and validated.
- Financial advice risk is clearly mitigated.

