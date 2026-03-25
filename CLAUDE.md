# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development server (SSL on port 4201)
npm start

# Build
npm run build         # production
npm run build-dev     # dev (with versioning + dist-fix)
npm run build-prod    # prod (with versioning + dist-fix)

# Deploy (requires AWS credentials)
npm run deploy-dev    # build-dev + S3 sync + CloudFront invalidation
npm run deploy-prod   # build-prod + S3 sync + CloudFront invalidation

# Lint
ng lint

# Tests
ng test               # run unit tests via Karma
ng e2e                # end-to-end tests
```

There is no single-test runner command configured; use `ng test --include` with a glob pattern to target specific test files.

## Architecture

### Tech Stack
- **Angular 13.2.1** (standalone components not used — everything is declared in one large `app.module.ts`)
- Angular Material (deeppurple-amber theme) + Bootstrap for layout
- RxJS for async state; no NgRx — state lives in services
- Deployed to AWS S3 + CloudFront

### HTTP Layer (`src/app/http/`)
Three interceptors registered in order:
1. **`url-interceptor.ts`** — Rewrites placeholder URL prefixes (`[HTTP-API-*]`, `[HTTP-PLATO-*]`, `[HTTP-PLATO-SEARCH-*]`) to real base addresses from `environment.ts`. Services use these placeholder prefixes in their `HttpClient` calls.
2. **`token-interceptor.ts`** — Attaches `Authorization: Bearer <token>` (or a `Session-ID` UUID when logged out). Handles 401s by queuing inflight requests and auto-refreshing the JWT via `SessionService.RefreshToken()`.
3. **`no-cache-header.ts`** — Adds `Cache-Control: no-cache` to every request.

### Authentication (`src/app/services/session-service.ts`)
- Session stored in `localStorage` under key `pla-session`
- Three states: `LOGGEDIN`, `EXPIRED`, `EMPTY`
- Methods: `login()`, `handleGoogleLogin()`, `handleFacebookLogin()`, `register()`, `signOut()`, `RefreshToken()`
- State changes broadcast via `SessionStateChange` EventEmitter
- Role checks: `isLoggedIn()`, `isAdmin()`, `isDealer()`

### Routing (`src/app/app.module.ts`)
All routes are defined inline in `app.module.ts` (~lines 234–639). Major sections:
- `/` `/buy` `/sell` → `LandingComponent`
- `/search-results/:searchCriteria` → `SearchResultsPageComponent`
- `/login` `/register` → auth pages
- `/account/:pageSection` → `AccountComponent`
- `/sellers-hub` → `SellersHubPageComponent`
- `/admin-*` `/dealer/home` → admin/dealer portals
- Wildcard `**` → `LandingComponent`

Router configured with `scrollPositionRestoration: 'top'`, `onSameUrlNavigation: 'reload'`, `anchorScrolling: 'enabled'`.

### Environments (`src/environments/`)
- **Dev**: `platoBaseAddress` points to `localhost:8000`; Stripe/PayPal test keys
- **Prod** (`environment.prod.ts`): all addresses point to `platex.co.uk` subdomains; uses AWS API Gateway for Plato search

### Key Services
| Service | Purpose |
|---|---|
| `session-service.ts` | Auth state, JWT management |
| `user-service.ts` | User profile, favourites, history |
| `search-service.ts` | Plate search logic + Plato API |
| `registration-service.ts` | Registration data, market info |
| `admin-service.ts` | Admin-only operations |

### Models (`src/app/models/`)
Strongly-typed DTOs for API requests/responses. Auth models: `loginModel.ts`, `registerModel.ts`, `googleLoginModel.ts`, `facebookLoginModel.ts`.

### Component Layout
- **`src/app/pages/`** — Route-level "smart" components (~30 pages)
- **`src/app/components/`** — Reusable presentational components (~70+)
- **`src/app/pipes/`** — Custom pipes (Glossary, SafeHtml, OrdinalDate, ImageCache, RelativeTime)

### Build Pipeline
Post-build scripts `versionify.sh` and `dist-fix.sh` are run by `build-dev`/`build-prod`. They inject a build number into the dist output and fix asset paths for S3 deployment.
