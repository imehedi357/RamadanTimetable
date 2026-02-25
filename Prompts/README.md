# Prompts — AI Image Generation for Ramadan Timetable 2026

These markdown files contain detailed prompts for generating app design assets using **Gemini AI** (or any other AI image generator like Midjourney, DALL-E, Stable Diffusion, Adobe Firefly, etc.).

## Files in This Folder

| File | Asset | Output Size | Purpose |
|------|-------|-------------|---------|
| `app-icon.md` | App Icon | 1024 × 1024 px | Google Play Store icon, home screen icon |
| `adaptive-icon.md` | Adaptive Icon | 1024 × 1024 px (transparent) | Android 8.0+ adaptive icon foreground layer |
| `splash-screen.md` | Splash Screen | 1284 × 2778 px (or 2048 × 2048) | Loading screen shown on app launch |

## Color Reference (for Gemini prompts)

```
Background:  #0D1B0F  — deep green-black (Ramadan night sky)
Card:        #1E3A28  — muted dark green (subtle texture)
Accent Gold: #C9A84C  — Islamic gold (primary accent)
Text:        #F5F0E8  — warm white
Seheri:      #4FC3F7  — sky blue
Iftar:       #FFB74D  — sunset orange
```

## How to Use

1. Open the relevant `.md` file
2. Copy the **Primary Prompt** (or choose an alternative)
3. Paste into [Gemini](https://gemini.google.com), [Midjourney](https://midjourney.com), [DALL-E](https://openai.com/dall-e), or [Adobe Firefly](https://firefly.adobe.com)
4. Download the generated image
5. Save to the path specified in the file (e.g., `assets/images/icon.png`)
6. Run `npx expo start --clear` to apply changes

## Tips for Best Results

- **Iterate**: Try multiple variations of the prompt and pick the best one
- **Upscale**: Use an upscaler (e.g., Real-ESRGAN, Topaz AI) if the output isn't sharp enough
- **Refine**: Add "high quality, sharp, 4K, clean" to improve output quality
- **Color correct**: Use any photo editor to fine-tune colors to match the exact hex values above

## Before Play Store Release

- [ ] `assets/images/icon.png` — 1024×1024 PNG, no transparency, no rounded corners
- [ ] `assets/images/adaptive-icon.png` — 1024×1024 PNG, **with transparency**
- [ ] `assets/images/splash.png` — minimum 1284×2778 px PNG
- [ ] Feature graphic (1024×500 px) — for Google Play Store listing page header (create separately)
- [ ] Screenshots (min 2, max 8 per device type) — from emulator or physical device
