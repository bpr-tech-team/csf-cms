# Vercel deployment

Project: https://vercel.com/bpr-tech/csf-cms

| Git branch                   | Vercel environment | Database            | Uploads             |
| ---------------------------- | ------------------ | ------------------- | ------------------- |
| `main`                       | Production         | `csf-cms-prod-neon` | `csf-cms-prod-blob` |
| `develop` and other branches | Preview            | `csf-cms-dev-neon`  | `csf-cms-dev-blob`  |

Both Neon projects use the Free plan with scale-to-zero after five minutes of inactivity. Database projects, Blob stores, and functions use Frankfurt. Preview deployments share the dev database and Blob store.

Vercel uses Node.js 22 and pnpm 10.32.1. The build command in `vercel.json` runs pending Payload migrations before building Next.js. Commit deployment configuration, generated migration files, and the lockfile together before pushing changes to GitHub.

## Rollback

Instant Rollback in Vercel switches only the code. The database keeps the schema of the newest deployment, and migrations can drop tables that older code still reads (for example, `20261212_100404_separate_footers` and `20261212_105818_separate_headers` removed the `footer` and `header` globals). Rolling back past a deployment that applied migrations without reverting them breaks the site.

To roll back production to an earlier deployment:

1. In Neon, create a branch of `csf-cms-prod-neon` as a restore point.
2. Compare `src/migrations/index.ts` between the current production commit and the target commit to list the migrations the target does not have.
3. From a checkout of the current production commit, with the production `DATABASE_URL` in the shell, run `pnpm payload migrate:status`, then `pnpm payload migrate:down` once per migration batch to revert, newest first. `migrate:down` reverts only the latest batch and needs its migration files locally, so it fails from the target commit. Each production build applies its pending migrations as one batch.
4. Check that `migrate:status` matches the target commit, then promote the target deployment with Instant Rollback.

If the target deployment applied no migrations of its own after the current one, step 3 is not needed.

The build command applies migrations before `next build`, so a failed or cancelled production build may already have changed the schema. Ship destructive changes, such as dropping tables or columns, in a later release than the code that stops using them, and create a Neon branch before merging such a release into `main`.

The Neon and Blob integrations manage `DATABASE_URL` and `BLOB_READ_WRITE_TOKEN`. Each environment also has its own `PAYLOAD_SECRET`, `PREVIEW_SECRET`, and `BLOB_PUBLIC_URL`. Manage their values in Vercel; do not commit them. `NEXT_PUBLIC_SERVER_URL` is optional and overrides the automatically detected deployment origin when a custom domain is configured.

Cloud databases start without local content or users. Open `/admin` on the protected deployment to create its first administrator. Configure SMTP separately if email delivery is required. Moving existing local content and uploads requires a separate migration.

Locally, keep using `.env` and the local database. Without `BLOB_READ_WRITE_TOKEN`, uploads remain in `public/media`. Apply pending migrations with `pnpm payload migrate` before using the updated schema.

Vercel CLI uploads exclude local secrets, temporary files, and local media through `.vercelignore`. Bundled assets in `public/media/block` remain included.

Speed Insights Free runs on the public frontend in both Preview and Production. Web Analytics runs only in Production, outside Payload draft mode. Neither script runs in the admin panel or local development. Both language versions use the shared `FrontendShell`. Keep Speed Insights Plus and Web Analytics Plus disabled; the free Speed Insights allowance is shared across the team, while standard Web Analytics is billed by usage.
