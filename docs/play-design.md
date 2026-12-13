# /play: level design

A world map with four islands. Each island is a short platformer level about one side of Arnau's career. All facts come from `lib/career.ts`, which comes from the CV. No AI is needed: every answer is written in advance.

## What every visitor should leave knowing

1. **Prosper AI, now.** Founding Sales Engineer: 1,000+ demos, 47 deals, $2.1M closed-won.
2. **Builder and entrepreneur.** Livea, AI consulting for SMEs, freelance since 2022.
3. **Data Engineer with an AI background.** UAB degree, 9.6/10 thesis, RAG at Aizon.
4. **Technical sales and go-to-market.** Pharma demos, RFPs and HIPAA, founded Sales Engineering.

Tools and languages from the bottom of the CV are not shown as content.

## Ways to get through it

| If the visitor… | They use | They land on |
|---|---|---|
| wants to play | the map, then the level | the level, then the bonus room, then "level complete" |
| cares about one area | "I'm hiring for…" buttons on the map | that island |
| doesn't want to play a level | **Skip level** (always visible in the level) | the world page `/play/<world>` with everything the level holds |
| doesn't want to play at all | **Read everything** (top bar and under the map) | `/play#everything`, every win on one page |
| wants the old site | **Classic site** | `/` |

Skipping never loses information: the world page shows every win, the "?" fact, the questions and the jobs behind it, and it counts as visited.

## Context that carries between levels

The **journal** (right side on desktop, below on mobile) holds what the visitor has picked up so far: the islands visited, one takeaway line per island, and the wins collected. It's stored in the browser, so it survives page loads but isn't shared.

Later islands refer back to earlier ones. Each world has `callbacks`: lines that only appear if the visitor has been to that other island, under **Because you visited**. For example, after Data & AI, the Builder island says the same RAG idea powers the Teams HR chatbot. Prosper has a callback for each of the three other islands, so it reads as the place where they all come together.

The map suggests the next island in story order: Data & AI → Builder → Tech Sales → Prosper.

## Inside every level (same template, about 45 seconds)

1. **Title card** in the background: world name and period.
2. **Signpost "Ask Arnau"** at the start: 2–3 questions to pick from. Answers are fixed text.
3. **Coins** with a short, general label. Picking one up opens a popup with the specific fact (and a number with its context when there is one), and adds it to the journal.
4. **One "?" block** with the world's headline fact.
5. **One bug** to jump on (flavour only, no lives).
6. **Arcade cabinet** at the end: the bonus room mini-game (optional, about 30 seconds).
7. **Level complete card**: takeaway line, wins, "Next island" and "World map".

## The four islands

### 1 · Data & AI: Data Engineer with an AI background (2022 – 2026)
- **?** Thesis graded 9.6/10
- **Numbers:** 9.6/10 thesis · 15.6% less error predicting batch yield · ~$5M/yr yield to recover
- **Coins (the path, and what he did at each step):** Degree (data foundations) · Lawwwing (data pipelines) · Aizon AI (AI in production) · Thesis (explainable ML)
- **Ask Arnau:** What kind of engineer are you? · What was your thesis about? · What did you do before Aizon?
- **Bonus room, Root Cause:** a plant lost 8% of its yield; guess the driver, then see the model's ranking.
- **Jobs shown:** UAB, thesis with Aizon, Aizon (AI engineering), Lawwwing.
- **Takeaway:** an engineer first: data pipelines, ML models and RAG systems.

### 2 · Builder: Builder & entrepreneur (2022 – 2026)
- **?** First paying client in 2022
- **Numbers:** 3 ventures · −70% manual data entry
- **Coins (projects):** Livea · AI consulting · Route optimizer · Market data
- **Ask Arnau:** What have you built on your own? · Why build on the side?
- **Because you visited Data & AI:** the RAG idea behind the Teams chatbot.
- **Bonus room, Route Rush:** plan a delivery route by hand, then compare with the optimizer.
- **Jobs shown:** Livea, AI consulting for SMEs, Carns Romeu & Enna Women.
- **Takeaway:** builds and ships for real customers, on his own initiative.

### 3 · Tech Sales: Technical sales & go-to-market (2025 – 2026)
- **?** Aizon → Prosper: from pharma demos to founding Sales Engineering
- **Coins (stages of a deal, each showing where):** Discovery · Demo · Security review · Back to product
- **Ask Arnau:** Why sales, as an engineer? · What do you do in a deal?
- **Because you visited:** Data & AI (answers security and integration questions himself), Builder (listen first, build second).
- **Bonus room, Objection Handler:** three buyer objections, pick the answer that keeps the deal alive.
- **Jobs shown:** Aizon (technical sales), Prosper (sales engineering).
- **Takeaway:** can run a deal end to end: discovery, demo, security review, close.

### 4 · Prosper AI: now (07/2026 – present), the big island
- **?** $2.1M closed-won, plus $10.6M open pipeline
- **Numbers:** 1,000+ demos · 47 deals · $2.1M closed-won · 7 of 9 won with a custom demo
- **Coins (journey, what he built, numbers), six on the big island:** Joined as FDE · Sales Eng #1 · Demo platform · Custom demos · EHR integrations · Revenue
- **Ask Arnau:** What do you do at Prosper? · What is your best result? · Do you still write code?
- **Because you visited:** one line for each of the other three islands.
- **Bonus room, Demo Day:** three discovery answers in 30 seconds and the demo builds itself.
- **Jobs shown:** Founding Sales Engineer, Forward Deployed Engineer.
- **Takeaway:** the engineer, builder and seller in one role, with numbers to show for it.

## Build order

1. **This PR:** content file, journal, world map, one readable page per world (the skip view), "read everything".
2. The playable level on each world page (canvas platformer, keyboard and touch), with **Skip level**.
3. The four bonus-room mini-games.
4. The 3D figurine as the character, sound, polish.
