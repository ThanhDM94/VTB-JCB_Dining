# Design System — VietinBank JCB Dining

Tài liệu quy chuẩn hệ thống thiết kế (**Design System**) cho website **VietinBank – JCB Dining**, được xây dựng theo nguyên tắc **Mobile-First**, chuẩn hóa trên nền tảng **Bootstrap 5.3** với hệ thống lưới **4 / 8 / 12 cột** và sẵn sàng triển khai trên GitHub & Vercel.

---

## 1. Nguyên tắc cốt lõi (Core Principles)

1. **Mobile-First:** Toàn bộ CSS được viết từ màn hình nhỏ nhất (`320px+`) làm gốc, mở rộng dần lên Tablet (`>= 768px`) và Desktop (`>= 992px` / `>= 1200px`) thông qua `@media (min-width: ...)`.
2. **Touch-Friendly:** Mọi nút bấm, tab lọc, mục accordion và input trên Mobile đều có vùng chạm tối thiểu `44px x 44px`, khoảng cách an toàn tránh bấm nhầm.
3. **Sang trọng & Minh bạch:** Tương phản cao giữa nền sáng (`#F4F7FA` / `#FFFFFF`), xanh navy đặc trưng của VietinBank (`#003B70` / `#004B8D`) và điểm nhấn vàng hồng ẩm thực cao cấp (`#D8A8A0`).

---

## 2. Hệ thống màu sắc (Color Tokens)

| Token CSS | Giá trị | Vai trò sử dụng |
|---|---|---|
| `--color-navy-950` | `#00284E` | Footer đáy, nền tối sâu |
| `--color-navy-900` | `#003B70` | Banner cam kết minh bạch, Footer chính, tiêu đề nhấn |
| `--color-navy-700` | `#004B8D` | Active pill tab, tiêu đề nhóm ưu đãi, accent link |
| `--color-rose-gold-500` | `#D8A8A0` | CTA chính (`Khám phá ưu đãi`, `Chi tiết >`, `Gửi yêu cầu`) |
| `--color-rose-gold-600` | `#C68F86` | Hover state của CTA chính |
| `--color-ice-100` | `#E8F3FC` | Hộp thông tin liên hệ, tag danh mục nhà hàng |
| `--color-ice-200` | `#DCE8F5` | Thanh lưu ý chương trình |
| `--color-bg-light` | `#F4F7FA` | Nền xen kẽ các section (`Nhận quà`, `FAQ`, `Liên hệ`) |
| `--color-bg-white` | `#FFFFFF` | Nền chính, nền card |
| `--color-text-primary` | `#122033` | Tiêu đề chính, nội dung quan trọng |
| `--color-text-secondary` | `#4A5A6E` | Đoạn mô tả, nội dung phụ |
| `--color-text-muted` | `#7A899B` | Chú thích nhỏ, placeholder |
| `--color-border-subtle` | `#E3EAF2` | Viền card, đường phân cách, input |

---

## 3. Hệ thống chữ viết (Typography)

- **Font chính:** `'SVN-Gilroy', system-ui, -apple-system, sans-serif` (bộ font thương hiệu cục bộ tại `assets/fonts/`, hỗ trợ hoàn hảo tiếng Việt với đầy đủ các weight 400–800).
- **Font nhấn (Display / Hero):** `'SVN-Gilroy', system-ui, sans-serif`.
- **Hiệu ứng kính mờ (Glassmorphism Blur):** Đồng nhất `--blur-glass: blur(10px)` cho toàn bộ thành phần kính (trừ thanh menu Header không dùng blur).
- **Màu viền (Stroke):** Đồng nhất `--color-border-subtle` (`#D5E0EC` ở Light Mode / `#233349` ở Dark Mode) và `--color-border-glass` (`rgba(255, 255, 255, 0.28)`).

| Cấp độ | Mobile (`< 768px`) | Tablet (`>= 768px`) | Desktop (`>= 992px`) | Weight | Line-height |
|---|---|---|---|---|---|
| **Hero H1** | `2rem` (32px) | `2.625rem` (42px) | `3.25rem` (52px) | `700` | `1.15` |
| **Section H2** | `1.5rem` (24px) | `1.875rem` (30px) | `2.25rem` (36px) | `700` | `1.25` |
| **Card Title H3** | `1.0625rem` (17px) | `1.125rem` (18px) | `1.1875rem` (19px) | `700` | `1.35` |
| **Eyebrow** | `0.6875rem` (11px) | `0.75rem` (12px) | `0.75rem` (12px) | `700` | `1.4` (`letter-spacing: 0.1em`) |
| **Body** | `0.9375rem` (15px) | `0.9375rem` (15px) | `1rem` (16px) | `400` | `1.6` |
| **Small / Caption** | `0.8125rem` (13px) | `0.8125rem` (13px) | `0.875rem` (14px) | `400` | `1.5` |

---

## 4. Quy chuẩn Lưới Bootstrap (4 / 8 / 12 Grid System)

Website sử dụng Bootstrap 5.3 kết hợp tùy biến biến CSS lưới `--bs-columns` để đảm bảo đúng quy chuẩn 3 thiết bị:

| Thiết bị | Breakpoint | Số cột (Grid) | Gutter | Container Max-Width | Cách chia layout tiêu biểu |
|---|---|---|---|---|---|
| **Mobile** | `< 768px` (Base) | **4 cột** (`--bs-columns: 4`) | `16px` | `100%` (padding `16px`) | 1 card/hàng (`span 4`), CTA full-width |
| **Tablet** | `>= 768px` (`md`) | **8 cột** (`--bs-columns: 8`) | `20px` | `720px` | 2 card/hàng (`span 4`), form 2 cột |
- **Desktop (`>= 992px`):** `12 cột` (`--bs-columns: 12`), gutter `24px`:
  - Danh sách nhà hàng: **4 card/hàng** (`span 3`, khoảng cách `24px`), hiển thị 2 hàng (8 card) + nút `Xem thêm`.
  - Thẻ quà tặng & Liên hệ: 2 card/hàng (`span 6`).
  - FAQ: 8/12 + 4/12.

### Class lưới chuẩn hóa trong `css/main.css`
- `.ds-grid`: Kích hoạt CSS Grid của Bootstrap (`display: grid; grid-template-columns: repeat(var(--bs-columns), 1fr)`).
- `.ds-col-full`: Chiếm toàn bộ số cột hiện tại (`grid-column: 1 / -1`).
- `.ds-col-half`: Mobile `span 4` (100%), Tablet `span 4` (50%), Desktop `span 6` (50%).
- `.ds-col-third`: Mobile `span 4` (100%), Tablet `span 4` (50%), Desktop `span 4` (33.33%).
- `.ds-col-quarter`: Mobile `span 4` (100% — 1 card/hàng), Tablet `span 4` (50% — 2 card/hàng), Desktop `span 3` (25% — 4 card/hàng, gap `24px`).
- `.ds-col-hero-title` / `.ds-col-hero-content`: Mobile `span 4`, Tablet `span 4`, Desktop `1 / span 5` (5 cột) & `7 / span 6` (6 cột).
- `.ds-col-steps-media` / `.ds-col-steps-content`: Mobile `span 4`, Tablet `span 4`, Desktop `1 / span 5` (5 cột) & `7 / span 6` (6 cột).
- `.ds-col-faq-main` / `.ds-col-faq-side`: Mobile `span 4`, Tablet `span 5` / `span 3`, Desktop `1 / span 8` (8 cột) & `10 / span 3` (3 cột).
- `.ds-col-terms-main` / `.ds-col-terms-cta`: Mobile `span 4` / `span 4`, Tablet `span 5` / `span 3`, Desktop `1 / span 6` (6 cột) & `10 / span 3`.
- `.ds-col-footer-left` / `.ds-col-footer-right`: Mobile `span 4` / `span 4`, Tablet `span 5` / `span 3`, Desktop `1 / span 6` (6 cột) & `8 / span 5` (5 cột).
- `.ds-col-linkcare-text` / `.ds-col-linkcare-social`: Mobile `span 4` / `span 4`, Tablet `span 6` / `span 2`, Desktop `1 / span 8` (8 cột) & `11 / span 2`.

---

## 5. Khoảng cách, Bo góc & Đổ bóng (Spacing, Radius, Elevation)

- **Section Vertical Padding:**
  - Mobile: `48px` (`3rem`)
  - Tablet: `64px` (`4rem`)
  - Desktop: `96px` (`6rem` — 120%)
- **Border Radius:**
  - `--radius-sm`: `8px` (nút nhỏ, badge, input)
  - `--radius-md`: `12px` (card bước hướng dẫn, hộp thông tin)
  - `--radius-lg`: `16px` (card nhà hàng, card quà tặng, card liên hệ)
  - `--radius-pill`: `9999px` (tab lọc, badge địa điểm, language switcher)
- **Elevation (Shadow):**
  - `--shadow-card`: `0 8px 24px rgba(0, 40, 78, 0.06)`
  - `--shadow-card-hover`: `0 14px 32px rgba(0, 40, 78, 0.12)`
  - `--shadow-floating`: `0 18px 40px rgba(0, 40, 78, 0.18)`

---

## 6. Thành phần giao diện (Components)

1. **Header & Mobile Drawer:** Sticky/Overlay trên Hero, chuyển thành nền Navy khi cuộn trang; trên Mobile có nút menu chạm `44x44px` mở Bootstrap Offcanvas.
2. **Hero Banner:** Full-bleed ảnh ẩm thực tối sang trọng, lớp phủ gradient đảm bảo độ tương phản chữ trắng `>= 7:1`. Trên Mobile xếp dọc 1 cột, trên Desktop chia trái (tiêu đề) - phải (mô tả + 2 CTA).
3. **Privilege Group Cards:** 2 thẻ nhận quà với ảnh nền trên và hộp nội dung bo tròn nổi lên bên dưới.
4. **Restaurant Filter & Cards:** Thanh tab cuộn ngang mượt trên Mobile (`overflow-x: auto`), lọc động bằng JS; mỗi card có badge địa điểm, tag loại hình, mô tả ngắn, nút `Chi tiết >` mở modal thông tin đặt bàn.
5. **3-Step Guide:** Ảnh dọc bên trái (Desktop) + 3 bước dạng card xếp dọc bên phải; trên Mobile ảnh nằm gọn phía trên với tỷ lệ `16:10`.
6. **FAQ Accordion + Card Visual:** 5 câu hỏi thường gặp dùng Bootstrap Accordion tùy biến, đi kèm hình ảnh thẻ **VietinBank JCB Ultimate Savy**.
7. **24/7 Concierge & Contact Form:** Hai card song song (Desktop) hoặc xếp dọc (Mobile) với form kiểm tra hợp lệ phía client và thông báo xác nhận ngay lập tức.

---

## 7. Phân tích Bản đồ F (F-Pattern Eye-Tracking) & Visual Hierarchy

Website áp dụng quy luật quét mắt **chữ F (F-Pattern)** kết hợp nhịp tương phản nền xen kẽ để tối ưu khả năng đọc lướt và ra quyết định:

1. **Thanh ngang thứ nhất của chữ F (Top Horizontal Bar):**
   - **Header** (`VietinBank JCB Dining` bên trái → 5 mục điều hướng → `VN | EN` bên phải) và **Hero Banner (`90vh`)** với tiêu đề chính `Trọn vị ẩm thực, sẻ chia khoảnh khắc` bên trái dẫn ánh nhìn sang hộp kính CTA `Khám phá ưu đãi` bên phải.
2. **Thanh ngang thứ hai của chữ F (Second Horizontal Scan):**
   - Nhóm **2 thẻ nhận quà (`#uu-dai`)** trên nền `#EDF2F7` và **dải Category Nhà hàng (`#nha-hang`)** trên nền trắng `#FFFFFF` có viền nhấn `#004B8D` (4 card/hàng × 2 hàng) tạo điểm nhấn thị giác mạnh nhất ngay sau Hero.
3. **Trục dọc bên trái chữ F (Left Vertical Spine):**
   - Toàn bộ Eyebrow, Tiêu đề Section (`#uu-dai`, `#cach-su-dung`, `#faq`, `#lien-he`), số thứ tự bước (`01`, `02`, `03`), danh sách câu hỏi FAQ và Hotline Concierge 24/7 đều neo thẳng hàng theo trục trái container.
4. **Phân cấp thông tin Chính / Phụ (Visual Hierarchy):**
   - **Thông tin chính:** Màu `#0B192C` (tương phản `> 14:1` trên nền trắng), kích thước lớn, đậm (`700`).
   - **Thông tin phụ (mô tả, điều kiện):** Màu `#3D4E63` (tương phản `>= 7:1`), kích thước `14px–15px`.
   - **Nhãn/Tag/Chú thích:** Màu `#5C6E84` hoặc nền `#E2EFFB` chữ `#003B70`, tách biệt hoàn toàn với nội dung chính.

---

## 8. Chế độ Sáng / Tối (Light & Dark Mode)

- Website hỗ trợ chuyển đổi trực tiếp giữa **Light Mode** và **Dark Mode** thông qua nút switch trên Header (`#themeToggleBtn`) và trong Mobile Drawer, lưu trạng thái vào `localStorage` (`vtb-jcb-theme`).
- **Dark Mode Palette (`[data-theme="dark"]`):**
  - Nền chính: `#0F1724`, nền xen kẽ `#0A101A` / `#131D2D`, bề mặt tag `#16263B`.
  - Chữ chính: `#F1F5F9`, chữ phụ `#B8C4D4`, link/tiêu đề nhấn `#7CC0FF`, viền `#233349`.

---

## 9. Quy chuẩn Key Visual VietinBank PREMIUM (theo Brand Guidelines PDF)

- **Logo chính thức:** Wordmark `VietinBank` kèm biểu tượng đồng xu cổ bên phải phía trên và thương hiệu con `PREMIUM` bên dưới theo tỷ lệ lưới chuẩn `20x` (rộng) × (`2.5x + 2.5x + x + 1.25x` cao).
- **Bảng màu Key Visual (CMYK → Digital):**
  - **Vàng hồng (Rose Gold):** `C15 M40 Y35 K0` → `#D6A195` (dải ánh kim `--gradient-rose-gold`: `#EBC2B7 → #D6A195 → #AE786D`).
  - **Xanh Navy đậm (Deep Premium Navy):** `C100 M35 Y0 K75` → `#041D36` / `#06294A` (nền gradient `--gradient-premium-kv` ánh xanh hoàng gia góc trên phải và ánh vàng hồng ấm góc dưới trái).
