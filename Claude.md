# FilmAddict — Cấu trúc file chuyên nghiệp

> Tham khảo: Bulletproof React, Feature-Sliced Design, Clean Architecture .NET, TanStack Router docs, Expo best practices

---

## TỔNG QUAN MONOREPO

```
filmaddict/                          ← Root monorepo
│
├── apps/
│   ├── web/                         ← React + TanStack (Web app)
│   ├── mobile/                      ← React Native + Expo
│   └── admin/                       ← (Tùy chọn) Admin dashboard riêng
│
├── packages/
│   ├── shared-api/                  ← Axios services + TypeScript types
│   ├── shared-stores/               ← Zustand stores dùng chung
│   └── shared-utils/                ← Helper functions, formatters
│
├── backend/                         ← C# ASP.NET Core solution
│
├── docker/                          ← Tất cả Dockerfile
│   ├── web.Dockerfile
│   ├── api.Dockerfile
│   └── nginx/
│       └── default.conf
│
├── docker-compose.yml               ← Development
├── docker-compose.prod.yml          ← Production
├── docker-compose.test.yml          ← Testing / CI
│
├── .env.example                     ← Template biến môi trường
├── .env                             ← Local env (gitignore)
├── .gitignore
├── .editorconfig                    ← Chuẩn hóa editor cho cả team
├── turbo.json                       ← Turborepo config (build cache)
├── package.json                     ← Root workspace
└── Claude.md                        ← Project context cho AI
```

---

## 1. WEB APP — `apps/web/`

```
apps/web/
│
├── public/
│   ├── fonts/                       ← Self-hosted fonts (nếu không dùng Google)
│   ├── images/
│   │   └── og-default.jpg          ← Open Graph fallback image
│   ├── favicon.ico
│   └── robots.txt
│
├── src/
│   │
│   ├── main.tsx                     ← Entry point, RouterProvider
│   ├── app.tsx                      ← App root, global providers
│   │
│   │── routes/                      ← TanStack Router (file-based)
│   │   ├── __root.tsx               ← Root layout: Navbar, Footer, Toaster
│   │   ├── index.tsx                ← / Homepage
│   │   │
│   │   ├── (public)/
│   │   │   └── _public-layout/
│   │   │       ├── route.tsx        ← Public layout component
│   │   │       ├── -components/
│   │   │       │   └── ScrollToTop.tsx
│   │   │       │
│   │   │       ├── movies/
│   │   │       │   ├── index.tsx               ← /movies
│   │   │       │   ├── -components/
│   │   │       │   │   ├── FilmGrid.tsx
│   │   │       │   │   ├── FilmFilter.tsx
│   │   │       │   │   ├── FilmFilterSkeleton.tsx
│   │   │       │   │   ├── GenreChips.tsx
│   │   │       │   │   └── SortDropdown.tsx
│   │   │       │   └── $id/
│   │   │       │       ├── index.tsx           ← /movies/:id
│   │   │       │       └── -components/
│   │   │       │           ├── FilmHero.tsx
│   │   │       │           ├── FilmHeroSkeleton.tsx
│   │   │       │           ├── FilmPlayer.tsx
│   │   │       │           ├── FilmMeta.tsx
│   │   │       │           ├── FilmCast.tsx
│   │   │       │           └── RelatedFilms.tsx
│   │   │       │
│   │   │       ├── genres/
│   │   │       │   ├── index.tsx               ← /genres
│   │   │       │   ├── -components/
│   │   │       │   │   └── GenreCard.tsx
│   │   │       │   └── $slug/
│   │   │       │       ├── index.tsx           ← /genres/:slug
│   │   │       │       └── -components/
│   │   │       │           └── GenreFilmGrid.tsx
│   │   │       │
│   │   │       ├── search/
│   │   │       │   ├── index.tsx               ← /search?q=
│   │   │       │   └── -components/
│   │   │       │       ├── SearchBar.tsx
│   │   │       │       ├── SearchResults.tsx
│   │   │       │       └── SearchEmpty.tsx
│   │   │       │
│   │   │       └── about/
│   │   │           └── index.tsx               ← /about
│   │   │
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   │   ├── index.tsx                   ← /login
│   │   │   │   └── -components/
│   │   │   │       ├── LoginForm.tsx
│   │   │   │       └── SocialLogin.tsx
│   │   │   └── register/
│   │   │       ├── index.tsx                   ← /register
│   │   │       └── -components/
│   │   │           └── RegisterForm.tsx
│   │   │
│   │   ├── (protected)/
│   │   │   └── _protected-layout/
│   │   │       ├── route.tsx                   ← Auth guard logic
│   │   │       └── watchlist/
│   │   │           ├── index.tsx               ← /watchlist
│   │   │           └── -components/
│   │   │               ├── WatchlistGrid.tsx
│   │   │               └── WatchlistEmpty.tsx
│   │   │
│   │   └── (admin)/
│   │       └── _admin-layout/
│   │           ├── route.tsx                   ← Admin auth guard + sidebar layout
│   │           ├── -components/
│   │           │   ├── AdminSidebar.tsx
│   │           │   ├── AdminHeader.tsx
│   │           │   └── AdminBreadcrumb.tsx
│   │           ├── index.tsx                   ← /admin (dashboard)
│   │           ├── films/
│   │           │   ├── index.tsx               ← /admin/films
│   │           │   ├── -components/
│   │           │   │   ├── FilmTable.tsx
│   │           │   │   ├── FilmTableColumns.tsx
│   │           │   │   └── FilmForm.tsx
│   │           │   └── $id/
│   │           │       ├── index.tsx           ← /admin/films/:id
│   │           │       └── -components/
│   │           │           └── FilmEditForm.tsx
│   │           ├── genres/
│   │           │   ├── index.tsx
│   │           │   └── -components/
│   │           │       └── GenreForm.tsx
│   │           └── users/
│   │               ├── index.tsx
│   │               ├── -components/
│   │               │   └── UserTable.tsx
│   │               └── $id/
│   │                   └── index.tsx
│   │
│   ├── components/                  ← Shared components — dùng ở nhiều nơi
│   │   │
│   │   ├── ui/                      ← Base UI primitives (không có business logic)
│   │   │   ├── Button.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Skeleton.tsx
│   │   │   ├── Spinner.tsx
│   │   │   ├── Tooltip.tsx
│   │   │   └── index.ts             ← Re-export tất cả
│   │   │
│   │   ├── layout/                  ← Layout components
│   │   │   ├── Navbar.tsx
│   │   │   ├── NavbarMobile.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── PageWrapper.tsx      ← Padding + max-width chuẩn
│   │   │   └── SectionWrapper.tsx   ← Section container + scroll reveal
│   │   │
│   │   ├── film/                    ← Film-specific shared components
│   │   │   ├── FilmCard.tsx
│   │   │   ├── FilmCardSkeleton.tsx
│   │   │   ├── FilmBadge.tsx        ← Rating, genre tag
│   │   │   ├── FilmMetadata.tsx     ← Year · Runtime · Director
│   │   │   └── WatchlistButton.tsx
│   │   │
│   │   ├── feedback/                ← Error, empty, loading states
│   │   │   ├── ErrorBoundary.tsx
│   │   │   ├── ErrorFallback.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   └── PageLoader.tsx
│   │   │
│   │   └── animation/               ← Animation wrapper components
│   │       ├── ScrollReveal.tsx     ← Intersection Observer wrapper
│   │       ├── StaggerReveal.tsx    ← Stagger children reveal
│   │       └── PageTransition.tsx   ← Route transition wrapper
│   │
│   ├── hooks/                       ← Custom hooks
│   │   ├── useScrollReveal.ts       ← Intersection Observer hook
│   │   ├── useDebounce.ts           ← Debounce input (search)
│   │   ├── useLocalStorage.ts
│   │   ├── useBreakpoint.ts         ← Responsive breakpoint detection
│   │   ├── useLiveClock.ts          ← Live clock cho Navbar
│   │   └── useDocumentTitle.ts      ← Set page title
│   │
│   ├── services/                    ← Axios API calls (thin layer)
│   │   ├── api.ts                   ← Axios instance, interceptors, base URL
│   │   ├── film.service.ts
│   │   ├── genre.service.ts
│   │   ├── auth.service.ts
│   │   ├── watchlist.service.ts
│   │   └── search.service.ts
│   │
│   ├── queries/                     ← TanStack Query definitions
│   │   ├── film.queries.ts          ← queryKey factory + queryFn
│   │   ├── genre.queries.ts
│   │   ├── auth.queries.ts
│   │   ├── watchlist.queries.ts
│   │   └── search.queries.ts
│   │
│   ├── stores/                      ← Zustand stores (client state)
│   │   ├── auth.store.ts            ← User, token, isAuthenticated
│   │   ├── ui.store.ts              ← Mobile menu, search overlay, toast
│   │   └── player.store.ts          ← Video player state
│   │
│   ├── types/                       ← TypeScript interfaces & types
│   │   ├── film.types.ts
│   │   ├── genre.types.ts
│   │   ├── user.types.ts
│   │   ├── auth.types.ts
│   │   ├── api.types.ts             ← PaginatedResponse<T>, ApiError
│   │   └── index.ts                 ← Re-export tất cả
│   │
│   ├── utils/                       ← Pure helper functions
│   │   ├── format.ts                ← formatRuntime, formatDate, formatRating
│   │   ├── tmdb.ts                  ← buildImageUrl, buildBackdropUrl
│   │   ├── cn.ts                    ← clsx + tailwind-merge
│   │   └── constants.ts             ← API base URL, image sizes, breakpoints
│   │
│   └── styles/
│       ├── global.css               ← Reset, scrollbar, body styles
│       ├── tokens.css               ← CSS Custom Properties (colors, fonts, spacing)
│       ├── typography.css           ← Font-face nếu self-host, heading styles
│       └── animations.css           ← .reveal, .stagger-*, @keyframes
│
├── .env.example
├── .env.local
├── index.html
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── eslint.config.ts
├── prettier.config.ts
├── Dockerfile                       ← Nằm ở docker/ trong monorepo
└── package.json
```

---

## 2. SHARED PACKAGES — `packages/`

```
packages/
│
├── shared-api/                      ← Dùng cho cả web và mobile
│   ├── src/
│   │   ├── types/
│   │   │   ├── film.types.ts
│   │   │   ├── genre.types.ts
│   │   │   ├── user.types.ts
│   │   │   ├── auth.types.ts
│   │   │   └── index.ts
│   │   ├── services/
│   │   │   ├── film.service.ts
│   │   │   ├── genre.service.ts
│   │   │   ├── auth.service.ts
│   │   │   └── watchlist.service.ts
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
│
├── shared-stores/                   ← Zustand stores reuse
│   ├── src/
│   │   ├── auth.store.ts
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
│
└── shared-utils/                    ← Helpers không phụ thuộc platform
    ├── src/
    │   ├── format.ts
    │   ├── tmdb.ts
    │   └── index.ts
    ├── package.json
    └── tsconfig.json
```

---

## 3. MOBILE APP — `apps/mobile/`

```
apps/mobile/
│
├── app/                             ← Expo Router (file-based)
│   ├── _layout.tsx                  ← Root layout: fonts, theme, providers
│   ├── index.tsx                    ← / redirect → (tabs)/home
│   │
│   ├── (tabs)/                      ← Bottom tab navigation
│   │   ├── _layout.tsx              ← Tab bar config
│   │   ├── index.tsx                ← Tab: Home
│   │   ├── explore.tsx              ← Tab: Khám phá
│   │   ├── search.tsx               ← Tab: Tìm kiếm
│   │   └── watchlist.tsx            ← Tab: Watchlist
│   │
│   ├── movie/
│   │   └── [id].tsx                 ← /movie/:id Chi tiết phim
│   │
│   ├── genre/
│   │   └── [slug].tsx               ← /genre/:slug
│   │
│   ├── auth/
│   │   ├── login.tsx
│   │   └── register.tsx
│   │
│   └── +not-found.tsx               ← 404 screen
│
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   └── Skeleton.tsx
│   ├── film/
│   │   ├── FilmCard.tsx
│   │   ├── FilmCardHorizontal.tsx
│   │   └── FilmMetadata.tsx
│   └── layout/
│       ├── ScreenWrapper.tsx
│       └── TabBar.tsx
│
├── hooks/
│   ├── useFilms.ts                  ← TanStack Query (reuse từ shared)
│   └── useAuth.ts
│
├── stores/                          ← Từ shared-stores
│
├── constants/
│   ├── colors.ts                    ← Dark theme colors
│   └── layout.ts                    ← spacing, borderRadius
│
├── app.json
├── babel.config.js
├── metro.config.js
├── tsconfig.json
└── package.json
```

---

## 4. BACKEND — `backend/`

```
backend/
│
├── FilmAddict.sln
│
├── src/
│   │
│   ├── FilmAddict.API/              ← Presentation layer
│   │   ├── Controllers/
│   │   │   ├── FilmsController.cs
│   │   │   ├── GenresController.cs
│   │   │   ├── AuthController.cs
│   │   │   ├── WatchlistController.cs
│   │   │   └── SearchController.cs
│   │   ├── Middleware/
│   │   │   ├── ExceptionMiddleware.cs   ← Global error handler
│   │   │   └── JwtMiddleware.cs
│   │   ├── Extensions/
│   │   │   ├── ServiceExtensions.cs     ← DI registration
│   │   │   ├── SwaggerExtensions.cs
│   │   │   └── CorsExtensions.cs
│   │   ├── Program.cs
│   │   ├── appsettings.json
│   │   ├── appsettings.Development.json
│   │   └── FilmAddict.API.csproj
│   │
│   ├── FilmAddict.Application/      ← Business logic layer
│   │   ├── Features/                ← Organized by feature (CQRS-style)
│   │   │   ├── Films/
│   │   │   │   ├── Queries/
│   │   │   │   │   ├── GetAllFilmsQuery.cs
│   │   │   │   │   ├── GetAllFilmsHandler.cs
│   │   │   │   │   ├── GetFilmByIdQuery.cs
│   │   │   │   │   └── GetFilmByIdHandler.cs
│   │   │   │   ├── Commands/
│   │   │   │   │   ├── CreateFilmCommand.cs
│   │   │   │   │   ├── CreateFilmHandler.cs
│   │   │   │   │   ├── UpdateFilmCommand.cs
│   │   │   │   │   └── DeleteFilmCommand.cs
│   │   │   │   └── DTOs/
│   │   │   │       ├── FilmDto.cs
│   │   │   │       ├── FilmDetailDto.cs
│   │   │   │       └── CreateFilmRequest.cs
│   │   │   ├── Auth/
│   │   │   │   ├── Commands/
│   │   │   │   │   ├── LoginCommand.cs
│   │   │   │   │   ├── LoginHandler.cs
│   │   │   │   │   ├── RegisterCommand.cs
│   │   │   │   │   └── RegisterHandler.cs
│   │   │   │   └── DTOs/
│   │   │   │       ├── LoginRequest.cs
│   │   │   │       ├── RegisterRequest.cs
│   │   │   │       └── AuthResponse.cs
│   │   │   ├── Genres/
│   │   │   │   └── ...
│   │   │   └── Watchlist/
│   │   │       └── ...
│   │   ├── Common/
│   │   │   ├── Interfaces/
│   │   │   │   ├── IFilmRepository.cs
│   │   │   │   ├── IGenreRepository.cs
│   │   │   │   ├── IUserRepository.cs
│   │   │   │   ├── IWatchlistRepository.cs
│   │   │   │   ├── IUnitOfWork.cs
│   │   │   │   └── ICacheService.cs
│   │   │   ├── Models/
│   │   │   │   ├── Result.cs            ← Result<T> pattern
│   │   │   │   ├── PagedResult.cs
│   │   │   │   └── ApiError.cs
│   │   │   └── Mappings/
│   │   │       └── FilmMappingProfile.cs
│   │   ├── Validators/
│   │   │   ├── LoginRequestValidator.cs
│   │   │   └── CreateFilmRequestValidator.cs
│   │   └── FilmAddict.Application.csproj
│   │
│   ├── FilmAddict.Domain/           ← Domain entities (pure C#, no dependencies)
│   │   ├── Entities/
│   │   │   ├── Film.cs
│   │   │   ├── Genre.cs
│   │   │   ├── User.cs
│   │   │   ├── WatchlistItem.cs
│   │   │   └── FilmGenre.cs         ← Junction table entity
│   │   ├── Enums/
│   │   │   └── UserRole.cs
│   │   └── FilmAddict.Domain.csproj
│   │
│   └── FilmAddict.Infrastructure/   ← Data access, external services
│       ├── Data/
│       │   ├── FilmAddictDbContext.cs
│       │   ├── Configurations/      ← EF Core Fluent API
│       │   │   ├── FilmConfiguration.cs
│       │   │   ├── GenreConfiguration.cs
│       │   │   ├── UserConfiguration.cs
│       │   │   └── WatchlistConfiguration.cs
│       │   └── Migrations/          ← EF Core migrations (auto-generated)
│       ├── Repositories/
│       │   ├── FilmRepository.cs
│       │   ├── GenreRepository.cs
│       │   ├── UserRepository.cs
│       │   └── WatchlistRepository.cs
│       ├── Services/
│       │   ├── TokenService.cs      ← JWT generate/validate
│       │   ├── CacheService.cs      ← Redis wrapper
│       │   └── TmdbService.cs       ← TMDB API client
│       └── FilmAddict.Infrastructure.csproj
│
└── tests/
    ├── FilmAddict.UnitTests/
    │   ├── Features/
    │   │   ├── Films/
    │   │   │   └── GetFilmByIdHandlerTests.cs
    │   │   └── Auth/
    │   │       └── LoginHandlerTests.cs
    │   └── FilmAddict.UnitTests.csproj
    └── FilmAddict.IntegrationTests/
        ├── Controllers/
        │   └── FilmsControllerTests.cs
        └── FilmAddict.IntegrationTests.csproj
```

---

## 5. DOCKER & DEVOPS — Root level

```
docker/
├── web.Dockerfile
│   # Stage 1: build (node:20-alpine → npm run build)
│   # Stage 2: serve (nginx:alpine → copy dist/)
│
├── api.Dockerfile
│   # Stage 1: build (mcr.microsoft.com/dotnet/sdk:8.0)
│   # Stage 2: runtime (mcr.microsoft.com/dotnet/aspnet:8.0)
│
└── nginx/
    ├── default.conf                 ← SPA config (try_files $uri /index.html)
    └── nginx.prod.conf              ← Production với SSL, gzip, caching

docker-compose.yml                   ← Development (hot reload, volume mounts)
docker-compose.prod.yml              ← Production (restart: always, no volumes)
docker-compose.test.yml              ← CI/CD testing

.env.example:
  # API
  JWT_SECRET=
  JWT_EXPIRES_IN=7d
  # Database
  POSTGRES_DB=filmaddict
  POSTGRES_USER=postgres
  POSTGRES_PASSWORD=
  # Redis
  REDIS_PASSWORD=
  # TMDB
  TMDB_API_KEY=
  TMDB_BASE_URL=https://api.themoviedb.org/3
  # Frontend
  VITE_API_URL=http://localhost:5000
  VITE_TMDB_IMAGE_BASE=https://image.tmdb.org/t/p
```

---

## 6. CONFIG FILES — `apps/web/`

```
vite.config.ts
├── plugins: [react()]
├── resolve.alias: { '@': './src' }  ← Dùng @/components thay ./../../
└── server.proxy: '/api' → backend

tailwind.config.ts
├── content: ['./src/**/*.tsx']
├── theme.extend.colors ← map từ CSS variables
└── theme.extend.fontFamily ← Cormorant, Bebas, DM Sans, JetBrains Mono

tsconfig.json
├── strict: true
├── paths: { '@/*': ['./src/*'] }
└── target: ES2022

eslint.config.ts
├── @typescript-eslint/recommended
├── eslint-plugin-react-hooks
└── eslint-plugin-import (no circular deps)

prettier.config.ts
├── semi: false
├── singleQuote: true
├── printWidth: 100
└── tailwindcssConfig: './tailwind.config.ts'  ← eslint-plugin-tailwindcss
```

---

## 7. NAMING CONVENTIONS — Tóm tắt

| Loại file | Convention | Ví dụ |
|-----------|-----------|-------|
| React component | PascalCase | `FilmCard.tsx` |
| Route page | lowercase / index | `index.tsx`, `$id/index.tsx` |
| Custom hook | camelCase + `use` | `useScrollReveal.ts` |
| Zustand store | camelCase + `.store` | `auth.store.ts` |
| TanStack Query | camelCase + `.queries` | `film.queries.ts` |
| Axios service | camelCase + `.service` | `film.service.ts` |
| TypeScript type | camelCase + `.types` | `film.types.ts` |
| Utility function | camelCase + `.ts` | `format.ts`, `cn.ts` |
| CSS file | kebab-case | `global.css`, `tokens.css` |
| C# class | PascalCase | `FilmService.cs` |
| C# method | PascalCase | `GetFilmByIdAsync()` |
| C# DTO | PascalCase + `Dto/Request/Response` | `FilmDto.cs`, `LoginRequest.cs` |
| DB migration | PascalCase + verb | `AddFilmGenreTable` |
| Docker service | kebab-case | `film-api`, `film-web` |
| Env variable | SCREAMING_SNAKE_CASE | `TMDB_API_KEY` |

---

## 8. QUY TẮC ĐẶT FILE — Quyết định nhanh

```
Câu hỏi: Component này dùng ở bao nhiêu nơi?

Chỉ 1 route        → routes/.../route-name/-components/
Nhiều route         → src/components/[category]/
Là base UI          → src/components/ui/
Liên quan phim      → src/components/film/
Là layout           → src/components/layout/
Là feedback state   → src/components/feedback/
Là animation wrap   → src/components/animation/

Câu hỏi: Logic này đặt ở đâu?

Fetch API           → src/queries/ (TanStack Query)
Gọi HTTP            → src/services/
Client state        → src/stores/ (Zustand)
Tái sử dụng logic   → src/hooks/
Transform data      → src/utils/
TypeScript types    → src/types/
```

---

## 9. IMPORT ORDER — Chuẩn hóa

```typescript
// 1. React core
import { useState, useEffect } from 'react'

// 2. Third-party libraries
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'

// 3. Internal — types
import type { Film } from '@/types'

// 4. Internal — stores, queries, services
import { useAuthStore } from '@/stores/auth.store'
import { filmQueries } from '@/queries/film.queries'

// 5. Internal — components
import { FilmCard } from '@/components/film/FilmCard'
import { ScrollReveal } from '@/components/animation/ScrollReveal'

// 6. Internal — hooks, utils
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { formatRuntime } from '@/utils/format'

// 7. Styles (nếu có CSS modules)
import styles from './FilmGrid.module.css'
```
