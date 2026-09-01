---
name: visual-check
description: Screenshot the portfolio's key visual states (top, projects view, about view, modal) with headless Chrome plus a structural probe. Use to capture before/after evidence for intentional design changes, to confirm refactors caused no unintended visual changes (compare against a git ref), or when asked to screenshot or visually check the site.
allowed-tools: Bash(node .claude/skills/visual-check/scripts/*) Bash(npm run build*) Read
---

# Visual check

Design changes to this site are normal — the rule is that visual changes must
be _intentional_. This skill produces the evidence either way: screenshots of
every key state, to show what a change looks like or to prove a refactor
changed nothing.

Pixel comparison is impossible: the rock geometry is randomized per load and
the scene/shader animate with time. Compare layout, typography, element
positions, and effect presence — not pixels.

Requires Google Chrome installed (scripts drive it via `playwright-core`,
already a devDependency — no browser download).

## Capture the current state

1. Build and serve:

   ```bash
   npm run build
   (PORT=8090 node build/index.js > /tmp/visual-server.log 2>&1 &)
   sleep 2
   ```

2. Structural probe — must print `scrollHeight` = 3x viewport,
   `spacerExists`/`asciiEffectExists` true, no console errors (exit code 0):

   ```bash
   node .claude/skills/visual-check/scripts/probe.mjs http://localhost:8090/
   ```

3. Screenshot the four key states:

   ```bash
   node .claude/skills/visual-check/scripts/shots.mjs http://localhost:8090/ new
   ```

4. Read the screenshots (`/tmp/new-{top,projects,about,modal}.png`).

## Compare against a reference (for refactors)

When the change should be visually neutral, build the pre-change state from
git history and capture it the same way:

```bash
git worktree add /tmp/visual-ref <ref>
cd /tmp/visual-ref && npm ci && npm run build
(PORT=8091 node /tmp/visual-ref/build/index.js > /tmp/visual-ref.log 2>&1 &)
sleep 2
node .claude/skills/visual-check/scripts/shots.mjs http://localhost:8091/ ref
```

Read each pair (`ref-*.png` vs `new-*.png`) and compare positions of
logo/bio/nav columns/links, fonts and sizes, the content grid, the ASCII
portrait, the modal card. Random rock shape and animation phase differ on
every load — that is not a regression.

## Wrap up

Kill the servers (`lsof -ti tcp:8090 tcp:8091 | xargs kill`) and remove any
worktree (`git worktree remove --force /tmp/visual-ref`).

Report the result with the screenshots as evidence. For an intentional design
change, describe what changed and confirm the other states are unaffected.
For a refactor, name any difference and classify it: layout/typography
(unintended regression — fix it) or nondeterminism (fine).
