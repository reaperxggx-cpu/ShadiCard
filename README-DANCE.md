# Wedding dance integration

This repository contains the original ShadiCard project and the new dancing characters video integrated on the final invitation page.

## GitHub / Vercel
Upload the contents of this folder to the root of your GitHub repository (not inside another folder), then deploy on Vercel. Existing admin/API configuration remains unchanged; use the original README for environment setup.

Demo: open /invite/demo?preview=1 after deployment if your existing route supports it.

## Files
- public/img/dance.webm: transparent VP9 dance video, looped and muted on the final page.
- public/img/dance-poster.png: original-character transparent fallback image.
- public/media/sss-original.mp4: supplied green-screen source video, not loaded by the page.
- public/party.js: replaces the final still image with the video, resets playback on page changes, and falls back to the still if video fails.

The supplied clip is about four seconds and loops; the loop seam may be visible. Existing music plays separately. The original dance.webp is preserved but no longer used by the final-page troupe. Transparency was extracted from the green screen and may need edge refinement. No external video service is needed at runtime.
