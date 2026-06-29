# ស្រុកស្រែ (Srok Srae)

A mobile farming / life-sim game set in a rural Cambodian village in the early
2000s — plant rice and other crops, raise animals, process goods at village
stations, and sell at the local market to grow your village. Built with
[Expo](https://expo.dev) + React Native + TypeScript.

## Gameplay loop

1. **Plant & harvest** crops on your field plots — morning glory, rice, corn,
   lemongrass, mango, palm sugar trees, and jackfruit.
2. **Raise animals** — chickens, ducks, pigs, and water buffalo — for eggs,
   milk, and piglets (requires building the Well first).
3. **Process goods** at village stations — mill rice into rice noodles
   (នំបញ្ចុក), press palm juice into palm sugar (ស្ករត្នោត).
4. **Sell** your goods at the roadside market stall, or fulfill villager
   delivery orders for better rewards.
5. **Expand** your village by unlocking buildings (Well, Rice Barn, Wat) and
   spend Riel (៛) — or Koh Tnaot gems 💎 to speed up timers.
6. **Level up** via XP to unlock new crops, animals, recipes, and buildings.

Progress (crop growth, animal feeding, processing jobs) is timestamp-based,
so timers keep running correctly even after closing and reopening the app.

## Tech stack

- Expo SDK 56 (React Native 0.85, React 19, TypeScript)
- [Zustand](https://github.com/pmndrs/zustand) for state management, with
  `persist` + AsyncStorage for save/load
- `react-native-safe-area-context` for safe-area layout
- `@expo-google-fonts/battambang` and `@expo-google-fonts/noto-sans-khmer`
  for Khmer-supporting fonts
- Custom tab-based navigation (no React Navigation / expo-router)

Visuals currently use emoji and colored placeholder shapes in place of final
art — see `/data` for where each crop/animal/good/building is defined.

## Project structure

```
data/        Game data: crops, animals, goods, stations, buildings, orders, levels
store/       Zustand game store (state + actions)
screens/     Field, Animals, Market, Village screens
components/  Reusable UI pieces (cards, modals, bars)
theme/       Color palette and font definitions
hooks/       useGameFonts, useTicker
utils/       Time formatting helpers
```

## Running locally

```bash
npm install
npx expo start
```

## Building an Android APK

This project is configured for [EAS Build](https://docs.expo.dev/build/introduction/)
with an `eas.json` build profile that outputs an installable `.apk` (rather
than an `.aab`) for the `preview` and `production` profiles:

```bash
npx eas-cli login
npx eas-cli build --platform android --profile preview
```

## Saving

Game state (Riel, gems, XP, plots, pens, inventory, buildings, orders, and
tutorial progress) is persisted to `AsyncStorage` automatically, so progress
survives app restarts.
