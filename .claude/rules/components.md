## Film Card Component

```
┌─────────────────────┐
│                     │  ← Poster image (aspect-ratio: 2/3)
│     [Poster]        │
│                     │
│  ┌───────────────┐  │  ← Hover overlay slide up
│  │ TITLE         │  │
│  │ 2024 · 118min │  │
│  │ ★ 8.4        │  │
│  │ [WATCH NOW →] │  │
│  └───────────────┘  │
└─────────────────────┘
```

- Không border-radius (hoặc rất nhỏ `2px`)
- Poster tràn viền — không có padding trắng
- Overlay nền gradient từ transparent → `#080808`
- Title dùng `Cormorant Garamond` italic
- Metadata dùng `JetBrains Mono` uppercase

---

## Hero Section

```
┌────────────────────────────────────────────────────┐
│  [VIDEO / IMAGE BACKGROUND — full viewport]        │
│                                           08:34 pm │  ← Clock kiểu monospace
│                                                    │
│  ░░░░░░░░░░░░░░░░░░░ gradient overlay ░░░░░░░░░░  │
│                                                    │
│  FEATURED TONIGHT          ← Label nhỏ, uppercase │
│                                                    │
│  Tên Bộ Phim               ← Cormorant, size lớn  │
│  Nổi Bật                                          │
│                                                    │
│  Đạo diễn · Năm · Genre                          │
│  Mô tả ngắn 2–3 dòng                              │
│                                                    │
│  [WATCH NOW]    [+ WATCHLIST]                     │
└────────────────────────────────────────────────────┘
```

---

## Navbar

```
HL·            About us    Contacts    FAQ        08:34 pm
↑ Logo monogram                                   ↑ Live clock
```
- Background: `transparent` → `rgba(8,8,8,0.96)` khi scroll > 80px
- Backdrop-filter: `blur(12px)`
- Menu items: `Bebas Neue`, letter-spacing rộng
- Logo: monogram đơn giản, không cần phức tạp

---
