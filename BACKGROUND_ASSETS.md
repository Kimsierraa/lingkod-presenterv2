# Worship background inventory

Updated November 27, 2026, after the user supplied **GIFs.zip**.

## Supplied animations

All nine supplied files are genuine GIF animations, each with nine distinct decoded frames and an infinite-loop setting. No PNG sprite sheets were present, so no frame-sheet assembly was needed. All nine animations are distinct.

| Supplied file | Published file | Category | Resolution | Frames | Loop duration | Published bytes |
| --- | --- | --- | --- | --- | --- | --- |
| Advent.gif | advent-wreath-glow.gif | Advent / Recollection | 552 × 300 | 9 | 1.62 s | 365,096 |
| Blessed.gif | golden-light.gif | Deep Worship | 553 × 309 | 9 | 1.62 s | 495,132 |
| Breathe.gif | ethereal-blue-waves.gif | Deep Worship | 551 × 309 | 9 | 1.71 s | 409,032 |
| Chalice.gif | golden-chalice.gif | Symbolic / Special | 552 × 309 | 9 | 1.80 s | 411,599 |
| Cross.gif | cross-at-sunset.gif | Prayer / Reflection | 549 × 306 | 9 | 1.80 s | 384,765 |
| Sky.gif | heavenly-sky.gif | Praise / Holy Spirit | 553 × 309 | 9 | 1.62 s | 646,303 |
| VioletBlue.gif | purple-blue-drift.gif | Deep Worship | 551 × 307 | 9 | 1.98 s | 423,636 |
| Water.gif | ocean-sunrise.gif | Peace / Surrender | 553 × 307 | 9 | 1.71 s | 532,686 |
| Window.gif | stained-glass-light.gif | Prayer / Reflection | 553 × 309 | 9 | 1.62 s | 339,736 |

Lossless optimization reduced the GIF total from **4,160,952** to **4,007,985 bytes**, a saving of **152,967 bytes (3.7%)**. All 81 decoded frames, opacity, dimensions, original frame delays and infinite-loop settings were verified against the supplied originals. No upscaling or generated replacement artwork was used. Nine static JPEG previews total **39,392 bytes**, so the gallery does not play every animation at once.

## Static Advent screens

- **advent-event-poster.jpg**: original 1080 × 1440 JPEG attachment, unchanged at 83,241 bytes. The full poster remains visible with contain sizing.
- **advent-candles-still.png**: a static 552 × 300 PNG exported from the first Advent GIF frame. This is available separately as **Advent Candles · still** for blank/idle screens.
- The separate original files previously called **advent_candles_on_velvet_purple.png** and **advent_recollection_purple_candlelight.png** were not in the supplied archive. They are not claimed as recovered.

## Integration

All published media files are at the app root for the user's manual GitHub upload. Categories and tags live in **backgrounds.mjs**. Every registry image and preview uses an app-relative path, including under **/lingkod-presenterv2/**. Existing backdrop IDs, uploaded media, typography, lyric navigation and separate blank-screen selection are preserved. The offline cache includes every registered media file and preview; the cache version was advanced.

## Verified

- Seven automated checks passed, including the supplied 434-song library, navigation, safe imports, setlist round-tripping, published-path resolution and serving every media file with its correct image type.
- All nine GIFs decoded and displayed in Edge under the simulated GitHub Pages project path.
- Two captures of the same lyric stage showed different animation frames while the lyrics remained unchanged.
- Category/tag filtering, live background selection, operator-to-projector updates, verse changes, a separate static Advent blank screen, blank/restore and Laptop Mode were checked.
- The local preview server was then stopped. The app reloaded from its offline cache, and all nine GIFs remained available and decoded successfully.
- No app console errors or warnings were captured during the online checks.
- This package has not been uploaded or deployed by this task. A physical projector and the updated public GitHub Pages deployment were not tested.
