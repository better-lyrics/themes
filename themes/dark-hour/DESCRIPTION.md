P3R BL Theme brings the angular menus, cyan highlights, and underwater clock of Persona 3 Reload to YouTube Music—covering the player, lyrics, Home, Artist, and Album/Playlist views with pure CSS.

### Features

- **Home stage**: Anchors an animated protagonist portrait and vertical `HOME` filter counter alongside mood chips on the left, while angled shelves glide diagonally across the underwater clock.
- **Artist stage**: Frames the artist banner inside a jagged prism shard on the right over a skewed dark-navy stage with numbered Top Songs (revealing cover art on hover) and horizontal carousels extending beneath the glass.
- **Album & Playlist view**: Arranges tracks on the left as angled Social Link–style cards, places an animated center portrait holding the native artist or curator photo (with a music emblem fallback), and displays release artwork and details on the right.
- **Fullscreen player & diagonal lyrics**: Album art blends into the underwater clock in cyan while synced lyrics glide diagonally—sung lines stay bright, unsung lines stay distinct, long sustained words carry a soft glow, and text crossing the fullscreen white arc inverts cleanly to blue. Click the cover to play or pause, use the arrows to switch tracks, and drag the red edge to seek.
- **Instrumental mode**: Shows a unified white `♪` + horizontal progress bar during instrumental breaks, and displays the track title and artist in fullscreen when no lyrics are available.
- **Ready out of the box**: Loads universal Google Fonts (`Zen Kaku Gothic New`, `Barlow Semi Condensed`, `M PLUS 1`), animated water, and bubbles with no local font setup or shader required.

### Companion Userscript (Optional, Recommended)

All browse views and the core player work with CSS alone, while the companion userscript is **recommended** for a smoother playback experience:

- **Lower CPU usage**: Moves the animated water surface to WebGL2 (automatically falling back to CSS when WebGL2 is unavailable or reduced motion is enabled).
- **Smoother fullscreen playback**: Isolates fullscreen progress updates so the browser skips recalculating styles across the entire player every frame.
- **Continuous lyric scrolling**: Enables steady, duration-paced continuous scrolling across lyrics and instrumental breaks, paired with a custom P3R **Resume autoscroll** button when you scroll manually.

**How to install:**
1. Install a userscript manager extension such as **Tampermonkey**, **Violentmonkey**, or **Greasemonkey**.
2. Open the direct userscript link and click **Install**:  
   `https://raw.githubusercontent.com/stoy109/P3RBLTheme/main/p3r-bl-theme-motion.user.js`
3. Reload YouTube Music with the script enabled for `music.youtube.com`.

### Requirements & Tips

- **Window size**: The two-column player layout activates at **1050 × 580 CSS pixels** or larger; the desktop Home, Artist, and Album/Playlist stages activate at **1100 × 620 CSS pixels** or larger.
- **Fullscreen timeline**: Enable **Fullscreen Controls** in Better Lyrics to display the interactive seek bar.
- **Optional shader**: An audio-responsive shader preset (`shader.json`) is available in the [GitHub repository](https://github.com/stoy109/P3RBLTheme).
