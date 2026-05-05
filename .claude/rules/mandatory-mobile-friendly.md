### 2. 📱 Website phải Mobile-Friendly

**Breakpoints chuẩn:**
```css
/* Mobile first */
--bp-sm:  375px;   /* iPhone SE */
--bp-md:  768px;   /* iPad */
--bp-lg:  1024px;  /* Laptop */
--bp-xl:  1440px;  /* Desktop */
--bp-2xl: 1920px;  /* Wide */
```

**Quy tắc bắt buộc cho mobile:**

| Element          | Desktop              | Mobile (≤ 768px)                  |
|------------------|----------------------|-----------------------------------|
| Hero title       | 80–120px             | 40–56px, giữ bold                 |
| Film grid        | 4–5 columns          | 2 columns                         |
| Navbar           | Horizontal links     | Hamburger menu (full-screen overlay) |
| Film card        | Hover overlay        | Tap để reveal info                |
| Padding section  | 64–128px             | 32–48px                           |
| Font body        | 16px                 | 15px minimum (không nhỏ hơn)      |
| Touch target     | —                    | Tối thiểu 44×44px (Apple HIG)     |

**Kiểm tra mobile checklist:**
```
□ Không có horizontal scroll ở bất kỳ breakpoint nào
□ Text không bị tràn hoặc overflow
□ Images giữ đúng aspect-ratio trên mobile
□ Tap targets đủ lớn (44px+)
□ Navigation dùng được bằng ngón tay
□ Video player có full-screen support trên mobile
□ Font size tối thiểu 14px (không nhỏ hơn)
□ Test trên: iPhone SE (375px), iPhone 14 (390px), iPad (768px)
```

**Mobile Navbar pattern:**
```
[FA Logo]                    [☰ Menu icon]
                ↓ khi mở
┌────────────────────────────┐
│                        [✕] │
│                            │
│   HOME                     │
│   MOVIES                   │
│   GENRES                   │
│   SEARCH                   │
│   WATCHLIST                │
│                            │
│   08:34 pm                 │
└────────────────────────────┘
Overlay full-screen, nền #080808, animate slide từ phải vào
```
