### 1. 📸 Chụp screenshot & So sánh sau mỗi thay đổi lớn

**"Thay đổi lớn"** được định nghĩa là bất kỳ việc nào sau đây:
- Thêm một section mới vào trang
- Thay đổi layout tổng thể (grid, spacing, structure)
- Cập nhật typography, màu sắc, hoặc visual identity
- Refactor component chính (Navbar, Hero, FilmCard, Player)
- Deploy lên staging/production

**Quy trình bắt buộc sau mỗi thay đổi lớn:**
```
1. Render trang / component vừa thay đổi
2. Chụp screenshot toàn trang (desktop 1440px + mobile 375px)
3. Đặt cạnh nhau với ảnh design gốc (hle_io__ref_godly.png)
4. Checklist so sánh:
   □ Tone màu có đủ tối và đúng palette không?
   □ Typography có dùng đúng font family không?
   □ Spacing có đủ rộng, generous không?
   □ Layout có bất đối xứng, có cá tính không?
   □ Không có element nào trông "generic/AI-slop" không?
5. Nếu sai lệch → fix trước khi tiếp tục task mới
```

**Công cụ chụp screenshot:**
- Playwright: `page.screenshot({ fullPage: true })`
- Puppeteer: `page.screenshot({ fullPage: true })`
- Dev tools: Device toolbar → capture screenshot
- Claude computer use: bash tool với `chromium --screenshot`
