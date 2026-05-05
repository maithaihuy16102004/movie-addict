### 3. 🎬 Mọi Section phải có Scroll Animation

**Nguyên tắc:** Không có section nào được render "chết" — tất cả phải sống động khi người dùng scroll đến.

**Implementation chuẩn — Intersection Observer:**
```javascript
// Utility hook (React)
function useScrollReveal(options = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect(); // chỉ animate 1 lần
      }
    }, {
      threshold: 0.15,        // trigger khi 15% element hiện ra
      rootMargin: '0px 0px -60px 0px', // offset từ dưới lên
      ...options
    });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, isVisible];
}
```

**CSS Animation classes chuẩn:**
```css
/* Base state — ẩn trước khi scroll đến */
.reveal        { opacity: 0; transform: translateY(40px); transition: opacity 0.7s var(--ease-cinematic), transform 0.7s var(--ease-cinematic); }
.reveal-left   { opacity: 0; transform: translateX(-40px); transition: opacity 0.7s var(--ease-cinematic), transform 0.7s var(--ease-cinematic); }
.reveal-right  { opacity: 0; transform: translateX(40px);  transition: opacity 0.7s var(--ease-cinematic), transform 0.7s var(--ease-cinematic); }
.reveal-scale  { opacity: 0; transform: scale(0.95);       transition: opacity 0.8s var(--ease-cinematic), transform 0.8s var(--ease-cinematic); }

/* Visible state — khi scroll đến */
.reveal.visible,
.reveal-left.visible,
.reveal-right.visible,
.reveal-scale.visible { opacity: 1; transform: none; }

/* Stagger delay cho các item trong list/grid */
.stagger-1 { transition-delay: 0ms;   }
.stagger-2 { transition-delay: 100ms; }
.stagger-3 { transition-delay: 200ms; }
.stagger-4 { transition-delay: 300ms; }
.stagger-5 { transition-delay: 400ms; }

--ease-cinematic: cubic-bezier(0.25, 0.1, 0.25, 1);
```

**Animation theo từng loại section:**

| Section              | Animation type              | Delay pattern        |
|----------------------|-----------------------------|----------------------|
| Hero                 | Stagger từ dưới lên         | 0 → 200 → 400ms      |
| Section title/label  | Fade + slide từ trái        | 0ms                  |
| Film card grid       | Stagger fade-in từng card   | 0 → 100 → 200...ms   |
| Featured film (large)| Scale up từ 0.95 → 1        | 0ms                  |
| Text blocks          | Fade + slide từ dưới        | 100ms                |
| Stats/numbers        | Count-up animation          | Khi visible          |
| Horizontal strip     | Slide từ phải vào           | 0ms                  |
| Footer               | Fade in toàn bộ             | 0ms                  |

**Quy tắc animation:**
```
✅ threshold: 0.15 — không trigger quá sớm khi chưa thấy
✅ disconnect() sau khi animate — không replay mỗi lần scroll lại
✅ Thời lượng: 600–900ms (không nhanh quá, không chậm quá)
✅ Luôn có prefers-reduced-motion fallback
✅ Mobile: giảm translateY từ 40px → 20px (tránh layout shift)
❌ Không dùng animation library nặng chỉ để fade đơn giản
❌ Không replay animation mỗi lần scroll lại qua element
```

**Accessibility — bắt buộc:**
```css
@media (prefers-reduced-motion: reduce) {
  .reveal,
  .reveal-left,
  .reveal-right,
  .reveal-scale {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
```
