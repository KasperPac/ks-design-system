# For coding agents

This is the KS Agency design system. It's the master: when a project, a page or an older note says something different, this repo is right.

## Using it in a project

1. Read [RULES.md](RULES.md) before you change how anything looks or reads. It covers colour, type, words, movement and the logo.
2. For a web page, look in [parts/](parts) for the part you need. Each has a `README.md` with its rules and an `example.html`. Use it before you design your own.
3. Take every value from here:
   - **In CSS:** the `--ks-` variables in `tokens.css`. Set type with a pair, `font: var(--ks-type-body)` and `letter-spacing: var(--ks-tracking-body)`.
   - **In code:** `colors.json` for colours, `tokens.json` for the rest. Each token's `usage` says where it goes and where it doesn't.
   - **Never type a colour value,** and never mix a new one. If none fits, stop and ask.
4. Use the logo files as they are. The `-on-yellow` files are all ink, and they’re the ones for the website’s white header too. The `-on-ink` files go on ink. Nowhere else.

### The mistakes to check for

- Yellow is the ground of an ad, a post or a banner. On the website the ground is white, and yellow is a block behind something. It's never a line, a border or a dot.
- No yellow text on white, and no `slate` text on yellow.
- No cream, no paper tones, no red, no green, no gradients, no shadows.
- One typeface, IBM Plex Sans, in 400, 500 and 700. No other weight is supplied.
- Buttons, fields and highlighted words have 4px corners. Everything else is square.
- Nothing under 15px on a web page.
- A button says what they'd be talking about, and has no arrow or icon.

### Documents

There are no rules yet for a quote or any other document. Use the colours, the type and the logo rules, keep long reading in ink on white, and ask the owner before you settle a layout. Once one is settled, its rules belong here.

## Changing the system

The owner decides what changes. Don't add a rule, a colour or a part because one project wanted it.

1. Change the source: `RULES.md`, `tokens.json`, `parts.css`, or a folder in `parts/`. Never edit `tokens.css`, `fonts.css` or `colors.json` by hand.
2. Run `npm run build`, then `npm run check`.
3. Open the example of each part you touched in a browser, wide and at 390.
4. Raise the version in `package.json` and write what changed in `CHANGELOG.md`, in words a person can follow:
   - **Major** (2.0.0): something a project uses was renamed, removed or now means something else.
   - **Minor** (1.1.0): something was added, or a value changed.
   - **Patch** (1.0.1): a fix nobody has to act on.
5. Commit, then tag it `v` and the version. Never move or reuse a tag, because projects are pinned to it. If you aren't allowed to push tags, give the owner the exact command, and pin projects to the commit until it's there.
6. Bring the design system page in the owner's Claude account into step. `npm run page -- <folder>` writes its files. If you can't reach the page, say it still needs doing.

This repo is public. Keep client names, prices, plans and private notes out of it.
