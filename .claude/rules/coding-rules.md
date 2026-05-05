## Quy tắc viết code

### Tuyệt đối KHÔNG làm
- ❌ Không dùng màu sáng (white background, light theme)
- ❌ Không dùng font Arial, Inter, Roboto, System-UI
- ❌ Không dùng purple gradient (cliché AI design)
- ❌ Không dùng border-radius > 4px trừ khi có lý do
- ❌ Không dùng shadow box quá nặng — dùng layered shadow tinh tế
- ❌ Không layout đối xứng nhàm chán — phá lưới có chủ đích
- ❌ Không animation bounce/spring — chỉ ease cinematic

### Luôn phải làm
- ✅ CSS Variables cho toàn bộ màu sắc và spacing
- ✅ Responsive: mobile 375px → tablet 768px → desktop 1440px+
- ✅ `prefers-reduced-motion` media query cho accessibility
- ✅ Lazy loading cho images (native `loading="lazy"`)
- ✅ Semantic HTML: `<article>`, `<section>`, `<nav>`, `<main>`
- ✅ Alt text cho tất cả hình ảnh
- ✅ Aspect-ratio cố định cho poster cards (`2/3`)

---

## Ví dụ CSS Variables cơ bản

```css
:root {
  --color-bg:          #080808;
  --color-surface:     #0f0f0f;
  --color-surface-2:   #161616;
  --color-border:      #222222;
  --color-text:        #f0ece4;
  --color-text-muted:  #6b6660;
  --color-accent:      #c8a96e;
  --color-accent-2:    #e8340a;
  --color-overlay:     rgba(8, 8, 8, 0.85);

  --font-display:  'Cormorant Garamond', Georgia, serif;
  --font-ui:       'Bebas Neue', Impact, sans-serif;
  --font-body:     'DM Sans', Helvetica, sans-serif;
  --font-mono:     'JetBrains Mono', monospace;

  --spacing-xs:  4px;
  --spacing-sm:  8px;
  --spacing-md:  16px;
  --spacing-lg:  32px;
  --spacing-xl:  64px;
  --spacing-2xl: 128px;

  --transition-slow:   600ms cubic-bezier(0.25, 0.1, 0.25, 1);
  --transition-medium: 400ms cubic-bezier(0.25, 0.1, 0.25, 1);
  --transition-fast:   200ms cubic-bezier(0.25, 0.1, 0.25, 1);

  --radius-sm: 2px;
  --radius-md: 4px;
}
```

---
