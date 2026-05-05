## Nguyên tắc thiết kế (Design Philosophy)

### Phong cách tổng thể
- **Dark Cinematic Minimalism** — tối, sâu, đẳng cấp như poster phim festival quốc tế
- Lấy cảm hứng từ giao diện của các tạp chí điện ảnh cao cấp và portfolio phim độc lập
- Tuyệt đối **không** dùng layout template thông thường — mọi thứ phải có cá tính riêng

### Màu sắc (Color Palette)
```
--color-bg:         #080808      /* Nền đen tuyệt đối */
--color-surface:    #0f0f0f      /* Bề mặt card, panel */
--color-surface-2:  #161616      /* Layer thứ hai */
--color-border:     #222222      /* Viền tinh tế */
--color-text:       #f0ece4      /* Trắng kem — không dùng trắng tinh */
--color-text-muted: #6b6660      /* Văn bản phụ */
--color-accent:     #c8a96e      /* Vàng điện ảnh — dùng tiết kiệm */
--color-accent-2:   #e8340a      /* Đỏ kịch tính — chỉ cho CTA, highlight */
--color-overlay:    rgba(8,8,8,0.85)
```

### Typography
- **Display / Hero**: `Cormorant Garamond` (weight 300–700) — thanh lịch, điện ảnh
- **UI / Navigation**: `Bebas Neue` — góc cạnh, hiện đại, mạnh mẽ
- **Body / Description**: `DM Sans` (weight 300–400) — đọc được, tinh tế
- **Monospace / Metadata**: `JetBrains Mono` — năm phát hành, runtime, rating
- Import từ Google Fonts hoặc Bunny Fonts

### Layout & Spacing
- Dùng **CSS Grid bất đối xứng** — phá vỡ lưới đều đặn nhàm chán
- Generous negative space — để hình ảnh thở
- Các element **overlap** và **bleed** ra ngoài container
- Mobile-first nhưng desktop phải thực sự ấn tượng
