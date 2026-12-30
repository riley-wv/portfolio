# Riley's portfolio

A personal site drawn as a Queenslander house. Each room holds one kind of work, and every project opens as a page.

It is plain HTML, CSS and a little JavaScript, made by a small Node script. There is no framework.

## Run it

You need Node 22 or newer and pnpm.

```bash
pnpm install
pnpm dev      # http://localhost:4173, rebuilds when a file changes (refresh the browser to see it)
pnpm build    # writes the finished site to dist/
pnpm test     # builds, then checks every page, link and picture, and the Worker
```

## Change something

| To change | Edit |
|---|---|
| A project's name, line, year, status or link | `src/data.mjs` |
| The longer text on a project's page, and GitHub links | `src/pages.mjs` |
| The picture in a project's frame | `src/covers.mjs` (real logos are in `public/img/logos`) |
| Which room a project is in | `IN` in `src/site.mjs` |
| The words in each room | `home` in `src/site.mjs` |
| The house drawing | `src/drawing.mjs` |
| Colours and layout | `src/site.css` |

A new project needs a row in `data.mjs`, `pages.mjs`, `covers.mjs` and `IN`. The build or the tests stop if one is missing.

After changing a project's name, line or picture, run `pnpm cards` to redo the image shown when its link is shared. It needs Google Chrome.

## Addresses

- `/` is the house. `/#lounge` goes to a room.
- `/work/<id>/` is a project. From the house it opens as a pop-up. Opened directly, it is a page of its own.

## Put it online

The site lives at https://rileywebb.dev on Cloudflare Workers. A push to `main` checks it, then deploys it (`.github/workflows/site.yml`).

- `infra/pulumi` makes the Worker and its two addresses. [Its README](infra/pulumi/README.md) has the one-time setup. Nothing deploys until that is done.
- `worker/worker.mjs` sends www to the bare domain and adds security headers.
- `src/domain.mjs` holds the domain, for the build, the Worker and Pulumi. The GitHub workflow names it too.

`pnpm preview` runs the finished site through the real Worker on this machine.
