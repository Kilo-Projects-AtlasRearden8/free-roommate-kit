# Free Roommate Kit

Printable, fillable worksheets for roommates — no account, no login, no app needed. Credit Asdale Dynamics, LLC.

Splitting rent, utilities, and groceries by memory and group chat works fine until it doesn't. Someone forgets who paid the electric bill. A chore never gets done. Move-out day turns into an argument over the security deposit.

This kit gives you four fillable forms you can print and use at your first household meeting. No signup, no internet required after you download them, and nothing to install.

- **Bill-Split Worksheet** — track rent, utilities, groceries, and who paid what each month
- **Chore Chart** — rotating weekly duties with checkboxes
- **House Rules Template** — quiet hours, guests, cleaning, bills, pets, and move-out
- **Move-Out Checklist** — cleaning room by room, final walkthrough, keys and deposit

Each page works offline, prints on standard letter paper, and includes signature lines so everyone agrees.

## Usage

Open any worksheet in your web browser and print it, then fill it in by hand:

```
# Open a worksheet in your default browser
open freebies/bill-split.html

# Print one worksheet (macOS / Linux)
lp freebies/bill-split.html

# Print all four worksheets at once
for f in freebies/*.html; do lp "$f"; done
```

On Windows, just double-click any `.html` file to open it, then use your browser's print command (Ctrl+P).

No account, no signup, and no internet needed after you download the kit. Each file is self-contained HTML with embedded styles, so it prints cleanly on any printer.

### What's inside

| File | What it's for |
|---|---|
| `freebies/bill-split.html` | Monthly shared-expense tracker and settle-up table |
| `freebies/bill-split.md` | Markdown source for the bill-split worksheet |
| `freebies/chore-chart.html` | Weekly chore schedule with checkboxes |
| `freebies/chore-chart.md` | Markdown source for the chore chart |
| `freebies/house-rules.html` | Household agreement template with signature lines |
| `freebies/house-rules.md` | Markdown source for the house rules template |
| `freebies/move-out-checklist.html` | Move-out cleaning and walkthrough checklist |
| `freebies/move-out-checklist.md` | Markdown source for the move-out checklist |

### Print tips

- Print one bill-split worksheet per month and keep it with your household records.
- Post the chore chart on the fridge and review it at your weekly check-in.
- Read the house rules aloud at your first household meeting, then post a copy where everyone can see it.
- Complete the move-out checklist before handing in your keys to protect your deposit.

## Tests

This kit includes a small offline test suite that verifies every worksheet exists, is printable, has required sections, contains no placeholder text, and links to valid local files:

```
npm test
```

All tests run with Node.js and require no internet connection or extra packages.

## Credit

Created and published by **Asdale Dynamics, LLC** (Dylan Asdale, Indiana). Dylan is a registered nurse turned AI author and founder of Asdale Dynamics, LLC. His book *The Massive AI Manual* and hub site https://dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending. More free tools at https://dylanasdale.github.io

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See [LICENSE](LICENSE).
