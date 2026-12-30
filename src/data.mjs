// One source of facts for the site. status: live | building | experiment | led | past. Longer copy is in pages.mjs
export const KINDS = {
  dev: 'Tools for developers', lang: 'Languages and compilers', apps: 'Apps people use',
  servers: 'Servers', ai: 'AI', shop: 'Where it started',
};
export const STATUS = { live: 'Out now', building: 'Still building', experiment: 'Experiment', led: 'Became ts-r', past: 'Finished' };
export const P = [
  ['mergepond','Mergepond','dev','live','2026','A calm Git client for the Mac, made for people who have ten branches and three machines on the go.','Every worktree, project and SSH machine sits in one window. The commit graph stays smooth at 500,000 commits, and coding agents get their own command line tool.','Rust, Tauri, React, Cloudflare','https://mergepond.dev'],
  ['autorouter','autorouter','dev','live','2026','One search tool that stands in for every tool a coding agent could load.','Agents slow down when hundreds of tools fill their context. autorouter hides them behind a search, so the agent only sees what the job needs. Free and open source.','TypeScript, MCP, Go','https://autorouter.dev'],
  ['tsr','ts-r','lang','building','2026','Six TypeScript tools, written from scratch in Rust.','Dev server, bundler, type checker, linter, runner and editor support. It matches tsc 7 exactly on 97% of TypeScript\u2019s own conformance tests. Alpha, and open source.','Rust','https://ts-r.dev'],
  ['cabinmode','Cabin Mode','apps','live','2026','Prepaid travel data for 196 countries, bought and installed from your phone.','You pick a country, pay once, and the eSIM installs itself. There are 36 regional plans for longer trips.','Expo, Convex, Clerk, Stripe','https://cabinmode.app'],
  ['mindly','Mindly','apps','live','2025','One chat app for GPT, Claude, Gemini and Grok.','You can switch models halfway through a conversation and keep the context. Every chat stays in one searchable place.','Web app','https://mindly.chat'],
  ['bts','BTS','apps','live','2025','The infrastructure digital businesses are built on.','','TypeScript, Bun, Hono, React Router, Postgres, Stripe Connect, AWS','https://behindthescenes.com'],
  ['wvcloud','WV Cloud','servers','live','2024','Virtual servers you can rent by the month.','Plans start at US$11.25 a month.','',''],
  ['fleet','fleet','servers','live','2026','One set of config for every machine I run.','It rolls changes out a few machines at a time, and puts things back when an update fails.','TypeScript, Bun, Cloudflare',''],
  ['orchestrator','fleet-orchestrator','servers','building','2026','Turns tickets and alerts into finished, reviewed work, then asks me to approve it.','Agents do the job on whichever of my machines suits it best. Not switched on yet.','TypeScript, Hono, React Router, Pulumi',''],
  ['multiclaude','multi-claude','dev','live','2026','Runs several colour-coded Claude profiles on one Mac.','It also sends Claude Code through my own gateway.','Python, shell, Swift',''],
  ['ledger','Usage ledger','dev','live','2026','Counts every token my AI tools use, and where it went.','A small plugin for CLIProxyAPI.','Go, SQLite',''],
  ['devcleaner','devcleaner','dev','building','2026','Finds the caches and old builds eating your disk, and lets you choose what goes.','It does the same for memory, by finding idle dev servers you forgot about. Runs on macOS, Linux and Windows.','Swift 6',''],
  ['wtexplorer','Worktree Explorer','dev','building','2026','Every Git worktree in one VS Code window.','Not released yet.','TypeScript',''],
  ['tms3','tm-s3-adapter','servers','live','2026','Turns one Linux server into shared storage, with cloud storage behind it.','','',''],
  ['appstore','App Store Connect MCP','ai','live','2025','Lets an AI assistant look after TestFlight builds, reviews and app listings.','Built on Richard Yaker\u2019s open source server.','TypeScript, MCP',''],
  ['ingram','Ingram Micro MCP','ai','building','2026','Looks up hardware, prices and orders by asking for them in plain words.','I resell hardware too, so I use it for quotes and orders.','TypeScript, MCP',''],
  ['punters','Punters Paradise','apps','building','2026','An adults-only Australian escort directory, built to be clean and discreet.','','TypeScript, Postgres, PostGIS',''],
  ['guaranteed','TypeScript Go Guaranteed','lang','led','2026','What came before ts-r: a TypeScript compiler that promises more about what your code can do.','','Go, Rust',''],
  ['stem','Stem','lang','experiment','2026','Version control from scratch, with a proper undo.','It can import from Git and export back to it.','Rust, BLAKE3',''],
  ['apsm','APSM','ai','experiment','2026','Language model research that has to fit on a laptop.','','Python, PyTorch',''],
  ['swebench','SWE Bug Bench','ai','experiment','2026','Tests whether AI models can find and fix real bugs from open source projects.','','Python, Docker',''],
  ['prsidebar','pr-sidebar','dev','experiment','2026','Pull requests in a sidebar, always in view.','','Bun, Swift',''],
  ['digifax','Digifax','apps','experiment','2026','Online fax. Some people still need one.','','Next.js, Convex, Telnyx',''],
  ['brick','Br1ck','apps','experiment','2026','Turns your iPhone into a brick when you ask it to.','You choose the apps to block, and how often you may cheat.','iOS, web, Docker',''],
  ['container','Cont4iner','servers','experiment','2026','A home for your files, photos and apps, run on your own hardware.','','Go, Next.js, Postgres',''],
  ['deiterate','de.iterate','apps','past','2021 to 2025','Software that gets companies ready for security audits.','I designed and built it for Secureroo, from nothing to launch in under a year on iOS, Android and web. Later I led two developers.','Firebase, Swift, Java','https://deiterate.com'],
  ['botly','Botly','ai','past','2022 to 2025','An AI assistant that replied to a creator\u2019s fans in the creator\u2019s own voice.','I walked away from it in 2025.','',''],
  ['suada','Suada','ai','past','2022 to 2025','An AI agent system for businesses, co-founded at Access Labs.','','',''],
  ['gwop','GWOP','apps','live','2023','Sell your files anywhere online with a link.','','','https://gwop.co'],
  ['silent','Silent Secrets','apps','past','2020','A mental health app that won the Coronavirus Youth Design Challenge.','','',''],
  ['webbit','Webb I.T. Solutions','shop','past','2017','The repair shop I opened at thirteen on Brisbane\u2019s north side.','Repairs, custom PCs, networks and websites. $55 an hour, and no fix, no fee. It is called Webb Ventures now.','','https://webbventures.com.au'],
].map(([id,name,kind,status,year,line,more,stack,url]) => ({id,name,kind,status,year,line,more,stack,url}));
export const by = Object.fromEntries(P.map(p => [p.id, p]));
export const host = u => u.replace(/^https?:\/\//,'').replace(/\/$/,'');
export const MAIL = 'riley@webbventures.com.au';
export const LINKS = [['GitHub','https://github.com/riley-wv'],['LinkedIn','https://www.linkedin.com/in/rileyywebb1'],['Webb Ventures','https://webbventures.com.au']];
export const SKILLS = [
  ['Languages','TypeScript, Rust, Go, Swift, Python'],
  ['Compilers','Parsers, type checkers, linters, bundlers, language servers'],
  ['Apps','React, Next.js, Expo, Tauri, Hono, Postgres, Convex, Stripe Connect'],
  ['Servers','Linux, Docker, AWS, Cloudflare Workers, Pulumi'],
  ['AI','Agents, MCP, running 13B and 70B models on my own servers'],
  ['Hardware','Custom PCs, servers and networks'],
];
export const QUOTE = ['I was very impressed with his understanding of Apple Macs and how to deal logically with problems.','Ross Pitt','Managing Director, Ross Pitt & Associates'];
