## Tech Stack Chính Thức

---

### 🌐 Web Frontend — React + TanStack
```
Runtime:      Node.js 20+ LTS
Framework:    React 18+ (Vite hoặc Create React App)
Routing:      TanStack Router v1           ← file-based routing, type-safe
Data:         TanStack Query v5            ← server state, caching, pagination
Table:        TanStack Table v8            ← danh sách phim, watchlist table
Forms:        TanStack Form v0             ← search form, filter, auth form
Styling:      Tailwind CSS v3 + CSS Variables thuần
Animation:    Framer Motion v11            ← scroll reveal, page transition
State:        Zustand v4                   ← client state (auth, player, UI)
HTTP Client:  Axios                        ← gọi API backend ASP.NET
Icons:        Lucide React
```

**Cấu trúc thư mục Web:**
```
web/
├── src/
│   ├── routes/              ← TanStack Router (file-based)
│   │   ├── index.tsx        ← Homepage
│   │   ├── movies/
│   │   │   ├── index.tsx    ← Danh sách phim
│   │   │   └── $id.tsx      ← Chi tiết phim
│   │   ├── genres/
│   │   ├── search/
│   │   └── watchlist/
│   ├── components/
│   │   ├── ui/              ← Base components (Button, Badge, Modal)
│   │   ├── film/            ← FilmCard, FilmHero, FilmPlayer
│   │   ├── layout/          ← Navbar, Footer, PageWrapper
│   │   └── shared/          ← ScrollReveal, LoadingSpinner
│   ├── hooks/               ← useScrollReveal, useFilm, useAuth
│   ├── stores/              ← Zustand stores
│   ├── services/            ← API calls (axios instances)
│   ├── types/               ← TypeScript interfaces
│   └── styles/              ← global.css, tokens.css
├── public/
├── Dockerfile
└── package.json
```

---

### 📱 Mobile — React Native + Expo
```
Framework:    Expo SDK 51+                 ← managed workflow
Navigation:   Expo Router v3              ← file-based, giống Next.js
Data:         TanStack Query v5           ← đồng bộ logic với web
Styling:      NativeWind v4              ← Tailwind syntax cho RN
Animation:    React Native Reanimated v3  ← scroll, gesture, transition
State:        Zustand v4                  ← share store logic với web
HTTP:         Axios (shared service layer)
Media:        Expo AV / expo-video        ← video player
Storage:      Expo SecureStore            ← token, user prefs
```

**Cấu trúc thư mục Mobile:**
```
mobile/
├── app/                     ← Expo Router (file-based)
│   ├── (tabs)/
│   │   ├── index.tsx        ← Home
│   │   ├── explore.tsx      ← Danh sách / khám phá
│   │   └── watchlist.tsx
│   ├── movie/
│   │   └── [id].tsx         ← Chi tiết phim
│   ├── search.tsx
│   └── _layout.tsx
├── components/
├── hooks/
├── stores/                  ← Zustand (reuse logic từ web)
├── services/                ← Axios (reuse từ web nếu có shared package)
├── app.json
└── package.json
```

**Shared code strategy:**
```
packages/
├── shared-api/              ← Axios services + TypeScript types
│   ├── src/services/        ← filmService, authService, genreService
│   └── src/types/           ← Film, User, Genre interfaces
└── shared-stores/           ← Zustand stores reuse giữa web & mobile
```

---

### ⚙️ Backend — C# / ASP.NET Core
```
Framework:    ASP.NET Core 8.0 (Minimal API + Controllers)
Auth:         ASP.NET Identity + JWT Bearer Token
ORM:          Entity Framework Core 8
Validation:   FluentValidation
Mapping:      AutoMapper
Docs:         Swagger / Scalar UI
CORS:         Configured cho React web + Expo mobile
```

**Cấu trúc Solution:**
```
FilmAddict.sln
├── FilmAddict.API/               ← Entry point, Controllers, Minimal APIs
│   ├── Controllers/
│   │   ├── FilmsController.cs
│   │   ├── GenresController.cs
│   │   ├── AuthController.cs
│   │   └── WatchlistController.cs
│   ├── Program.cs
│   └── appsettings.json
├── FilmAddict.Application/       ← Business logic, Services, DTOs
│   ├── Services/
│   ├── DTOs/
│   └── Interfaces/
├── FilmAddict.Domain/            ← Entities, Domain models
│   ├── Entities/
│   │   ├── Film.cs
│   │   ├── Genre.cs
│   │   ├── User.cs
│   │   └── WatchlistItem.cs
│   └── Enums/
├── FilmAddict.Infrastructure/    ← EF Core, Repositories, External APIs
│   ├── Data/
│   │   └── FilmAddictDbContext.cs
│   ├── Repositories/
│   └── ExternalServices/        ← TMDB API client
└── FilmAddict.Tests/
```

**API Endpoints chính:**
```
GET    /api/films              → Danh sách phim (pagination, filter)
GET    /api/films/:id          → Chi tiết phim
GET    /api/films/featured     → Phim nổi bật (hero section)
GET    /api/genres             → Danh sách thể loại
GET    /api/search?q=          → Tìm kiếm phim
POST   /api/auth/register      → Đăng ký
POST   /api/auth/login         → Đăng nhập → trả JWT
GET    /api/watchlist          → Lấy watchlist (auth required)
POST   /api/watchlist/:filmId  → Thêm vào watchlist
DELETE /api/watchlist/:filmId  → Xóa khỏi watchlist
```

---

### 🗄️ Database — PostgreSQL + Redis *(Claude chọn)*

**Lý do chọn PostgreSQL làm primary DB:**
- Native support với EF Core + Npgsql driver
- Hỗ trợ JSONB column → lưu metadata phim linh hoạt (cast, crew, images)
- Full-text search built-in → tìm kiếm phim không cần Elasticsearch
- Excellent Docker image, production-proven
- Tích hợp tốt nhất trong hệ sinh thái .NET

**Lý do chọn Redis làm cache layer:**
- Cache response API TMDB (tránh rate limit)
- Cache danh sách phim hot / featured (giảm DB query)
- Session / refresh token storage
- Docker image nhẹ, zero config

```
Database: PostgreSQL 16
Cache:    Redis 7 (Alpine)
ORM:      Entity Framework Core 8 + Npgsql
```

**Schema chính (EF Core entities):**
```csharp
Film         { Id, Title, Overview, PosterPath, BackdropPath,
               ReleaseDate, Runtime, VoteAverage, TmdbId, Genres[] }
Genre        { Id, Name, TmdbId }
User         { Id, Email, Username, PasswordHash, CreatedAt }
WatchlistItem{ Id, UserId, FilmId, AddedAt }
FilmGenre    { FilmId, GenreId }   ← junction table
```

---

### 🐳 Docker — Toàn bộ hệ thống

**`docker-compose.yml` (development):**
```yaml
version: '3.9'

services:

  # ── Web Frontend ──────────────────────────────
  web:
    build:
      context: ./web
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - VITE_API_URL=http://localhost:5000
    volumes:
      - ./web:/app
      - /app/node_modules
    depends_on:
      - api

  # ── ASP.NET API ────────────────────────────────
  api:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "5000:5000"
    environment:
      - ConnectionStrings__Default=Host=postgres;Database=filmaddict;Username=postgres;Password=secret
      - ConnectionStrings__Redis=redis:6379
      - Jwt__Secret=${JWT_SECRET}
      - Tmdb__ApiKey=${TMDB_API_KEY}
    depends_on:
      - postgres
      - redis

  # ── PostgreSQL ─────────────────────────────────
  postgres:
    image: postgres:16-alpine
    ports:
      - "5432:5432"
    environment:
      POSTGRES_DB: filmaddict
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: secret
    volumes:
      - postgres_data:/var/lib/postgresql/data

  # ── Redis ──────────────────────────────────────
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

volumes:
  postgres_data:
  redis_data:
```

**Dockerfile — Web (React/Vite):**
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

**Dockerfile — API (ASP.NET Core):**
```dockerfile
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY *.sln ./
COPY FilmAddict.API/*.csproj ./FilmAddict.API/
COPY FilmAddict.Application/*.csproj ./FilmAddict.Application/
COPY FilmAddict.Domain/*.csproj ./FilmAddict.Domain/
COPY FilmAddict.Infrastructure/*.csproj ./FilmAddict.Infrastructure/
RUN dotnet restore
COPY . .
RUN dotnet publish FilmAddict.API -c Release -o /publish

FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build /publish .
EXPOSE 5000
ENTRYPOINT ["dotnet", "FilmAddict.API.dll"]
```

---

### 🗂️ Monorepo Structure (Full Project)
```
filmaddict/
├── web/                     ← React + TanStack (web app)
├── mobile/                  ← React Native + Expo
├── backend/                 ← C# ASP.NET Core solution
├── packages/
│   ├── shared-api/          ← Axios services + types (dùng cho cả web & mobile)
│   └── shared-stores/       ← Zustand stores
├── docker-compose.yml       ← Dev environment
├── docker-compose.prod.yml  ← Production
├── .env.example
└── Claude.md                ← File này
```

---

### 🔑 External Services
```
TMDB API:  https://www.themoviedb.org/documentation/api
           → Dữ liệu phim, poster, backdrop, cast, trailer
           → Rate limit: 50 req/s (free tier)
           → Cache bằng Redis 30 phút

Video:     YouTube IFrame API  ← embed trailer miễn phí
           Hoặc Cloudflare Stream nếu cần tự host
```

### Fonts (Google Fonts import)
```html
<link href="https://fonts.googleapis.com/css2?
  family=Cormorant+Garamond:ital,wght@0,300;0,400;0,700;1,300;1,400;1,700
  &family=Bebas+Neue
  &family=DM+Sans:wght@300;400;500
  &family=JetBrains+Mono:wght@400;500
  &display=swap" rel="stylesheet">
```

---
