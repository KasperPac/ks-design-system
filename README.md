# KS Agency design system

The master copy of how KS Agency looks and sounds: the rules, colours, type, fonts, logos and web page parts. Any project can use it, whatever it's built with. There's nothing to build and it installs no other packages.

![Ad: Get your systems talking](pictures/ads/ad-get-talking-wide.png)

## What's here

| | |
| --- | --- |
| [RULES.md](RULES.md) | How to use everything below. Start here |
| [tokens.json](tokens.json) | Colours, type sizes, spacing and corners, each with what it's for |
| [colors.json](colors.json) | Only the colours, name to value, for code that draws or makes documents |
| [tokens.css](tokens.css) | The same as CSS variables: `--ks-yellow`, `--ks-space-24`, `--ks-type-body` |
| [fonts.css](fonts.css), [fonts/](fonts) | IBM Plex Sans in Regular, Medium and Bold |
| [parts.css](parts.css), [parts/](parts) | Web page parts, each with its rules and an example you can open |
| [ks.css](ks.css) | The three stylesheets in one |
| [logos/](logos) | The mark and the lockup: all ink for yellow and the white website header, white and yellow for ink |
| [pictures/](pictures) | Finished ads, posts and a profile banner, as examples |

## Use it in a project

Install one version. The number after the `#` is the version, and the project stays on it until you change that number.

```sh
npm install "github:KasperPac/ks-design-system#v1.1.0"
```

In CSS, or in a bundler that takes CSS imports:

```css
@import "ks-design-system/fonts.css";
@import "ks-design-system/tokens.css";

h1 {
  color: var(--ks-ink);
  font: var(--ks-type-headline);
  letter-spacing: var(--ks-tracking-headline);
}
```

In code that needs plain values, like a chart, a canvas or a PDF:

```js
import colors from "ks-design-system/colors.json" with { type: "json" };

colors.yellow; // "#ffc72c"
```

A project that doesn't use npm can take the files from the [version's download](https://github.com/KasperPac/ks-design-system/tags) and keep them in one folder with the version in its name.

Then add this to the project's `AGENTS.md`, so coding agents follow it:

```md
Everything branded KS Agency follows the KS Agency design system. Before you change how
anything looks or reads, read node_modules/ks-design-system/AGENTS.md and RULES.md.
Never type a colour value: use the --ks- variables or colors.json.
```

## Update a project

1. Read what changed in [CHANGELOG.md](CHANGELOG.md).
2. Run the install line again with the new version.
3. Look at the project before you release it.

## Change the system

[AGENTS.md](AGENTS.md) has the steps, for people and for coding agents.

## Licence

The fonts are IBM Plex Sans, © IBM Corp., under the [SIL Open Font License](fonts/OFL.txt). The KS Agency name, logos, pictures and rules are KS Agency's own, and being able to read them here isn't permission to use them.
