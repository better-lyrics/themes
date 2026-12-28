# Better UI

A full YouTube Music redesign built directly on **Better Lyrics' canonical Design System**—bringing unified Smoked Glass chrome, squircle (`superellipse(1.6)`) geometry, tactile micro-interactions, and smooth WebGPU `@lyrics` typography across the entire app.

## ✨ Features

- **Unified Better Lyrics Smoked Glass UI**:
  - Cohesive translucent dark glass (`rgba(14, 14, 18, 0.52)` + blur) across the top navigation bar, sidebar/mini-guide, bottom player bar, sticky tabs, filter chips, carousel arrows, and `Song | Video` toggle.
  - Deep Smoked Solid (`#141417`) search dropdown for maximum contrast over colorful backgrounds, and glass-frosted popup menus, dialogs, and toasts.
  - Compact Smoked Glass caption bar on **Speed dial** cards that removes YouTube Music's tall muddy bottom gradient while keeping hover controls cleanly separated.
- **Native WebGPU Lyrics (`@lyrics`)**:
  - Paired typography: **Satoshi** across all YouTube Music & Better Lyrics UI chrome, paired with **Inter** (variable optical sizing, `600` main / `550` translation & romanization) for crisp, high-legibility lyrics with per-language `var(--noto-sans-universal)` CJK fallback.
  - Gentle sine `ease-in-out` vertical float (`-0.02em`) on `richsync` lyrics with zero horizontal wobble, subtle long-syllable swell (`> 1.5s`), soft white glow, and HDR linear highlight support.
  - Smooth past-line fade (`opacity: 1 -> 0`) with instant clarity on scroll or hover.
- **Squircle Geometry & Tactile Motion**:
  - Signature Better Lyrics `corner-shape: superellipse(1.6)` on Chromium with proportional radii (`6px` tracklist thumbnails, `8px` controls/top result, `12px` shelf cards, `14px` player art).
  - Tactile hover & press micro-interactions on card play overlays, buttons, and chrome icon controls, fully respecting `prefers-reduced-motion: reduce`.
- **GPU Background, Shaders & PiP Ready**:
  - Automatically enables `show-on-browse-pages: true` via `@lyrics { background }` so Better Lyrics GPU backgrounds & Shaders shine through browse pages out of the box.
  - Picture-in-Picture (PiP) safe: preserves `.blyrics-pip-backdrop` transparency and isolates mobile lyric sizing to `ytmusic-app`.

## 🎨 Recommended Settings

- Better Lyrics **3.2.0+** with WebGPU renderer and Animated Player Background enabled.
- Works seamlessly with or without Better Lyrics Shaders (auto-falls back to a clean `#1a1a1c` dark surface when browse background is disabled).
