# Octave Expo App — Architecture Audit & Refactoring Plan

## 1. Project Overview

**App:** Octave Mettle — Expo WebView wrapper around https://octave.co.in/ (Shopify storefront)

**Stack:**
- Expo SDK ~58, React Native 0.88.1, React 19.3.0
- Language: **JavaScript** (no TypeScript)
- Navigation: None (single-screen WebView shell with modal overlays)
- State: Local React `useState` only (no global state library)
- Storage: `expo-secure-store` + filesystem (device ID, coupon claimed flag)
- Network: `fetch` API calls inline in components
- Connectivity: `@react-native-community/netinfo`
- WebView: `react-native-webview` with custom progress bar, JS injection, deep-link handling

**Core features:**
1. Native shell loads the Shopify storefront in a WebView
2. Offline detection with retry screen
3. Coupon flow (3-step: select online/offline → claim → show code)
4. Store locator (212 stores, search + pagination)
5. Android hardware back button, pull-to-refresh, splash screen
6. Web preview mode (mock phone frame, not the real WebView)

---

## 2. Architecture Assessment

### Critical Issues

| # | Issue | Location | Impact |
|---|-------|----------|--------|
| C1 | **No TypeScript** | Entire project | No type safety, runtime errors hard to catch, poor DX for onboarding |
| C2 | **God component (App.js)** | `App.js` (509 lines) | Handles WebView lifecycle, progress animation, offline/error states, connectivity, back button, splash screen, coupon orchestration, store locator orchestration. Violates SRP, impossible to test in isolation. |
| C3 | **Large CouponScreen component** | `CouponScreen.js` (778 lines) | Inline icon sub-components (CartIcon, StoreIcon, CopyIcon, OctaveLogo, HeroGradientOverlay, SparkTicks, BarcodeGraphic), 3-step conditional rendering, API calls mixed with UI. Hard to maintain. |
| C4 | **Monolithic stylesheet** | `styles.js` (909 lines) | All styles for every screen in one `StyleSheet.create`. No design tokens (colors, spacing, typography). Hard to navigate, no reusability. |
| C5 | **Inline data (212 stores)** | `constants/stores.js` (~1988 lines) | Huge inline array. Should be an external JSON file or generated asset. |
| C6 | **API logic scattered in components** | `App.js`, `CouponScreen.js` | `fetch` calls directly inside UI components. No service layer, no reusable API client, no centralized error handling. |
| C7 | **Empty hooks directory** | `src/hooks/` | All business logic lives in components. No custom hooks extracted. |
| C8 | **No component decomposition** | `CouponScreen.js` | Sub-components defined inline inside the file instead of separate files in `components/common/` or `components/ui/`. |

### High Priority Issues

| # | Issue | Location | Impact |
|---|-------|----------|--------|
| H1 | **Magic numbers/strings scattered** | `App.js`, `CouponScreen.js`, `StoreLocatorScreen.js` | z-index values (10, 20, 25, 30), colors (`#2e231c`, `#111111`), timeouts (6000ms, 10000ms), page size (15) hardcoded everywhere. |
| H2 | **Commented-out dead code** | `CouponScreen.js` (lines 348-359), `StoreLocatorScreen.js` | Commented BackHandler, commented back buttons. Creates noise. |
| H3 | **No error boundary** | Entire app | A JS error in the WebView or a component crashes the whole app with no fallback. |
| H4 | **No loading state centralization** | `App.js`, `CouponScreen.js` | `loading`, `deviceChecking`, `loadingStoreCode` scattered across components. |
| H5 | **Platform-specific hacks inline** | `CouponScreen.js`, `StoreLocatorScreen.js` | Android top offset logic duplicated in multiple components. |
| H6 | **No barrel exports for constants/utils** | `src/constants/`, `src/utils/` | Imports are deep relative paths (`../constants/config`), fragile to file moves. |

### Medium Priority Issues

| # | Issue | Location | Impact |
|---|-------|----------|--------|
| M1 | **README outdated** | `README.md` | Doesn't mention `src/` directory structure or new components. |
| M2 | **Duplicate old assets** | `assets/old-icons/` | Duplicate icon/splash/favicon files. Unclear if used. |
| M3 | **No design tokens** | `styles.js` | Colors, spacing, border radius repeated as literals. |
| M4 | **Web preview not clearly separated** | `App.js`, `WebPreviewSite.js` | Platform check at top of `App.js` mixes concerns. |
| M5 | **No README for plugins** | `plugins/` | Purpose of `withExpoJsiSlotFix` and `withFmtFix` not documented. |

### Low Priority Issues

| # | Issue | Location | Impact |
|---|-------|----------|--------|
| L1 | **Empty `scripts/` directory** | Root | Placeholder, harmless. |
| L2 | **`.expo/devices.json`** | `.expo/` | Dev-only artifact, harmless. |

---

## 3. Refactoring Plan

**Guiding principle:** Small, incremental, verifiable changes. Preserve all existing behavior. Do not change API contracts or UI designs.

### Phase 1: Foundation (TypeScript + Project Structure)
**Risk: Low** — Adds type safety, no behavior change.

1. Convert project to TypeScript (rename `.js` → `.tsx`/`.ts`, add `tsconfig.json`)
2. Add TypeScript types for all existing data shapes (store, coupon response, device ID)
3. Create barrel exports (`index.ts`) for `constants/`, `utils/`, `components/`, `styles/`
4. Move `stores.js` data to `stores.json` (or keep as typed TS const)

**Files affected:** All source files (rename + add types)

### Phase 2: Extract Service Layer
**Risk: Low** — Pure extraction, no behavior change.

5. Create `src/services/api.ts` — centralized `fetch` wrapper with base URL, headers, timeout, error handling
6. Create `src/services/couponService.ts` — `claimOnline()`, `claimOffline()`, `checkDevice()`
7. Create `src/services/deviceService.ts` — device ID logic (refactor from `deviceId.js`)
8. Update `App.js` and `CouponScreen.js` to use services instead of inline `fetch`

**Files affected:** `src/services/` (new), `App.ts`, `CouponScreen.tsx`, `deviceId.ts`

### Phase 3: Decompose App.js (God Component)
**Risk: Medium** — Largest structural change. Must preserve WebView behavior exactly.

9. Extract `useConnection.ts` hook — NetInfo subscription
10. Extract `useSplash.ts` hook — SplashScreen hide logic
11. Extract `useBackHandler.ts` hook — Android back button
12. Extract `WebViewProgressBar.tsx` component — Animated progress bar
13. Extract `WebViewContainer.tsx` component — WebView with all event handlers
14. Extract `CouponOrchestrator.tsx` / `StoreLocatorOrchestrator.tsx` — modal overlay management
15. `App.ts` becomes a thin coordinator

**Files affected:** `App.ts`, `src/hooks/` (new), `src/components/` (new files)

### Phase 4: Decompose CouponScreen
**Risk: Medium** — Complex conditional UI, must preserve all 3 steps.

16. Extract inline sub-components to `src/components/coupon/`:
    - `CartIcon.tsx`, `StoreIcon.tsx`, `CopyIcon.tsx`, `OctaveLogo.tsx`, `HeroGradientOverlay.tsx`, `SparkTicks.tsx`, `BarcodeGraphic.tsx`
17. Extract step screens: `CouponSelectStep.tsx`, `CouponOnlineStep.tsx`, `CouponOfflineStep.tsx`
18. Extract `useCoupon.ts` hook — coupon state + API orchestration
19. `CouponScreen.tsx` becomes a thin coordinator using the hook + step components

**Files affected:** `CouponScreen.tsx`, `src/components/coupon/` (new), `src/hooks/useCoupon.ts` (new)

### Phase 5: Design System & Styles
**Risk: Low** — Style extraction only.

20. Create `src/theme/colors.ts`, `src/theme/typography.ts`, `src/theme/spacing.ts`
21. Split `styles.js` into per-screen style files or a modular structure
22. Replace inline style objects with shared theme tokens
23. Remove magic numbers (z-index, timeouts, page size) into constants

**Files affected:** `styles.ts`, `src/theme/` (new), all component files

### Phase 6: Store Locator Cleanup
**Risk: Low** — Component is already well-structured.

24. Extract `StoreListItem.tsx`, `StoreSearchBar.tsx`, `StorePagination.tsx`
25. Move `PAGE_SIZE` to constants
26. Remove commented-out code

**Files affected:** `StoreLocatorScreen.tsx`, `src/components/storeLocator/` (new)

### Phase 7: Validation
**Risk: Low** — Verification only.

27. Run `npx tsc --noEmit` — zero type errors
28. Run ESLint (if configured) — zero errors
29. Manual verification: app starts, WebView loads, offline screen shows, coupon flow works, store locator search/pagination works

---

## 4. Estimated File Changes

### Files to Create:
```
src/theme/colors.ts
src/theme/typography.ts
src/theme/spacing.ts
src/theme/index.ts
src/services/api.ts
src/services/couponService.ts
src/services/deviceService.ts
src/services/index.ts
src/hooks/useConnection.ts
src/hooks/useSplash.ts
src/hooks/useBackHandler.ts
src/hooks/useCoupon.ts
src/hooks/index.ts
src/components/coupon/CartIcon.tsx
src/components/coupon/StoreIcon.tsx
src/components/coupon/CopyIcon.tsx
src/components/coupon/OctaveLogo.tsx
src/components/coupon/HeroGradientOverlay.tsx
src/components/coupon/SparkTicks.tsx
src/components/coupon/BarcodeGraphic.tsx
src/components/coupon/CouponSelectStep.tsx
src/components/coupon/CouponOnlineStep.tsx
src/components/coupon/CouponOfflineStep.tsx
src/components/coupon/index.ts
src/components/storeLocator/StoreListItem.tsx
src/components/storeLocator/StoreSearchBar.tsx
src/components/storeLocator/StorePagination.tsx
src/components/storeLocator/index.ts
src/components/WebViewProgressBar.tsx
src/components/WebViewContainer.tsx
src/constants/stores.json (or typed TS)
```

### Files to Modify:
```
App.js → App.tsx (thin coordinator)
CouponScreen.js → CouponScreen.tsx (thin coordinator)
StoreLocatorScreen.js → StoreLocatorScreen.tsx (extract sub-components)
src/styles/styles.js → src/styles/styles.ts (modular, theme-based)
src/constants/config.js → src/constants/config.ts
src/constants/stores.js → src/constants/stores.ts (or JSON)
src/utils/deviceId.js → src/utils/deviceService.ts (or src/utils/deviceId.ts)
src/components/index.js → src/components/index.ts (barrel)
```

### Files to Remove:
- `assets/old-icons/` (duplicate assets — confirm with user before deleting)
- Commented-out code blocks in `CouponScreen.js` and `StoreLocatorScreen.js`

---

## 5. Risks & Mitigations

| Risk | Mitigation |
|------|------------|
| TypeScript conversion introduces type errors | Convert incrementally, run `tsc --noEmit` after each file |
| WebView behavior changes (progress bar, offline, back button) | Extract exactly as-is, preserve all event handlers and timings; verify on device/emulator |
| Coupon flow breaks (online/offline claim) | Preserve all API endpoints, request bodies, and response handling exactly |
| Store locator search/pagination breaks | Preserve `PAGE_SIZE`, filter logic, and page clamping exactly |
| Breaking relative imports | Use barrel exports, update all imports systematically |

---

## 6. Next Step

Please review this audit and plan. Once you approve, I will begin **Phase 1 (TypeScript + Foundation)** and work incrementally, verifying after each phase. I will not make any code changes until you give the go-ahead.

**Do you want me to proceed with Phase 1?** Are there any specific areas you'd like me to prioritize or deprioritize?