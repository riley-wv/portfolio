// rileywebb.dev's Cloudflare setup: the Worker's existence and its two addresses. Wrangler
// uploads the Worker's code and the site's files (`pnpm run deploy` at the root).
//
// The zone and the state bucket are made by hand (README.md, "First time").
import * as cloudflare from "@pulumi/cloudflare";
import * as pulumi from "@pulumi/pulumi";
import { HOSTNAMES, WORKER } from "./names.ts";
import { WorkerScript } from "./providers/worker.ts";

if (pulumi.getStack() !== "production") throw new Error(`unknown stack "${pulumi.getStack()}": there is only production`);

// Both are stored as secrets: this repository is public and the stack file is committed.
const config = new pulumi.Config();
const accountId = config.requireSecret("cloudflareAccountId");
const zoneId = config.requireSecret("cloudflareZoneId");

// An address needs a Worker that exists. Before the first deploy this uploads a placeholder; a
// deployed Worker is left alone.
const script = new WorkerScript("web-script", { accountId, scriptName: WORKER });

// Each makes its own DNS record and certificate.
for (const hostname of HOSTNAMES) {
  new cloudflare.WorkersCustomDomain(
    `web-domain-${hostname}`,
    { accountId, zoneId, hostname, service: WORKER },
    { dependsOn: [script] },
  );
}

export const worker = WORKER;
export const url = `https://${HOSTNAMES[0]}`;
