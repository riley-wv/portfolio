// Every name the stack, wrangler.jsonc and the scripts share. test/infra.test.ts fails if they
// drift apart. No Pulumi imports here.
import { DOMAIN } from "../../../src/domain.mjs";

/** The Worker that serves the site (worker/). */
export const WORKER = "portfolio-web";
/** The first is the real address; the Worker sends the other to it. */
export const HOSTNAMES = [DOMAIN, `www.${DOMAIN}`];
/** Where Pulumi keeps its state: an R2 bucket made by hand (it can't hold its own state). */
export const STATE_BUCKET = "portfolio-pulumi-state";
