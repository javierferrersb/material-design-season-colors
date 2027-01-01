# Material You Season colors

Material You takes its colors from your wallpaper. This experiment takes them from the day of the year.

![The same chat app in winter, spring, summer and autumn](docs/seasons.png)

Drag through the year and eight Android app mockups change color: ice blue in January, pink blossom in March, sea blue in July, orange in October. You can also:

- play the whole year in 24 seconds
- compare three chosen colors with the usual single seed color
- switch between light and dark, and between the northern and southern hemispheres

## Run it

You need Node.js and pnpm.

```sh
pnpm install
pnpm dev      # http://localhost:5283
pnpm test
pnpm build    # writes dist/
```

## How it works

The year has a list of key days. Each one has a hue and a chroma (color strength) for the primary, secondary and tertiary colors. The days between them are a mix of the two nearest keys. Google's [material-color-utilities](https://github.com/material-foundation/material-color-utilities) then makes the color roles that Android apps use.

There is one change to the Material rules. In light mode, Material fills buttons with a dark tone, and dark yellow is brown. Here, yellow hues stay bright and get dark text.

The mockups use real Android sizes (412 × 900 dp), and only the parts that Material You controls change color. Photos, album art, avatars and calendar events keep their own colors, as in real apps.

The tests check every day of the year, in light and dark: text contrast is at least 4.5:1, and the main color never jumps from one day to the next.

| File           | Contents                                                |
| -------------- | ------------------------------------------------------- |
| `src/year.ts`  | The color calendar. Change the colors of a season here. |
| `src/theme.ts` | The Material color roles for a day                      |
| `src/apps.ts`  | The app mockups                                         |
| `src/apps.css` | The styles of the mockups                               |
| `src/art/`     | The photo and the album cover                           |
| `src/strip.ts` | Drag and tap on the year strip                          |
| `src/main.ts`  | The page and its controls                               |

The calendar follows a Mediterranean year. It is a personal choice, not measured data. The mockups are drawings with sample content, and this project is not affiliated with Google.

## License

[MIT](LICENSE)
