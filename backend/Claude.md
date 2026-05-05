# FilmAddict Backend — Claude.md

> Tài liệu này định nghĩa cấu trúc, quy ước và API contract cho phần backend của dự án FilmAddict.
> Backend sử dụng **C# ASP.NET Core 8** theo mô hình **Clean Architecture**.

---

## 1. TỔNG QUAN KIẾN TRÚC (CLEAN ARCHITECTURE)

```
backend/src/
│
├── FilmAddict.Domain/           ← Lõi nghiệp vụ (không phụ thuộc external)
│   ├── Entities/               ← Domain entities (Film, Genre, User, WatchlistItem)
│   ├── Enums/                  ← UserRole, FilmStatus, ...
│   └── FilmAddict.Domain.csproj
│
├── FilmAddict.Application/      ← Logic nghiệp vụ, CQRS (MediatR)
│   ├── Features/               ← Tổ chức theo tính năng
│   │   ├── Auth/
│   │   │   ├── Commands/      ← Login, Register
│   │   │   └── DTOs/          ← LoginRequest, AuthResponse
│   │   ├── Films/
│   │   │   ├── Queries/       ← GetAllFilms, GetFilmById
│   │   │   ├── Commands/      ← CreateFilm, UpdateFilm, DeleteFilm
│   │   │   └── DTOs/
│   │   ├── Genres/
│   │   └── Watchlist/
│   ├── Common/
│   │   ├── Interfaces/         ← IRepository, IUnitOfWork, ICacheService
│   │   ├── Models/             ← Result<T>, PagedResult, ApiError
│   │   └── Mappings/          ← AutoMapper profiles
│   ├── Validators/             ← FluentValidation
│   └── FilmAddict.Application.csproj
│
├── FilmAddict.Infrastructure/  ← Truy cập dữ liệu, dịch vụ ngoài
│   ├── Data/
│   │   ├── FilmAddictDbContext.cs
│   │   └── Configurations/     ← EF Core Fluent API
│   ├── Repositories/           ← Implement IRepository
│   ├── Services/               ← TokenService, CacheService, TmdbService
│   └── FilmAddict.Infrastructure.csproj
│
└── FilmAddict.API/             ← Presentation layer (Controllers, Middleware)
    ├── Controllers/
    │   ├── AuthController.cs
    │   ├── FilmsController.cs
    │   ├── GenresController.cs
    │   └── WatchlistController.cs
    ├── Middleware/
    │   ├── ExceptionMiddleware.cs
    │   └── JwtMiddleware.cs
    ├── Extensions/              ← Service registration, Swagger, CORS
    ├── Program.cs
    ├── appsettings.json
    └── FilmAddict.API.csproj
```

---

## 2. API CONTRACTS (FRONTEND EXPECTATIONS)

### 2.1. Authentication (`/api/auth`)

| Method | Endpoint | Mô tả | Request Body | Response |
|--------|----------|--------|--------------|----------|
| POST | `/api/auth/login` | Đăng nhập | `{ email, password }` | `{ user: User, token, expiresAt }` |
| POST | `/api/auth/register` | Đăng ký | `{ email, username, password, displayName }` | `{ user: User, token, expiresAt }` |
| GET | `/api/auth/profile` | Lấy profile (cần JWT) | - | `User` |

**User Model:**
```typescript
interface User {
    id: string
    email: string
    username: string
    displayName: string
    avatarUrl?: string
    createdAt: string
}
```

**AuthResponse:**
```typescript
interface AuthResponse {
    user: User
    token: string
    expiresAt: string
}
```

### 2.2. Films (`/api/films`) — *Hiện tại frontend gọi TMDB trực tiếp*

> **Lưu ý:** Frontend hiện tại đang gọi TMDB API trực tiếp qua `film.service.ts`.
> Backend cần tích hợp TMDB qua `TmdbService` trong Infrastructure layer.

| Method | Endpoint | Mô tả | Query Params | Response |
|--------|----------|--------|--------------|----------|
| GET | `/api/films` | Danh sách phim phổ biến | `page` (default: 1) | `FilmsResponse` |
| GET | `/api/films/{id}` | Chi tiết phim | - | `Film` |
| GET | `/api/films/featured` | Phim nổi bật (top rated) | - | `Film[]` |
| GET | `/api/films/trending` | Phim xu hướng tuần | - | `Film[]` |
| GET | `/api/films/search` | Tìm kiếm phim | `query` | `Film[]` |

**Film Model (Frontend expectation):**
```typescript
interface Film {
    id: number
    title: string
    overview: string
    posterPath: string
    backdropPath: string
    releaseDate: string
    runtime: number
    voteAverage: number
    director: string
    genres: Genre[]
    trailerKey?: string
}
```

**FilmsResponse:**
```typescript
interface FilmsResponse {
    films: Film[]
    totalPages: number
    totalResults: number
    page: number
}
```

### 2.3. Genres (`/api/genres`)

| Method | Endpoint | Mô tả | Response |
|--------|----------|--------|----------|
| GET | `/api/genres` | Danh sách thể loại | `Genre[]` |

**Genre Model:**
```typescript
interface Genre {
    id: number
    name: string
}
```

### 2.4. Watchlist (`/api/watchlist`) — *Tính năng bảo vệ, cần JWT*

| Method | Endpoint | Mô tả | Request Body | Response |
|--------|----------|--------|--------------|----------|
| GET | `/api/watchlist` | Lấy watchlist user | - | `Film[]` |
| POST | `/api/watchlist` | Thêm phim vào watchlist | `{ filmId: number }` | `WatchlistItem` |
| DELETE | `/api/watchlist/{filmId}` | Xóa khỏi watchlist | - | `204 No Content` |

### 2.5. Search (`/api/search`)

| Method | Endpoint | Mô tả | Query Params | Response |
|--------|----------|--------|--------------|----------|
| GET | `/api/search` | Tìm kiếm nâng cao | `query`, `genre`, `year`, `sortBy` | `Film[]` |

---

## 3. DOMAIN ENTITIES (HIỆN TẠI)

### 3.1. Film Entity
```csharp
public class Film
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Overview { get; set; } = string.Empty;
    public string PosterPath { get; set; } = string.Empty;
    public string BackdropPath { get; set; } = string.Empty;
    public DateTime ReleaseDate { get; set; }
    public int Runtime { get; set; }
    public decimal VoteAverage { get; set; }
    public int TmdbId { get; set; }
    
    public ICollection<FilmGenre> FilmGenres { get; set; } = new List<FilmGenre>();
    public ICollection<WatchlistItem> WatchlistItems { get; set; } = new List<WatchlistItem>();
}
```

### 3.2. Genre Entity
```csharp
public class Genre
{
    public int Id { get; set; }
    public int TmdbId { get; set; }
    public string Name { get; set; } = string.Empty;
    
    public ICollection<FilmGenre> FilmGenres { get; set; } = new List<FilmGenre>();
}
```

### 3.3. Cần bổ sung thêm Entities
```csharp
// User.cs
public class User
{
    public int Id { get; set; }
    public string Email { get; set; } = string.Empty;
    public string Username { get; set; } = string.Empty;
    public string DisplayName { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public string? AvatarUrl { get; set; }
    public UserRole Role { get; set; } = UserRole.User;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    
    public ICollection<WatchlistItem> WatchlistItems { get; set; } = new List<WatchlistItem>();
}

// WatchlistItem.cs
public class WatchlistItem
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public int FilmId { get; set; }
    public DateTime AddedAt { get; set; } = DateTime.UtcNow;
    
    public User User { get; set; } = null!;
    public Film Film { get; set; } = null!;
}

// FilmGenre.cs (Junction table)
public class FilmGenre
{
    public int FilmId { get; set; }
    public int GenreId { get; set; }
    
    public Film Film { get; set; } = null!;
    public Genre Genre { get; set; } = null!;
}

// UserRole.cs (Enum)
public enum UserRole
{
    User = 0,
    Admin = 1
}
```

---

## 4. QUY TẮC VIẾT CODE BACKEND

### 4.1. Nguyên tắc chung
1. **Logic chỉ nằm ở Application layer** — Không viết business logic trong Controllers
2. **Sử dụng MediatR** cho CQRS pattern (Command/Query separation)
3. **Result<T> pattern** thay vì throw exception cho business logic errors
4. **AutoMapper** cho mapping giữa Entity ↔ DTO
5. **FluentValidation** cho validation

### 4.2. API Response Format
```csharp
// Thành công
public record ApiResponse<T>(bool Success, T Data, string? Message = null);

// Lỗi
public record ApiError(string Message, string Code, int Status, IDictionary<string, string[]>? Details = null);
```

### 4.3. Repository Pattern
```csharp
public interface IFilmRepository
{
    Task<Film?> GetByIdAsync(int id);
    Task<PagedResult<Film>> GetAllAsync(int page, int pageSize);
    Task<IEnumerable<Film>> GetFeaturedAsync();
    Task<IEnumerable<Film>> GetTrendingAsync();
    Task AddAsync(Film film);
    Task DeleteAsync(int id);
}

public interface IUnitOfWork : IDisposable
{
    IFilmRepository Films { get; }
    IGenreRepository Genres { get; }
    IUserRepository Users { get; }
    IWatchlistRepository Watchlist { get; }
    Task<int> SaveChangesAsync();
}
```

### 4.4. JWT Token Service
```csharp
public interface ITokenService
{
    (string token, string expiresAt) GenerateToken(User user);
    bool ValidateToken(string token);
}
```

---

## 5. CẤU HÌNH MÔI TRƯỜNG (appsettings.json)

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Database=filmaddict;Username=postgres;Password=your_password"
  },
  "Jwt": {
    "Secret": "your-super-secret-key-at-least-32-characters",
    "Issuer": "FilmAddict",
    "Audience": "FilmAddict-Users",
    "ExpiresIn": "7d"
  },
  "TMDB": {
    "ApiKey": "",
    "BaseUrl": "https://api.themoviedb.org/3"
  },
  "Redis": {
    "ConnectionString": "localhost:6379"
  }
}
```

---

## 6. CÁC BƯỚC TIẾP THEO (TODO)

- [ ] Tạo đầy đủ Domain entities (User, WatchlistItem, FilmGenre)
- [ ] Cấu hình EF Core DbContext với PostgreSQL
- [ ] Implement Repositories trong Infrastructure layer
- [ ] Viết Application layer với MediatR (Features/Auth, Features/Films, ...)
- [ ] Tích hợp TMDB API qua `TmdbService`
- [ ] Implement JWT Authentication + Authorization
- [ ] Viết Controllers trong API layer
- [ ] Thêm Global Exception Handling middleware
- [ ] Cấu hình CORS cho frontend (`http://localhost:5173`)
- [ ] Thêm Redis caching cho dữ liệu TMDB
- [ ] Viết Unit Tests cho Application layer
- [ ] Viết Integration Tests cho API layer
