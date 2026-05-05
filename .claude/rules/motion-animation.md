## Motion & Animation

### Nguyên tắc
- **Slow is cinematic** — transition tối thiểu 400ms, easing `cubic-bezier(0.25, 0.1, 0.25, 1)`
- Page load: staggered fade-in từ dưới lên, trễ `100ms` mỗi element
- Hover card: scale nhẹ `1.02` + overlay thông tin slide lên
- Tuyệt đối **không** dùng bounce hay spring effect — giữ gravity thật

### CSS Animations quan trọng
```css
/* Hero text reveal */
@keyframes filmReveal {
  from { opacity: 0; transform: translateY(24px) skewY(1deg); }
  to   { opacity: 1; transform: translateY(0) skewY(0); }
}

/* Cursor custom — thập tự ngắm */
cursor: crosshair; /* trên film cards */

/* Grain overlay — texture điện ảnh */
/* Dùng SVG feTurbulence hoặc PNG noise overlay ở opacity ~0.04 */

/* Scrollbar tùy chỉnh */
::-webkit-scrollbar { width: 2px; background: #0f0f0f; }
::-webkit-scrollbar-thumb { background: var(--color-accent); }
```
