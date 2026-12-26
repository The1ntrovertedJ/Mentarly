# Mentarly

<p align="center">
  <img src="./assets/icons/mentarly-icon.png" width="88" height="88" alt="Mentarly icon, a coral M on a dark rounded square" />
</p>

Mentarly is a mobile subscription management app built with React Native and Expo. It is designed to give users one place to review recurring subscriptions, understand spending, and manage their account preferences.

## How it works

The app organizes the main experience into Home, Subscriptions, Insights, and Settings tabs. Account and onboarding screens sit outside the tab navigator. A detail route accepts a subscription ID.

```mermaid
flowchart LR
  Home[Home] --> Subs[Subscriptions]
  Home --> Insights[Insights]
  Home --> Settings[Settings]
  Home --> Details["Subscription details"]
  Home --> Signup[Sign up]
  Signup <--> Signin[Sign in]
  Signup --> Home
  Home --> Onboarding[Onboarding]
```

The current screens establish the navigation and UI structure. Subscription storage, spending calculations, and authentication are still to be connected.

## Architecture

Expo Router maps files in `src/app` to screens. Shared UI, theme values, and image assets are kept separate so they can be reused across screens.

```mermaid
flowchart TD
  Routes["Expo Router screens<br/>src/app"] --> Runtime["React Native + Expo"]
  Routes -.-> UI["Shared UI<br/>src/components"]
  Routes --> Resources["Theme and assets<br/>constants, src/theme, assets"]
  UI --> Resources
  UI --> Runtime
  Styles["NativeWind · global.css"] -.-> Routes
```

| Location                      | Purpose                                                              |
| ----------------------------- | -------------------------------------------------------------------- |
| `src/app/`                    | Route layouts and screens for tabs, account, onboarding, and details |
| `src/components/`             | Reusable screen and visual components                                |
| `constants/` and `src/theme/` | Tab definitions, icons, and theme values                             |
| `assets/` and `global.css`    | Images and shared styling                                            |

## Getting started

Install dependencies and start the Expo development server with Bun.

```bash
bun install
bunx expo start
```

Open the project on Android or iOS using a compatible Expo Go installation or a development build. The terminal also offers emulator and web options.

## Checks

```bash
bunx expo lint
bunx tsc --noEmit
```
