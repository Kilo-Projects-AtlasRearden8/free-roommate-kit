# Free Roommate Kit

Printable, fillable worksheets for roommates — no account, no login, no app required. Credit Asdale Dynamics, LLC.

Split rent and utilities by memory and group chat, and something always gets missed. This kit gives you four fillable forms you can print and use at your first household meeting:

- **Bill-Split Worksheet** — track rent, utilities, groceries, and who paid what each month
- **Chore Chart** — rotating weekly duties with checkboxes
- **House Rules Template** — quiet hours, guests, cleaning, bills, pets, move-out
- **Move-Out Checklist** — cleaning room by room, final walkthrough, keys and deposit

Each page works offline, prints on standard letter paper, and has signature lines so everyone agrees.

## Usage

Open any worksheet in your browser and print it, then fill it in by hand:

```
# Open a worksheet
open freebies/bill-split.html

# Or print it straight from the command line (macOS)
lp freebies/bill-split.html

# Print all four worksheets
for f in freebies/*.html; do lp "$f"; done
```

No account, no signup, and no internet needed after you download the kit. Each file is self-contained HTML with embedded styles, so it prints cleanly on any printer.

### What's inside

| File | What it's for |
|---|---|
| `freebies/bill-split.html` | Monthly shared-expense tracker and settle-up table |
| `freebies/chore-chart.html` | Weekly chore schedule with checkboxes |
| `freebies/house-rules.html` | Household agreement template with signature lines |
| `freebies/move-out-checklist.html` | Move-out cleaning and walkthrough checklist |

Markdown source for each worksheet is included next to the HTML (`*.md` files).

## Print tips

- Print one bill-split worksheet per month and keep it with your household records.
- Post the chore chart on the fridge and review it at your weekly check-in.
- Read the house rules aloud at your first household meeting, then post a copy where everyone can see it.
- Complete the move-out checklist before handing in your keys to protect your deposit.

## Tests

This kit includes a small offline test suite that verifies every worksheet exists, has required sections, contains no placeholder text, and links to valid local files:

```
npm test
```

## Credit

Created and published by **Asdale Dynamics, LLC** (Dylan Asdale, Indianapolis, Indiana). More free tools and beginner-friendly guides at https://dylanasdale.github.io

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See [LICENSE](LICENSE).
