# Ebony News Today

A demo news app built with **Expo** and **React Native**, inspired by the NewsBreak home feed experience.

## Features (Demo)

- **Home feed** — NewsBreak-style layout with location header, category tabs, and card-based articles
- **Category filtering** — For You, Local, Politics, Business, Sports, Entertainment, Community
- **Pull to refresh** — Simulated feed refresh on the home screen
- **Article detail** — Full article view with share and bookmark actions
- **Discover / Search** — Search articles and browse trending topics
- **Saved articles** — Bookmark articles and view them in the Saved tab
- **Profile** — Demo settings screen with notification toggles

## Getting Started

```bash
npm install
npm start
```

Then press:
- `w` — open in web browser
- `i` — open iOS simulator
- `a` — open Android emulator

Or scan the QR code with the Expo Go app on your phone.

## Project Structure

```
app/
  (tabs)/
    index.tsx      # Home feed (first screen)
    discover.tsx   # Search & topics
    saved.tsx      # Bookmarked articles
    profile.tsx    # User settings
  article/[id].tsx # Article detail
components/        # Reusable UI components
data/              # Mock news data
context/           # App state (bookmarks)
```

## Tech Stack

- Expo SDK 56
- React Native 0.85
- Expo Router (file-based navigation)
- TypeScript
