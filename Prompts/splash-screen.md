# Splash Screen — Gemini AI Generation Prompt

## Specifications
- **Size**: 1284 × 2778 px minimum (iPhone 12 Pro Max — safe for all devices)
- **Recommended**: 2048 × 2048 px (Expo uses this as a square and centers it)
- **Format**: PNG
- **Safe zone**: Keep all important content within the center 600 × 600 px (Expo crops edges on some screens)

> **Note**: Expo's default behavior is to use a 2048×2048 PNG and resize/center it on both Android and iOS. The background color is set separately in `app.config.js` — so your image can have a transparent or matching background.

---

## Primary Prompt (Full Bleed)

> A vertical Ramadan app splash screen for a mobile app, 1284×2778 pixels. Deep forest-green background (#0D1B0F) covering the entire canvas. In the center, a large ornate golden crescent moon (#C9A84C) and star symbol — glowing softly with a warm halo. Below the crescent, elegant Arabic calligraphy reading "رمضان مبارك" (Ramadan Mubarak) in Islamic gold, written in Thuluth calligraphy style. Below the Arabic text, the English subtitle "Ramadan 2026" in a thin, spaced-out serif font in muted gold. The background features a very subtle full-bleed geometric Islamic tessellation (arabesque pattern) in slightly lighter green (#1E3A28) — like watermark texture. The overall feel is sacred, nocturnal, and premium. No other UI elements.

---

## Alternative Prompts

### Option A — Minimalist
> Splash screen for an Android app, 1284×2778px. Solid deep green background (#0D1B0F). Perfectly centered: a large thin golden crescent moon outline (not filled, just the stroke outline) in Islamic gold (#C9A84C). Beneath the crescent, a small five-pointed star. Below that, Arabic text "رمضان ١٤٤٧" in elegant calligraphy. The design is ultra-minimal — lots of negative space, no patterns or ornaments. Elegant and modern.

### Option B — Night Sky
> Ramadan 2026 mobile app splash screen, vertical format 1284×2778px. Night sky scene stylized as flat illustration: deep gradient from dark green (#0D1B0F) at the bottom to deep navy at the top. A golden crescent moon in the upper center with scattered geometric star shapes. Below, a stylized mosque dome silhouette as a dark horizon. In the center foreground, glowing golden Arabic text "رمضان مبارك". The art style is geometric and modern, reminiscent of Islamic geometric art. No photorealism.

### Option C — Lantern Scene
> Vertical splash screen 1284×2778px for a Ramadan app. Deep green-black background. Multiple hanging ornate Ramadan lanterns (fanoos) at different heights — large in center, smaller on sides — all in glowing gold with warm amber light spilling downward. Below the lanterns, golden crescent and star. At the bottom third, the app name "Ramadan Timetable" in elegant thin lettering. Atmospheric, warm, festive but calm. Suitable as a mobile app loading screen.

---

## Style Notes for Gemini
- **Colors**: Background `#0D1B0F`, Gold `#C9A84C`, Card/texture `#1E3A28`
- **Feel**: Ramadan night, spiritual, calm, elegant dark theme
- **NO**: Photographs, people, country flags, generic gradients
- **YES**: Islamic geometric patterns, calligraphy, crescent/star, lanterns, arabesque
- **Text in image** (optional): "رمضان مبارك" and/or "2026" — but app name in English is optional as it appears in OS anyway

---

## Expo Splash Screen Config (`app.config.js`)
```js
splash: {
  image: './assets/images/splash.png',
  resizeMode: 'contain',    // or 'cover' for full-bleed
  backgroundColor: '#0D1B0F',
}
```

Use `resizeMode: 'contain'` to preserve aspect ratio with background color filling the rest.
Use `resizeMode: 'cover'` if your image is designed to bleed to all edges.

---

## Post-Generation Steps
1. Save as `assets/images/splash.png`
2. Update `app.config.js` if changing `resizeMode`
3. Run `npx expo start --clear` after replacing
