# Material-3-Expressive-Plus.
A Material 3-inspired, highly thought out and advanced theme for Better Lyrics on YouTube Music.
A full **Material 3 Expressive** restyle of YouTube Music for [Better Lyrics](https://better-lyrics.boidu.dev/), with album-art colours, spring-animated shapes, huge fullscreen lyrics and a karaoke mode.
-This is VERY early and has some performance issues and the lyrics animations ARE very flickery - sorry about that!

![Preview](images/Image1.png)

![Fullscreen lyrics](images/Image2.png)
Thumbnail art border designing creds to [KiyoshiTheDevil](https://github.com/KiyoshiTheDevil)

> **Heads up:** the CSS works on its own, but several features need the companion userscript (see [Requirements](#requirements)). Without it you still get the restyle, just not the dynamic colours, karaoke mode, lyrics pill or now-playing card.

---

## Features

**Look and feel**
- Whole palette generated from a single seed colour using relative colour syntax, so changing one value re-themes everything and cross-fades smoothly
- Spring-animated shapes: buttons, tabs, chips and cards morph between rounded and squircle on hover and press
- Floating top bar and player bar, rounded cards, tonal surfaces, no drop shadows
- Material Symbols icons in the player bar
- Shape-morphing play/pause button and loading spinner
- Wavy progress bar with a pill knob
- Carousels where the hovered card grows and its neighbours collapse into pills
- Optional **AMOLED** surfaces

**Lyrics**
- Large fullscreen lyrics on a tinted card next to hero artwork
- Lines fade by distance from the active line
- Per-word weight pulse as each word is sung
- Wavy instrumental-gap ring that flattens as the next line arrives
- Windowed lyrics get the same fade treatment

**Karaoke mode** *(userscript)*
- After a few seconds idle in fullscreen, the controls slide away and the lyrics take over
- Thin progress hairline along the bottom
- "Stay" mode keeps karaoke on and shows a small control bar under the lyrics

**Video mode** *(userscript)*
- **Lyrics pill:** big centred video with the current line floating over it
- **Side by side:** video on the left, lyrics panel on the right

**Extras** *(userscript)*
- In-app **Themes** picker (replaces "Get Music Premium" in the profile menu) for colour, lyric weight/width/roundness, word pulse and karaoke settings
- Now-playing title block in fullscreen, plus an "Up next" card near the end of each song

---

## Requirements

| What | Why |
|---|---|
| [Better Lyrics](https://better-lyrics.boidu.dev/) | Provides the lyrics this theme styles |
| A Chromium browser, **version 139 or newer** | Uses relative colour syntax, anchor positioning, `corner-shape`, `shape()` and scroll-driven animations. Firefox and Safari are not supported |
| A userscript manager (Tampermonkey, Violentmonkey, etc.) | Needed for the features marked *(userscript)* above |

---

## Installation

### 1. Install the theme

**From the Better Lyrics theme store:** open the Better Lyrics options, go to Themes, search for **Material You Plus** and click install.

**From this repo:** in Better Lyrics, choose *Install from URL* and paste:

```
https://github.com/VincentPardy/Material-3-Expressive-Plus
```

### 2. Install the userscript (optional but recommended)

1. Install a userscript manager. (like Tamper Monkey)
2. Install the script from: (https://github.com/VincentPardy/UserScript-for-M3P)
3. Reload YouTube Music.

---

## Customisation

Everything is annotated in `style.css`. Most tweaks live in **section 1 (tokens)** at the top:

| Variable | What it does |
|---|---|
| `--seed` | The one colour the whole palette comes from |
| `--md-rond` | Font roundness, 0 (sharp) to 100 (fully round) |
| `--md-wdth` | Font width, 25 to 151 |
| `--md-wght-shift` | Added to every font weight (e.g. `100` = bolder) |
| `--ytm-w`, `--ytm-w-hero`, `--ytm-w-pill` | Carousel card sizes |
| `--fs-lyric` | Fullscreen lyric size |

Lyric weight, width, roundness and word pulse can also be changed live from the **Themes** picker if you have the userscript.

---

## Troubleshooting

- **Colours never change / no Themes menu / no karaoke:** the userscript isn't running. Check that it's enabled for `music.youtube.com`.
- **Lyrics look unstyled:** make sure Better Lyrics is enabled and that this theme is the active one.
- **Layout looks off in a small window:** a few measurements were tuned on a 1440p screen. See the "layout realignment" notes in `style.css` and adjust `--nav-h`, `--bar-h` and `--fs-offset`.
- **Heavy on performance:** disable the loader or the animated entrance rules in section 10, or turn on your system's reduced-motion setting, which the theme respects.

---

## Credits

Made by [VincentPardy](https://github.com/VincentPardy). Design language by Google's Material 3 Expressive. Lyrics by [Better Lyrics](https://better-lyrics.boidu.dev/).

Issues and suggestions welcome: please open an issue on this repo.

## License

Add a licence here (for example MIT) if you want others to reuse or remix the theme.
