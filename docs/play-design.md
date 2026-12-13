# The game: design

The homepage (`/`) is a full-screen world map with three islands joined by bridges. Each island (`/play/<island>`) is a short platformer level with the island at a glance beside it, and the full details below. All facts come from `lib/career.ts`, which comes from the CV. No AI: every answer is written in advance.

## The three islands

| Island | What it says | ? block | Coins | Bonus room |
|---|---|---|---|---|
| **Who I am** (`/play/who`) | A builder who works with AI | I build things with AI | Builder · AI engineer · Technical seller · What I like · Off the clock | Route Rush |
| **Career** (`/play/career`) | Every step, 2022 → 2026 | Thesis graded 9.6/10 | UAB · Lawwwing · Aizon AI · Side projects · Thesis | Root Cause |
| **Prosper AI** (`/play/prosper`, biggest) | Founding GTM & Growth Engineer, now | $15.1M in deals supported | Joined as FDE · Founding GTM · Demo platform · Custom demos · EHR integrations · In the deal | Demo Day |

Coins show a short, general label; picking one up shows the specific fact. Prosper has a strip of headline numbers (1,000+ demos · 49 deals · $15.1M supported), each with what it means.

## The homepage map

- Top left: name and roles. Top right: Read everything, CV, music on/off.
- Bottom left: the save file (islands visited, coins, one takeaway per island). Hidden on phones.
- Bottom right: "Start with" buttons (Who I am · My career · Latest job). The next unvisited island is highlighted.
- Hovering an island shows a sign with its first three summary lines. Clicking walks Arnau there and opens the level.
- On phones the islands stack top to bottom, so the map reads as the story.
- Scrolling down (or Read everything) shows every fact as text.

## An island page

- **Left:** the level. Signpost (Ask Arnau, plus "Because you visited…" lines from other islands), coins, a ? block, a bug, a cabinet that completes the level, then **one tunnel per other island**: stand at a tunnel and press ↓ to travel there.
- **Right (below on phones):** the island at a glance: short titles with a few words each, coins found, and tunnel buttons to the other islands.
- **Skip level** is always visible; it collects every coin and scrolls to the details.
- **Below:** the details (? fact, numbers, coins with popups, Ask Arnau, where it happened, bonus room).

## Context between islands

The journal (browser storage) keeps islands visited and coins found. Each island has callbacks that only show once the visitor has seen the other island, so the three tie together in any order.

## Music

An original chiptune made with Web Audio in `lib/music.ts`. Off by default, toggled with ♪ in the corner, remembered per browser, and only starts after a tap or key press.

## Still to do

The bonus-room mini-games, and the 3D figurine as the character.
