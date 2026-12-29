# Tailwind Color Matcher

Find the closest Tailwind CSS color to any hex, RGB, HSL or OKLCH color, then copy the class you need.

**[Open the app](https://hextotailwind.vercel.app/)**

## Why

Some Tailwind projects end up full of hard-coded colors:

```html
<button class="bg-[#54A0FF]">Save</button>
```

A new team member can't tell what `#54A0FF` is for, and slightly different values spread through the code. Paste that class here and you get the closest named color to use instead:

```html
<button class="bg-blue-400">Save</button>
```

## Features

- Compares your color with the full default palette of Tailwind CSS v4
- Shows the eight closest colors, best match first
- Copies background, text and border classes, color names and hex values with one click
- Marks colors that need a newer version than Tailwind CSS v4.0
- Keeps the color in the address, so you can share a link to a result

## What you can enter

| Format         | Examples                                                    |
| -------------- | ----------------------------------------------------------- |
| Hex            | `#54A0FF`, `54A0FF`, `#fff`, `#54A0FF80`                    |
| RGB            | `rgb(84, 160, 255)`, `rgb(84 160 255 / 50%)`                |
| HSL            | `hsl(213, 100%, 66%)`                                       |
| OKLCH          | `oklch(70.7% 0.165 254.624)`                                |
| Tailwind class | `bg-[#54A0FF]`, `text-[rgb(84_160_255)]`, `bg-[#54A0FF]/50` |
| CSS            | `color: #54A0FF;`                                           |

If the text contains several colors, the first one is used. Transparency isn't part of the comparison, but it is kept in the classes: `bg-[#54A0FF]/50` gives `bg-blue-400/50`.

## How matching works

Colors are compared with [CIEDE2000](https://en.wikipedia.org/wiki/Color_difference#CIEDE2000), a formula designed to follow how people see color differences. The calculation comes from [chroma.js](https://gka.github.io/chroma.js/).

- **Distance** is the CIEDE2000 result. 0 means identical, and lower is closer.
- **Similarity** is 100 minus the distance, shown as a percentage.

The palette is read from the installed `tailwindcss` package. Tailwind defines its colors in OKLCH, and some fall outside what a hex value can describe. Those are clipped to the nearest hex color before they are compared.

## Run it locally

You need Node.js 24 and [pnpm](https://pnpm.io/).

```bash
git clone https://github.com/ShreyPurohit/Tailwind-Color-Matcher.git
cd Tailwind-Color-Matcher
pnpm install
pnpm dev
```

Then open <http://localhost:5173>.

| Command        | What it does                     |
| -------------- | -------------------------------- |
| `pnpm dev`     | Starts the development server    |
| `pnpm build`   | Builds for production            |
| `pnpm preview` | Serves the production build      |
| `pnpm test`    | Runs the tests                   |
| `pnpm check`   | Checks types                     |
| `pnpm lint`    | Checks formatting and lint rules |
| `pnpm format`  | Formats all files                |

## Where things are

| Path                              | Contents                                     |
| --------------------------------- | -------------------------------------------- |
| `src/routes/+page.svelte`         | The matcher page                             |
| `src/routes/about/+page.svelte`   | The about page                               |
| `src/lib/components/`             | Input, result card, other matches, page tags |
| `src/lib/utils/colorParsing.ts`   | Reading colors from text                     |
| `src/lib/utils/colorMatching.ts`  | Distance calculation and ranking             |
| `src/lib/utils/tailwindColors.ts` | The Tailwind palette                         |

The app is built with SvelteKit, TypeScript and Tailwind CSS, and runs on Vercel.

## Contributing

Bug reports and pull requests are welcome. Before opening a pull request, please run `pnpm test`, `pnpm check` and `pnpm lint`.

## License

[MIT](LICENSE)
