# Hover Expanding Cards UI Upgrade — Runnable Project

Recreation of the uploaded **“HOVER EXPANDING CARDS UI UPGRADE — HTML | CSS”** video.

## What the video shows

The screen title is “HOVER EXPANDING CARDS UI UPGRADE”. It contains two planet-card demonstrations:
- BASIC HOVER EXPANDING CARDS UI
- PREMIUM HOVER EXPANDING CARDS UI

Both show eight labeled cards: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. Hovering a card expands it horizontally while the remaining cards stay narrow. The premium example adds a dark framed container and dims inactive cards while the focused card is enlarged.

## Recreated features
- Two separate basic and premium card strips.
- Eight planet cards with locally bundled artwork captured from the uploaded video frames.
- Flex-based expanding-card interaction.
- Premium focused-card glow and dimming of non-active cards.
- Click and keyboard focus selection with status text.
- Responsive card sizing for narrow screens.
- No runtime dependency or remote image request for planet artwork.

## Readable source fragments from the video

The editor text is small and partially blurred. The following snippets preserve the visible structure and the readable flex-expansion behavior, normalized into a minimal example:

### HTML

```html
<div class="cards-container">
  <div class="card">
    <img src="planet.jpg" alt="Planet">
    <div class="card-content">
      <h3>Earth</h3>
    </div>
  </div>
  <div class="card">...</div>
</div>
```

### CSS

```css
.cards-container {
  display: flex;
  gap: 8px;
  width: 100%;
  height: 300px;
}

.card {
  flex: 1;
  position: relative;
  overflow: hidden;
  border-radius: 12px;
  transition: flex .5s ease;
}

.card:hover {
  flex: 4;
}
```

The full original source code is not legible in the recording. The complete HTML/CSS/JS project here is a functional recreation of the shown UI, not a byte-for-byte extraction of the creator's original source.

## Run locally

No installation or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Project structure

```text
hover-expanding-cards-ui-upgrade-project/
├── index.html
├── README.md
├── assets/
│   ├── mercury.jpg
│   ├── venus.jpg
│   ├── earth.jpg
│   ├── mars.jpg
│   ├── jupiter.jpg
│   ├── saturn.jpg
│   ├── uranus.jpg
│   └── neptune.jpg
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

The planet art assets are crops from the provided video itself. Some fine details in the source editor are not readable enough to transcribe reliably, so they are not presented as exact original code.
