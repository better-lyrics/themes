P3R BL Theme brings the angular menus, cyan highlights, and underwater clock of Persona 3 Reload to YouTube Music—rebuilt for **Better Lyrics 3.2** with native `@lyrics` styling, built-in underwater shader backgrounds, and full P3R desktop stages for Home, Explore, Search, Artist, Album, Playlist, and Fullscreen views.

### Features

- **Home stage**: Anchors an animated protagonist portrait and vertical `HOME` filter counter alongside mood chips on the left, while angled shelves glide diagonally across the underwater clock.
- **Explore & Search stages**: Restyles **Explore** with angled P3R navigation banners, shelf headers, and stylized mood strips, and transforms **Search** with a `SEARCH` filter header, reaching Makoto backdrop, highlighted top-result card, and skewed result rows.
- **Artist stage**: Frames the artist banner inside a jagged prism shard on the right over a skewed dark-navy stage with numbered Top Songs (revealing cover art on hover) and horizontal carousels extending beneath the glass.
- **Album & Playlist view**: Redesigned three-column Social Link–style layout with angled track cards on the left (numbered for `ALBUM`, cover thumbnails for `PLAYLIST`), an animated center Makoto portrait holding the framed artist/curator tarot card (with a butterfly emblem fallback), and release details on the right.
- **Built-in Song & Video shader backgrounds**: Uses Better Lyrics 3.2's native WebGPU/WebGL2 background engine—no external shader extension needed. **Song mode** tints the audio-reactive shader in Persona cyan through a sharp diagonal cutout with underwater sunbeams; **Video mode** releases the filter so ambient music-video colors shine behind left-softened lyrics with dynamic video-colored sustained word glow.
- **Fullscreen player & diagonal native lyrics**: Synced lyrics glide diagonally over the underwater clock with a P3R hover highlight plate, crisp word-by-word glow, cyan HDR edge accents, a native 12-lobe cyan instrumental ring, and clean blue text inversion across the fullscreen white arc. Click the cover to play or pause, use the arrows to switch tracks, and drag the red edge to seek.
- **Ready out of the box**: Loads universal Google Fonts (`Zen Kaku Gothic New`, `Barlow Semi Condensed`, `M PLUS 1`), animated water, and bubbles with no local font setup required.

### Known Issues (Better Lyrics `3.2.0-canary`)

Both issues below come from upstream Better Lyrics `3.2.0-canary` and **can be fixed temporarily using the companion userscript** until resolved upstream:

- **Rotated lyric hover/click offset**: Because the lyrics panel is rotated (`-7deg`), Better Lyrics's current canvas hit-testing can misalign hover highlights and click-to-seek targets—especially toward lower lines. The companion userscript temporarily remaps pointer coordinates so hovering and clicking lyrics line up accurately.
- **Animated album art blocked in Firefox / Zen Browser**: Better Lyrics currently loads animated covers with `crossOrigin = "anonymous"`, which Firefox-based browsers block with a CORS `Origin` header error. The companion userscript includes a temporary fallback that plays animated covers in Firefox/Zen (Linux users also need HEVC/H.265 decoding enabled in the browser).

### Companion Userscript (Optional, Recommended)

All browse views, native lyrics, and shader backgrounds work with the theme alone, while the companion userscript (`v2.0.0`) is **recommended** for smoother playback and temporary BL 3.2 fixes:

- **Lower CPU usage**: Moves the animated water surface to WebGL2 (automatically falling back to CSS when WebGL2 is unavailable or reduced motion is enabled).
- **Smoother fullscreen playback & transitions**: Isolates fullscreen progress updates per frame and adds snappy P3R tab and artwork transitions.
- **Temporary BL 3.2 fixes**: Remaps rotated lyric hover/click hit-testing and restores animated album art playback on Firefox / Zen Browser.

**How to install:**
1. Install a userscript manager extension such as **Tampermonkey**, **Violentmonkey**, or **Greasemonkey**.
2. Open the direct userscript link and click **Install**:  
   `https://raw.githubusercontent.com/stoy109/P3RBLTheme/main/p3r-bl-theme-motion.user.js`
3. Reload YouTube Music with the script enabled for `music.youtube.com`.

### Requirements & Tips

- **Better Lyrics**: `3.2.0.4-canary` or `3.2.0` stable and later (for Better Lyrics `3.0`–`3.1`, the Marketplace automatically serves `v1.3.1`).
- **Window size**: The two-column player layout activates at **1050 × 580 CSS pixels** or larger; the desktop Home, Explore, Search, Artist, and Album/Playlist stages activate at **1100 × 620 CSS pixels** or larger.
- **Fullscreen timeline**: Enable **Fullscreen Controls** in Better Lyrics to display the interactive seek bar.
