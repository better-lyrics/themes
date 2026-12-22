# Better Lyrics Theme Store

[![Install Better Lyrics Harmonizer](https://img.shields.io/badge/Install-Better%20Lyrics%20Harmonizer-blue?logo=github)](https://github.com/apps/better-lyrics-harmonizer/installations/new)
[![Themes](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fbetter-lyrics%2Fthemes%2Fmaster%2Findex.json&query=%24.themes.length&label=themes&color=blue)](https://github.com/better-lyrics/themes)
[![Last Updated](https://badgen.net/github/last-commit/better-lyrics/themes)](https://github.com/better-lyrics/themes/commits)
[![Discord](https://badgen.net/badge/icon/discord?icon=discord&label)](https://discord.gg/UsHE3d5fWF)
[![License](https://badgen.net/badge/license/MIT/blue)](https://github.com/better-lyrics/themes/blob/master/LICENSE)

Community themes for [Better Lyrics](https://github.com/better-lyrics/better-lyrics).

## Browse Themes

Open the Better Lyrics extension options → **Themes** tab → **Browse Themes** to explore and install themes directly.

## Submit Your Theme

Want to add your theme to the store? Follow these steps:

### Quick Start

Scaffold a new theme instantly with the CLI:

```bash
npx create-bl-theme@latest my-theme
```

This creates a ready-to-use theme with all required files. You can also validate your theme before submitting:

```bash
npx create-bl-theme@latest validate ./my-theme
```

### 1. Create Your Theme Repository

Your theme repo must include these files:

```
your-theme-repo/
├── metadata.json    # Theme info (required)
├── style.rics       # Your theme styles (or style.css)
├── DESCRIPTION.md   # Rich description (optional - takes precedence over metadata.json)
├── cover.png        # Cover image (optional - first image used if missing)
├── shader.json      # Shader config (optional)
└── images/          # Screenshots (required - at least one)
    ├── 1.png
    └── 2.png
```

### 2. Create `metadata.json`

```json
{
  "id": "your-unique-theme-id",
  "title": "Your Theme Name",
  "description": "A brief description of your theme and what makes it unique.",
  "creators": ["your-github-username"],
  "minVersion": "2.0.5.6",
  "hasShaders": false,
  "version": "1.0.0",
  "tags": ["dark", "minimal", "colorful"],
  "images": ["1.png", "2.png"]
}
```

| Field       | Required | Description                                                                 |
| ----------- | -------- | --------------------------------------------------------------------------- |
| id          | Yes      | Unique identifier (lowercase, hyphens allowed)                              |
| title       | Yes      | Display name                                                                |
| description | \*       | What your theme does (\*required unless DESCRIPTION.md exists)              |
| creators    | Yes      | Array of GitHub usernames                                                   |
| minVersion  | Yes      | Minimum Better Lyrics version required                                      |
| hasShaders  | Yes      | Whether theme includes shader.json                                          |
| version     | Yes      | Your theme's version (semver)                                               |
| tags        | No       | Searchable tags                                                             |
| images      | Yes      | Filenames in the images/ folder (first image used as cover if no cover.png) |

### 3. (Optional) Create `DESCRIPTION.md`

For richer descriptions with markdown formatting, create a `DESCRIPTION.md` file in your repo root:

```markdown
A beautiful dark theme with smooth animations.

## Features

- Custom gradient backgrounds
- Smooth lyric transitions
- **Rich sync** word-by-word highlighting

## Installation Notes

This theme works best with the album art background enabled.
```

**Benefits:**

- Full markdown support with headers, lists, images, and more
- GitHub renders the file nicely in your repo
- Easier to maintain longer descriptions

**Note:** If both `DESCRIPTION.md` and the `description` field in `metadata.json` exist, `DESCRIPTION.md` takes precedence.

### 4. Submit It

Open a [Submit theme issue](https://github.com/better-lyrics/themes/issues/new?template=submit-theme.yml), enter your repo, and submit. A pull request gets opened and checked for you. Once a maintainer merges it, your theme is live.

### 5. Enable Auto-Updates (Recommended)

Install the GitHub App to automatically publish updates when you push:

[![Install Better Lyrics Harmonizer](https://img.shields.io/badge/Install-Better%20Lyrics%20Harmonizer-blue?logo=github)](https://github.com/apps/better-lyrics-harmonizer/installations/new)

Once installed, just bump the `version` in your `metadata.json` and push - your theme updates automatically!

## Versioning & Compatibility

You set two version fields in `metadata.json`. `version` is your theme's release number. `minVersion` is the lowest Better Lyrics version your theme needs to work.

If your `style.rics` or `style.css` uses an `@lyrics` block, the registry requires `minVersion` of `3.2.0` or later.

A three-part minimum like `3.3.0` allows every canary for that release. If your theme needs a feature introduced in `3.3.0.2`, use that full version. Users on `3.3.0.1` keep the previous compatible build. Stable `3.3.0` and later releases meet either minimum.

Test native `@lyrics` properties and formulas in the Better Lyrics editor. The registry checks the minimum version and validates the surrounding RICS separately.

When you raise `minVersion`, the store keeps the previous build for people who still need it. Anyone new enough gets your latest build.

This protection applies to Marketplace installs. Better Lyrics 3.0.2 fetches direct GitHub installs from the selected branch without checking `minVersion`. If you share a direct install link, keep a compatible branch available for those users.

You don't list builds or write any compatibility range. Bump `version`, set `minVersion`, push. The store figures out which build each user gets.

For example, if you ship `1.7.6` needing `2.2.0.0`, then later ship `2.0.0` needing `2.5.0.0`:

- Someone on extension `2.3` can't run `2.0.0`, so they keep getting `1.7.6`.
- Someone on extension `2.6` gets `2.0.0`.

## Guidelines

- Test your theme with the latest Better Lyrics version
- Include at least one screenshot in the images/ folder
- Use 16:9 aspect ratio for images (1280x720 recommended)
- Keep your description concise but informative
- Don't include malicious or obfuscated CSS

## Install Count Badge

Add an install count/rating badge to your theme's README:

```markdown
[![Installs](https://img.shields.io/endpoint?url=https://better-lyrics-themes-api.boidu.dev/api/badge/your-theme-id)](https://github.com/your-username/your-theme-repo)

[![Rating](https://img.shields.io/endpoint?url=https://better-lyrics-themes-api.boidu.dev/api/badge/your-theme-id/rating)](https://github.com/your-username/your-theme-repo)
```

Replace `your-theme-id` with the `id` from your `metadata.json` & `your-username/your-theme-repo` with your GitHub repo path.
You can customize the badge with [shields.io query parameters](https://shields.io/badges/endpoint-badge) like `&style=for-the-badge` or `&labelColor=black`.

## Direct Install

Users can also install themes directly from any GitHub repo URL via **Install from URL** in the extension, no submission required.

## License

Themes are maintained by their respective creators. Check individual theme repositories for licensing information.
