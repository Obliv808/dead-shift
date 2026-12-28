# Uploading DEAD SHIFT to itch.io

`index.html` is **100% self-contained** (procedural PBR textures, embedded Three.js r186 + PeerJS, synthesized Web Audio, zero external URLs or server requirements), making it ideal for itch.io HTML5 hosting.

## 1. Create the Upload Zip
From the project root:
```bash
zip dead-shift-itch.zip index.html
```
Upload `dead-shift-itch.zip` directly to your itch.io project page.

## 2. Recommended itch.io Project Settings
- **Kind of project**: HTML
- **Viewport dimensions**: `1280` × `720` (also works great in fluid/responsive containers)
- **Frame options**:
  - ✅ **Fullscreen button** (strongly recommended for pointer lock!)
  - ✅ **Mobile friendly** (built-in touch joystick & buttons activate on coarse pointers)
  - ✅ **Automatically start on page load** (or leave off for a custom cover banner)
  - ❌ **SharedArrayBuffer support** (keep OFF — not needed)
- **Default genre**: Action / Horror / Survival
- **Suggested tags**: `3d`, `horror`, `survival-horror`, `co-op`, `multiplayer`, `first-person`, `extraction`, `procedural`, `singleplayer`, `atmospheric`

## 3. Built-In itch.io Polish Features
- **Above-the-fold title screen** sized cleanly for `1280×720` embeds with collapsible **Co-op** and **Controls** drawers.
- **Automatic iframe pointer-lock fallback** to drag-to-look if a host blocks mouse capture.
- **Scroll-blocking guard** for `Space` and Arrow keys inside embeds.
- **Persistent browser records** (`BEST HAUL`, `FASTEST`, `DEEPEST`, `EXTRACTS`) and one-click **Copy Run Card** buttons on Win/Fail screens for comment-section score sharing.
- **Quick Retry** button on fail screens.
- **`F9` Photo Mode** hides HUD overlays cleanly for taking screenshots and GIFs.
- **OpenGraph / Twitter Card meta tags** and inline SVG hazard favicon.
