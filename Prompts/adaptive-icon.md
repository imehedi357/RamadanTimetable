# Adaptive Icon (Android) — Gemini AI Generation Prompt

## What Is an Adaptive Icon?
Android 8.0+ uses "adaptive icons" — the system applies a mask (circle, rounded square, squircle, etc.) depending on the device launcher. Your `adaptive-icon.png` is the **foreground layer** only; the background is defined separately (solid color `#0D1B0F` in `app.config.js`).

## Specifications
- **Size**: 1024 × 1024 px
- **Format**: PNG with **transparency** (important — the background color is set separately)
- **Safe zone**: The center 66% (≈680 × 680 px) is always visible regardless of mask shape. Keep all meaningful content inside this circle.
- **Bleed area**: The outer 17% on each side may be clipped by the launcher mask.

---

## Primary Prompt

> An Android adaptive icon foreground layer, 1024×1024 pixels, PNG with transparent background. The content must stay within a centered circle of about 680px diameter. Centered in the canvas: a large glowing Islamic gold crescent moon (#C9A84C) with a single five-pointed star below and to the right of the crescent tip. The crescent has a soft golden glow effect. Style is flat/semi-flat, modern, no photorealism. Transparent background — the background will be dark green (#0D1B0F). The icon should look great when a circular or rounded-square mask is applied by Android. No text. No border. Clean and spiritual.

---

## Alternative Prompts

### Option A — Mosque + Crescent
> Android adaptive icon foreground only. Transparent background. 1024×1024px. Centered within a 680px safe zone: a stylized golden mosque silhouette (simplified dome + two minarets) at the bottom, with a crescent moon and star above it — all in Islamic gold (#C9A84C). The design is flat and geometric, suited for a small icon that reads clearly at 48dp. No background color (transparent). No text.

### Option B — Lantern
> Adaptive icon foreground layer for Android. PNG 1024×1024, transparent background. Centered in the safe zone: an ornate Islamic Ramadan lantern (fanoos) in glowing gold (#C9A84C). The lantern is geometric and flat-styled, not photorealistic. A simple crescent moon and star floats above the lantern. The design works well when cropped to a circle or rounded square. No background fill.

---

## Style Notes
- **Transparency is required** — the background is `#0D1B0F` (dark green) set in `app.config.js`
- All content must fit inside the **680px center circle** (66% of 1024px)
- The style must match the app icon for consistency — same gold color, same geometric feel

---

## Expo Config (`app.config.js`)
```js
android: {
  adaptiveIcon: {
    foregroundImage: './assets/images/adaptive-icon.png',
    backgroundColor: '#0D1B0F',
  },
}
```

---

## Post-Generation Steps
1. Save as `assets/images/adaptive-icon.png` (with transparency)
2. The background `#0D1B0F` is already set in `app.config.js`
3. Run `npx expo start --clear` to see changes in the emulator/device
4. Test by long-pressing the app icon on your device to see the adaptive shape
