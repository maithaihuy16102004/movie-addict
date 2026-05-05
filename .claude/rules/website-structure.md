## Cấu trúc Website

### Các trang chính
```
/                → Homepage (Hero + Featured Films + Categories)
/movies          → Danh sách phim (grid/masonry layout)
/movies/:id      → Chi tiết phim + Player
/genres          → Khám phá theo thể loại
/search          → Tìm kiếm
/watchlist       → Danh sách yêu thích (cần auth)
/about           → Giới thiệu FilmAddict
```

### Components cốt lõi
- `HeroSection` — Full-viewport với video/image background, text overlay
- `FilmCard` — Dạng poster + hover reveal thông tin
- `FilmPlayer` — Custom video player tối giản
- `GenreTag` — Pill nhỏ, không bo tròn nhiều
- `RatingBadge` — Hiển thị điểm theo kiểu typography thuần
- `Navbar` — Trong suốt khi đầu trang, đổi khi scroll
- `SearchOverlay` — Full-screen search modal
- `FilmMetadata` — Monospace: năm / thời lượng / đạo diễn
