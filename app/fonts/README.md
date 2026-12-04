# Fonts

- `AlloVariableFriendly.woff2`: Allo 1.0, Friendly cut (roundness fixed at 50, weight 100–900), by Josh Puckett — https://allo.joshpuckett.me/
  Licensed under the SIL Open Font License 1.1; see `OFL.txt` (also served at `/fonts/Allo-OFL.txt`).
  Loaded with `next/font/local` in `app/layout.tsx` as `--font-allo` (headlines, player names, big numbers).
- `Allo-SemiBold.ttf`: static instance of that same cut at weight 650, for OG/Twitter ImageResponse cards. Satori (the ImageResponse renderer) does not support woff2, so this TTF is the format those cards load. Same OFL 1.1; see `OFL.txt`.
- `IBMPlexMono-Medium.ttf`: IBM Plex Mono Medium, for OG card labels. SIL Open Font License 1.1; see `IBMPlexMono-OFL.txt`.
- IBM Plex Sans / IBM Plex Mono on the site itself are loaded from Google Fonts via `next/font/google` (self-hosted at build time, OFL 1.1).
