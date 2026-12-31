# Website `dangthuy.vn` — Master Coach Đặng Thủy

Website tĩnh chuẩn SEO (HTML + CSS + JS thuần, **không cần bước build**), thiết kế riêng theo bộ nhận diện hoa sen hồng tím pastel (Vàng – Tím – Trắng, font `Be Vietnam Pro`, màu chính `#4A1F46`, nhấn `#9C356A` / `#6A2C5D`, viền vàng hồng `#C88CA2`).

## Cấu trúc thư mục
- `index.html` — Trang chủ
- `gioi-thieu.html` — Giới thiệu cô Đặng Thủy & triết lý "Hạnh phúc từ bên trong"
- `cam-nang-7-ngay.html` — Landing Page phễu thu lead (Bộ Cẩm Nang 7 Ngày + Video 18p)
- `cam-on.html` — Trang cảm ơn (tải PDF trực tiếp + khung Video 18p + nút Zalo)
- `khoa-hoc.html` — Lộ trình đồng hành & thang sản phẩm
- `lien-he.html` — Kết nối 4 kênh + Form câu hỏi
- `blog/` — Trang tổng hợp Blog (lọc 4 trụ cột + tìm kiếm) & 5 bài SEO hoàn chỉnh tuần đầu
- `assets/css/style.css` — Giao diện toàn site
- `assets/js/posts-data.js` — Dữ liệu 30 chủ đề tháng 1/2027
- `assets/js/main.js` — Xử lý menu mobile, lọc/tìm kiếm blog, form thu lead
- `assets/images/` — Ảnh chân dung cô Thủy (tối ưu web) & nền hoa sen
- `assets/docs/Cam-Nang-7-Ngay-Co-Dang-Thuy.pdf` — File PDF Cẩm Nang 7 Ngày
- `CNAME`, `_headers`, `_redirects`, `sitemap.xml`, `robots.txt` — Cấu hình Cloudflare Pages & SEO

## Cách gắn Google Apps Script nhận Lead thật
Mở `assets/js/main.js`, dán URL Web App Google Apps Script (từ Bảng điều hành dự án) vào:
```js
window.DANGTHUY_CONFIG = {
  leadWebhookUrl: "https://script.google.com/macros/s/XXXX/exec"
};
```
