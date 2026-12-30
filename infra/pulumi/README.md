# Infrastructure (Pulumi)

Laid out like autorouter's `infra/pulumi`, with one stack: `production`.

| Pulumi manages | Where |
|---|---|
| `rileywebb.dev` and `www.rileywebb.dev` as the Worker's addresses, with their DNS and certificates | `src/index.ts` |
| That the `portfolio-web` Worker exists (a placeholder until the first deploy) | `src/providers/worker.ts` |

Wrangler uploads the code and the pages. `test/infra.test.ts` fails if the two disagree on a name.

## First time

1. In Cloudflare, make an R2 bucket called `portfolio-pulumi-state`, then an R2 API token with Object Read & Write on that bucket only.
2. Make an API token (My Profile, API Tokens, Create custom token) with these permissions:
   - Zone, `rileywebb.dev` only: DNS Edit, Workers Routes Edit
   - Account: Workers Scripts Edit
3. Copy `.env.example` to `.env` and fill it in. Keep the passphrase in your password manager: without it the stack can't be read.
4. Set up the stack and see what it will make. This changes nothing in Cloudflare except the state bucket.

   ```bash
   bash infra/pulumi/scripts/setup.sh
   ```

   Commit the `Pulumi.production.yaml` it writes. Its values are encrypted.
5. Give GitHub the same values, for `main` only, then turn deploys on:

   ```bash
   gh api -X PUT repos/riley-wv/portfolio/environments/production -F 'deployment_branch_policy[protected_branches]=false' -F 'deployment_branch_policy[custom_branch_policies]=true'
   gh api -X POST repos/riley-wv/portfolio/environments/production/deployment-branch-policies -f name=main
   gh secret set --repo riley-wv/portfolio --env production --env-file infra/pulumi/.env
   gh variable set DEPLOY --repo riley-wv/portfolio --body true
   ```

6. Push to `main`, or run the Site workflow by hand.

If `rileywebb.dev` or `www` already has an A, AAAA or CNAME record, delete it first, or the address can't be made.

## By hand

```bash
bash infra/pulumi/scripts/deploy.sh preview          # what would change
bash infra/pulumi/scripts/deploy.sh up               # change it
bash infra/pulumi/scripts/run.sh pnpm -w run deploy  # build and upload the site
```

To take the site back a version: `bash infra/pulumi/scripts/run.sh pnpm -w exec wrangler rollback`.
