// The longer copy behind each project's page, plus its public code. Every fact here comes from the
// project's own README, its public site, or webbventures.com.au.
const G = 'https://github.com/';
// id -> [[label, url]]. Only repositories that open without signing in.
export const CODE = {
  mergepond: [['Agent plugins on GitHub', G+'Webb-Ventures/mergepond-plugins'], ['Homebrew tap on GitHub', G+'Webb-Ventures/homebrew-tap']],
  autorouter: [['Code on GitHub', G+'Webb-Ventures/autorouter']],
  tsr: [['Code on GitHub', G+'Webb-Ventures/typescript-rust']],
  guaranteed: [['Code on GitHub', G+'riley-wv/typescript-go-guaranteed/tree/feature/runtime-guarantees']],
  multiclaude: [['Code on GitHub', G+'Webb-Ventures/multi-claude']],
  ledger: [['Code on GitHub', G+'Webb-Ventures/cliproxy-usage-ledger']],
  appstore: [['Code on GitHub', G+'riley-wv/appstore-connect-mcp']],
  tms3: [['Code on GitHub', G+'riley-wv/tm-s3-adapter']],
  swebench: [['Code on GitHub', G+'riley-wv/swe-bug-bench'], ['Test harness on GitHub', G+'riley-wv/swe-bug-bench-harness/tree/feature/swe-bug-bench-changes']],
};
// Other public code: changes I made to other people's projects.
export const FORKS = [
  ['Dashboard for CLIProxyAPI', 'I added usage pages that show what each account has left.', G+'Webb-Ventures/custom-cli-proxy-api-dashboard'],
  ['WhatsApp MCP', 'I made it work with Poke.', G+'riley-wv/whatsapp-mcp'],
  ['Ring client', 'I changed how it signs in.', G+'riley-wv/ring'],
];
// body: paragraphs. does: short list. facts: extra rows after status, year and stack. more: extra links.
export const PAGES = {
  webbit: { body: [
    'I was thirteen, working on Brisbane’s north side. If I couldn’t fix it, you didn’t pay.',
    'The repairs turned into custom PCs, the PCs into websites, and the websites into software. The shop is called Webb Ventures now, and it still looks after hardware as well as code.'],
    facts: [['Price then', '$55 an hour']] },
  mergepond: { body: [
    'Git lets you have several branches open at once, each in its own folder. Most Git apps treat that as an afterthought. I built Mergepond around it.',
    'Pick a branch or a pull request and it makes the folder, copies your settings files and runs your install command. It works the same on machines you reach over SSH.'],
    does: ['Shows every worktree on one board, including the ones coding agents made', 'Scrolls through 500,000 commits as smoothly as ten', 'Warns you before you commit under the wrong name', 'Keeps your code on your own machines'],
    facts: [['Works on', 'macOS 13 or later'], ['Price', 'Free for repos on your Mac'], ['Open source', 'The agent plugins, not the app']] },
  autorouter: { body: [
    'Every tool you connect to a coding agent adds its description to every message. With a few servers connected, that can be tens of thousands of tokens before any work starts.',
    'autorouter keeps four tools in view and puts the rest behind a search. The agent says what it needs in plain words, gets a few matches, and calls one.'],
    does: ['Cuts one example setup from 87,524 tokens to 752', 'Covers MCP servers, skills and plugin commands', 'Starts a server only when something on it is used', 'Runs on your machine, with no account'],
    facts: [['Works with', 'Claude Code, Codex, Cursor, VS Code and Antigravity'], ['Licence', 'MIT, open source']] },
  multiclaude: { body: [
    'For anyone with more than one Claude account. Each account gets its own launcher, with its own colour and its own data.',
    'It can also send Claude Code through a gateway of your own, while the rest of the app keeps working as normal. The app you installed is never changed.'],
    does: ['Makes named, colour-coded launchers on a Mac', 'Runs Claude Code through your own gateway', 'Keeps a remote session running on a Linux server'],
    facts: [['Works on', 'macOS, and Linux for the command line parts'], ['Licence', 'MIT, open source'], ['Thanks to', 'CLIProxyAPI, which makes the gateway possible']] },
  devcleaner: { body: [
    'Building software fills a disk with things nobody remembers making. devcleaner finds them, says how safe each one is to remove, and waits for you to choose.',
    'It looks at memory too, and lists the dev servers and helpers sitting there doing nothing.'],
    does: ['Finds caches, old builds, unused tool versions and leftovers from deleted apps', 'Can move things to the bin instead of deleting them', 'Can run on a schedule'],
    facts: [['Works on', 'macOS, Linux and Windows']] },
  wtexplorer: { body: [
    'A sidebar for VS Code that lists every worktree in your repo, each with its own file tree. You can open, edit and compare files in any of them without opening another window.'],
    does: ['Puts the worktrees you used this week on top and tucks old ones away', 'Copies and moves files between worktrees', 'Shows changed files as they happen'],
    facts: [['Works on', 'VS Code']] },
  ledger: { body: [
    'CLIProxyAPI is a gateway that sits in front of AI models. This plugin writes down how many tokens each request used and keeps the totals in one small file.',
    'It stores counts, not dollars. Prices are worked out when you look, so old numbers stay right when prices change.'],
    does: ['Adds up usage by the minute and by the hour', 'Shows usage windows and exports the data'],
    facts: [['Plugs into', 'CLIProxyAPI']] },
  tsr: { body: [
    'A TypeScript project leans on several tools: one to check types, one to lint, one to bundle, one to run. Each reads your code in its own way. ts-r is my attempt at faster versions of all of them, written from scratch in one codebase.',
    'There is no other compiler underneath. To find out if it’s right, I run the original tools’ own tests against it. The type checker gives exactly the same output as tsc 7 on 97% of TypeScript’s conformance tests.',
    'It’s in alpha. The type checker is the furthest along. The other tools work on real projects and have gaps, which are listed in the README.'],
    does: ['ts-r-check checks types', 'ts-r-lint finds mistakes, with 154 rules', 'ts-r-build bundles code', 'ts-r-dev updates the page in about 9 milliseconds, around 4 times faster than Vite in an early test', 'ts-r-run runs TypeScript files', 'ts-r-lsp helps your editor'],
    facts: [['Works on', 'macOS, Linux and Windows, from npm'], ['Licence', 'MIT, open source'], ['Came from', 'TypeScript Go Guaranteed']] },
  guaranteed: { body: [
    'TypeScript catches a lot of mistakes, but code that passes can still crash. I wanted a compiler that would refuse anything it couldn’t show was safe.',
    'This is one project that went by three names: tscg, Zen and TypeScript Go Guaranteed. It never claimed to catch everything. It led to ts-r, which is written from scratch.'],
    does: ['Flags unsafe casts, unchecked data and promises nobody waits for', 'Scans an existing project before you commit to anything', 'Lets you allow an exception, as long as you say why'],
    facts: [['Also called', 'tscg and Zen'], ['Licence', 'Apache 2.0, a fork of Microsoft’s TypeScript'], ['Led to', 'ts-r']] },
  bts: { body: [
    'BTS is short for Behind The Scenes. It takes a digital business from its first sale onwards: courses, coaching, communities and payments, all under the owner’s own brand.',
    'Each business gets its own community. Inside it they sell memberships, products, paid posts and event tickets, and talk to members in live channels and direct messages. I’m part of the team that builds and runs it, and have been since June 2025.'],
    does: ['Memberships at different levels', 'Live chat, direct messages and ticketed events', 'Revenue, members and page visits in one place', 'Payouts to the owner’s bank account'],
    facts: [['Works on', 'The web'], ['My part', 'One of the team']] },
  cabinmode: { body: [
    'You land, turn your phone on, and it already works. That’s the whole idea. Buy a data plan before you fly, install the eSIM on the Wi-Fi you have, and it connects when you arrive.',
    'Your normal number stays in the phone for calls and texts. The app shows how much data you have left before anything else.'],
    does: ['Covers 196 countries', 'Has 36 regional plans, including one for 41 countries in Europe', 'Takes two taps to top up'],
    facts: [['Works on', 'iPhone and Android'], ['Price', 'Pay once, no subscription']],
    more: [['App Store', 'https://apps.apple.com/us/app/cabin-mode-esim-travel-data/id6801840731'], ['Google Play', 'https://play.google.com/store/apps/details?id=com.webbventuresgroup.cabinmode']] },
  mindly: { body: [
    'Instead of paying for several AI apps and copying conversations between them, you get the big models in one chat.',
    'You can switch models halfway through and the new one knows what you were talking about. Every conversation stays in one place, and you can search all of them.'],
    facts: [['Models', 'GPT, Claude, Gemini and Grok'], ['Works on', 'Any device, and it installs like an app']] },
  gwop: { body: [
    'Upload something, set a price and share the link wherever your audience already is. People pay to open it. You can also sell subscriptions.',
    'I co-founded it. It went from an idea to the App Store in 90 days.'],
    does: ['Pay-per-view links', 'Subscriptions for regular fans'],
    facts: [['My part', 'Co-founder']] },
  punters: { body: [
    'It’s for adults only, and designed to be clean, discreet and easy to browse. It isn’t open yet.'],
    facts: [['Works on', 'The web']] },
  wvcloud: { body: [
    'Virtual servers, managed servers and dedicated hardware rented by the month. Ordering one yourself online is coming.'],
    facts: [['Price', 'From US$11.25 a month']], more: [['See the plans', 'https://webbventures.com.au/services/vps-hosting']] },
  fleet: { body: [
    'Instead of setting up each machine by hand, I describe all of them in one repository: tools, settings, secrets, services and backups.',
    'A small program on each machine keeps it matching. Changes go out in rings, so one machine tries them first. If something fails, the rollout stops.'],
    does: ['Sets up a new server or Mac from one command', 'Queues updates for quiet hours', 'Sends alerts to Slack and shows everything on a dashboard'],
    facts: [['Works on', 'macOS and Linux']] },
  orchestrator: { body: [
    'Tickets, alerts and messages all interrupt. This turns each one into a job, gives it to an agent on a machine with room to spare, checks the result, and brings me the finished work to approve.',
    'It’s still being built, one piece at a time. The machines, the dashboard and the inbox come first.'],
    facts: [['Listens to', 'Linear, GitHub, Datadog, PostHog and Slack'], ['Runs on', 'fleet']] },
  tms3: { body: [
    'Put storage on one Linux server and share it with your computers over the network. The files can live on the server itself, in S3, or in Google Drive or OneDrive.',
    'Turn on one setting and a Mac can use the share for Time Machine backups, which is where the name comes from.'],
    does: ['Shares folders over SMB and SFTP', 'Manages users and groups in one dashboard'],
    facts: [['Works on', 'Linux servers'], ['Licence', 'MIT, open source']] },
  appstore: { body: [
    'Apple’s App Store Connect has a lot of screens. This lets you ask for things instead: the newest TestFlight build, last week’s one-star reviews, a change to the release notes.',
    'It’s my version of Richard Yaker’s open source server, with my own changes on top.'],
    does: ['Manages TestFlight builds and testers', 'Reads reviews and drafts replies', 'Updates app listings and pulls sales reports'],
    facts: [['Works with', 'Claude Desktop, Cursor, Windsurf and VS Code'], ['Licence', 'MIT, open source']] },
  ingram: { body: [
    'I resell hardware as well as writing software. This connects my AI assistant to a reseller account, so a quote starts with a sentence instead of a search form.'],
    does: ['Looks up products and prices', 'Builds quotes for customers', 'Handles orders, invoices, returns and warranty claims'],
    facts: [['Works with', 'Claude, Codex and other MCP apps']] },
  stem: { body: [
    'What would version control look like if you started again today? Stem saves snapshots of your work, shows you what an undo will do before you do it, and still talks to Git.'],
    does: ['Saves, lists and undoes snapshots', 'Imports a Git repo and exports back to one', 'Has a small web client for looking around'],
    facts: [] },
  apsm: { body: [
    'The name stands for Adaptive Patch/State Memory. Most language models do the same amount of work on every piece of text. I wanted to know if a small one could skip the easy parts and still learn as well.',
    'It trains on a laptop, next to a normal model of the same size, so the two can be compared fairly.'],
    does: ['Reads raw bytes, so it needs no tokenizer', 'Measures how much work the model really did'],
    facts: [['Runs on', 'A laptop, no Nvidia card needed']] },
  swebench: { body: [
    'It collects real, open bugs from GitHub, gives each one to an AI model with the code, and checks whether the model found the right place and fixed it.',
    'One command does the lot: collect, check, run and write the report.'],
    does: ['Runs each attempt in its own container', 'Compares different models and different coding agents', 'Works across nine kinds of codebase, from Python to C++'],
    facts: [['Licence', 'MIT, open source'], ['Built on', 'SWE-agent']] },
  brick: { body: [
    'You pick the apps, press the button, and your phone goes quiet. To cheat, you spend an override, and you only get as many as you allowed yourself. One a week, say.'],
    does: ['Focus sessions and schedules', 'Limits on how often you can override', 'Can be run on your own server'],
    facts: [['Works on', 'iPhone first']] },
  digifax: { body: [
    'Some offices still ask for a fax. Digifax sends and receives them from a browser, so nobody has to own the machine.'],
    does: ['Sends and receives faxes online', 'Turns an email into a fax', 'Gives a team a shared inbox and numbers'],
    facts: [] },
  container: { body: [
    'A home server with one website to run it: your drives, who can see what, your media, and the apps you want to host.',
    'The foundations are in. There’s a lot left to build.'],
    does: ['Pools disks and shares them', 'Gives each person a private drive', 'Runs in Docker, or as the whole operating system'],
    facts: [] },
  prsidebar: { body: [
    'Open pull requests are easy to forget. This keeps them in a sidebar in VS Code and in the cmux terminal, with the ones that need you at the top.'],
    does: ['Shows checks, reviews and what’s ready to merge', 'Links each one to its Linear task', 'Shows which Claude Code session is working on it'],
    facts: [['Works on', 'VS Code and cmux']] },
  deiterate: { body: [
    'Companies that handle other people’s data have to prove they do it safely, usually with spreadsheets and a lot of panic. de.iterate gives them one place to do the work for ISO 27001, SOC 2, the Privacy Act and the Essential Eight.',
    'I designed and built the whole product for Secureroo, and went from nothing to launch in under a year. Later I led a team of two developers.'],
    facts: [['Works on', 'iPhone, Android and the web'], ['Built for', 'Secureroo'], ['My part', 'Design, build, then lead']] },
  suada: { body: [
    'An AI agent system for businesses. I co-founded it at Access Labs and worked on it until 2025.'],
    facts: [['My part', 'Co-founder']] },
  botly: { body: [
    'Botly helped creators answer their fans, and it wrote the way each creator does.',
    'I ran it from 2022 and walked away from it in 2025.'],
    facts: [] },
  silent: { body: [
    'I built it in 2020, during the first year of the pandemic. It won the Coronavirus Youth Design Challenge.'],
    facts: [['Award', 'Coronavirus Youth Design Challenge, 2020']] },
};
