# VietinBank – JCB Dining

Trang web giới thiệu chương trình đặc quyền ẩm thực **VietinBank – JCB Dining**, được xây dựng theo nguyên tắc **Mobile-First**, chuẩn hóa **Design System** (`Design.md`) và hệ thống lưới **Bootstrap 5.3 (Desktop 12 / Tablet 8 / Mobile 4)**.

## Cấu trúc thư mục

```text
JCB-Dining/
├── index.html          # Trang chủ ngữ nghĩa HTML5 + Bootstrap 5.3
├── Design.md           # Quy chuẩn Design System & Lưới 4/8/12 cột
├── vercel.json         # Cấu hình deploy tĩnh trên Vercel
├── css/
│   ├── tokens.css      # Biến màu sắc, font chữ, spacing, breakpoints
│   └── main.css        # Style Mobile-First & responsive grid
├── js/
│   ├── data.js         # Dữ liệu nhà hàng, bước hướng dẫn, FAQ
│   └── main.js         # Lọc nhà hàng, xem thêm, modal chi tiết, form 24/7
└── assets/
    └── images/         # Tài nguyên hình ảnh tối ưu cục bộ
```

## Triển khai nhanh lên GitHub & Vercel

1. **Đẩy lên GitHub:**
   ```bash
   git init
   git add .
   git commit -m "feat: initial VietinBank JCB Dining mobile-first website"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```
2. **Deploy lên Vercel:**
   - Truy cập [vercel.com/new](https://vercel.com/new), chọn repository vừa đẩy và nhấn **Deploy** (không cần bước build).
   - Hoặc dùng CLI: `vercel --prod`.
