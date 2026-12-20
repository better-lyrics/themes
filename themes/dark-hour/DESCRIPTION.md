P3R BL Theme brings the angular menus, cyan highlights, and underwater clock of Persona 3 Reload to YouTube Music. Synced lyrics glide diagonally across the screen—sung lines stay bright while upcoming lines fade into the water.

### Features

- **Fullscreen player**: Album art blends into the underwater clock in cyan, while lyrics, romanization, and translations passing over the white arc invert cleanly to blue. Click the cover to play or pause, use the arrows to switch tracks, and drag the red edge to seek.
- **Instrumental mode**: Shows a unified white `♪` + horizontal progress bar during instrumental breaks, and displays the track title and artist in fullscreen when no lyrics are available.
- **Ready out of the box**: Loads universal Google Fonts (`Zen Kaku Gothic New`, `Barlow Semi Condensed`, `M PLUS 1`), animated water, and bubbles with no local font setup or shader required.

### Companion Userscript (Optional, Recommended)

While the theme works with CSS alone, installing the companion userscript is **recommended** for a better experience:

- **Lower CPU usage**: Moves the animated water surface to WebGL2 (automatically falling back to CSS when WebGL2 is unavailable or reduced motion is enabled).
- **Smoother fullscreen playback**: Isolates fullscreen progress updates so the browser skips recalculating styles across the entire player every frame.
- **Continuous lyric scrolling**: Enables steady, duration-paced continuous scrolling across lyrics and instrumental breaks, paired with a custom P3R **Resume autoscroll** button when you scroll manually.

**How to install:**
1. Install a userscript manager extension such as **Tampermonkey**, **Violentmonkey**, or **Greasemonkey**.
2. Open the direct userscript link and click **Install**:  
   `https://raw.githubusercontent.com/stoy109/P3RBLTheme/main/p3r-bl-theme-motion.user.js`
3. Reload YouTube Music with the script enabled for `music.youtube.com`.

### Requirements & Tips

- **Window size**: The two-column layout activates at **1050 × 580 CSS pixels** or larger.
- **Fullscreen timeline**: Enable **Fullscreen Controls** in Better Lyrics to display the interactive seek bar.
- **Optional shader**: An audio-responsive shader preset (`shader.json`) is available in the [GitHub repository](https://github.com/stoy109/P3RBLTheme).
