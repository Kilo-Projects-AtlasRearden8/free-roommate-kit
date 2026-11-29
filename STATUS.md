# STATUS

## What was built

Free Roommate Kit — a free, printable, fillable Markdown + HTML kit for roommates, published by Asdale Dynamics, LLC. No account, no login, no app, works offline.

Files:
- `idea.md` — product idea record with VERDICT: BUILD
- `freebies/bill-split.html` + `.md` — monthly shared-expense tracker and settle-up table
- `freebies/chore-chart.html` + `.md` — weekly chore schedule with checkboxes
- `freebies/house-rules.html` + `.md` — household agreement template with signature lines
- `freebies/move-out-checklist.html` + `.md` — move-out cleaning and walkthrough checklist
- `README.md` — overview, warm beginner-friendly Usage section with copy-paste commands, print tips, credit
- `LICENSE` — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- `package.json` — offline test script (`node --test`)
- `test/roommate-kit.test.js` — 9 automated tests, all passing
- `STATUS.md` — this file
- Git initialized, committed locally. Not pushed, no remote.

## How to run

Open any worksheet in a web browser and print it, then fill it in by hand:

```
# Open a worksheet in your default browser
open freebies/bill-split.html

# Print one worksheet (macOS / Linux)
lp freebies/bill-split.html

# Print all four worksheets at once
for f in freebies/*.html; do lp "$f"; done
```

On Windows, double-click any `.html` file, then use your browser's print command (Ctrl+P).

Run the offline test suite:

```
npm test
# or directly:
node --test
```

## Verification results

- `npm test` (node --test): 9/9 tests pass, runs fully offline, no external dependencies
- Tests cover: all 8 worksheet files exist, HTML has title/credit/fillable fields/signature section/Household section/print CSS, no stub/TODO/placeholder content, LICENSE has the exact copyright line `Copyright (c) 2026 Asdale Dynamics, LLC`, README has a Usage section with copy-paste commands, README local links resolve, package.json test script uses `node --test`
- Every HTML page credits Asdale Dynamics, LLC and includes the copyright line
- README credits Asdale Dynamics, LLC and links to https://dylanasdale.github.io
- No `.github/workflows`, no secrets, no API keys, no personal data
- Committed locally only; never pushed, no remote repository created

## Known gaps

- Worksheets are static print forms: no automatic totals or calculations (intentional — no dependencies, works offline, fillable by hand)
- HTML and Markdown versions mirror each other but are not auto-synced; edit both when revising a worksheet
- Default git branch is `master`; no remote configured and none will be created per instructions
