// Runs the program under Pulumi's mocks, and checks the names it shares with wrangler and the
// scripts. Needs no credentials and changes nothing.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { after, test } from "node:test";
import * as pulumi from "@pulumi/pulumi";
import { DOMAIN } from "../../../src/domain.mjs";
import { HOSTNAMES, STATE_BUCKET, WORKER } from "../src/names.ts";
import { scriptProvider } from "../src/providers/worker.ts";

const here = (path: string) => readFile(new URL(path, import.meta.url), "utf8");
const wrangler = JSON.parse((await here("../../../wrangler.jsonc")).replace(/^\s*\/\/.*$/gm, ""));

test("the stack makes the Worker and its two addresses, and nothing else", async () => {
  const made: { type: string; inputs: Record<string, unknown> }[] = [];
  pulumi.runtime.setAllConfig({ "portfolio:cloudflareAccountId": "account", "portfolio:cloudflareZoneId": "zone" });
  await pulumi.runtime.setMocks(
    {
      newResource: (args) => {
        made.push({ type: args.type, inputs: args.inputs });
        return { id: `${args.name}-id`, state: args.inputs };
      },
      call: (args) => args.inputs,
    },
    "portfolio",
    "production",
    false,
  );
  const program = await import("../src/index.ts");
  await new Promise((done) => setTimeout(done, 100));

  const domains = made.filter((r) => r.type.endsWith(":WorkersCustomDomain"));
  assert.equal(made.length, 3);
  assert.deepEqual(domains.map((d) => d.inputs.hostname).sort(), [DOMAIN, `www.${DOMAIN}`].sort());
  for (const d of domains) assert.equal(d.inputs.service, WORKER);
  assert.equal(program.url, `https://${DOMAIN}`);
});

test("wrangler deploys to the same Worker and makes no address of its own", () => {
  assert.equal(wrangler.name, WORKER);
  assert.equal(wrangler.routes ?? wrangler.route, undefined);
  assert.equal(wrangler.workers_dev, false);
  assert.equal(wrangler.preview_urls, false);
});

test("the bare domain is the real address, and the scripts use the same state bucket", async () => {
  assert.equal(HOSTNAMES[0], DOMAIN);
  assert.ok((await here("../scripts/env.sh")).includes(`s3://${STATE_BUCKET}?`));
});

// The Worker's provider, against a fake Cloudflare.
const real = globalThis.fetch;
after(() => void (globalThis.fetch = real));
const state = { accountId: "account", scriptName: WORKER };
for (const [exists, methods] of [[true, ["GET"]], [false, ["GET", "PUT"]]] as const) {
  test(`a Worker that ${exists ? "is deployed is left alone" : "is missing gets a placeholder"}`, async () => {
    process.env.CLOUDFLARE_API_TOKEN = "test";
    const calls: string[] = [];
    globalThis.fetch = async (_url, init) => {
      const method = init?.method ?? "GET";
      calls.push(method);
      return new Response("{}", { status: method === "GET" && !exists ? 404 : 200 });
    };
    await scriptProvider.create(state);
    assert.deepEqual(calls, methods);
  });
}
