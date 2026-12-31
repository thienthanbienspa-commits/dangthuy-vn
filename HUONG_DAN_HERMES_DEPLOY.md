# Hướng dẫn cho Hermes tự động đẩy website `dangthuy.vn` lên GitHub & Cloudflare Pages

**Mục tiêu:** Đưa toàn bộ mã nguồn tĩnh trong gói `dangthuy-vn-website.zip` lên repository GitHub:
- **Repo:** `https://github.com/thienthanbienspa-commits/dangthuy-vn`
- **Tên miền đích:** `https://dangthuy.vn` (qua Cloudflare Pages)
- **Lưu ý an toàn:** Tuyệt đối **không** sửa hay push vào repo của dự án khác (`autoclip-vanhi`, `duongminhtriet.com`). Chỉ thao tác trên repo `dangthuy-vn`.

---

## Bước 1 — Chuẩn bị thư mục làm việc trên máy Ubuntu (Hermes)
```bash
mkdir -p ~/projects/dangthuy-vn-deploy
cd ~/projects/dangthuy-vn-deploy

# Clone repo đích (dùng token / SSH đã cấu hình cho tài khoản thienthanbienspa-commits)
git clone https://github.com/thienthanbienspa-commits/dangthuy-vn.git
cd dangthuy-vn
```
*(Nếu repo vừa tạo và còn trống, `git clone` vẫn tạo thư mục rỗng với nhánh mặc định `main`.)*

## Bước 2 — Giải nén bộ file website vào repo
Tải file `dangthuy-vn-website.zip` từ thư mục Google Drive `Cô Đặng Thủy` (do Văn Hỉ / Gemini tạo), sau đó giải nén đè vào thư mục gốc của repo:
```bash
unzip -o /path/to/dangthuy-vn-website.zip -d .
ls -la
```
Kiểm tra đảm bảo ngay tại gốc repo có đầy đủ:
- `index.html`, `gioi-thieu.html`, `cam-nang-7-ngay.html`, `cam-on.html`, `khoa-hoc.html`, `lien-he.html`
- `blog/index.html` + 5 file bài viết `.html`
- `assets/css/style.css`, `assets/js/main.js`, `assets/js/posts-data.js`
- `assets/images/co-thuy-portrait.jpg`, `assets/images/hero-lotus-bg.jpg`
- `assets/docs/Cam-Nang-7-Ngay-Co-Dang-Thuy.pdf`
- `CNAME`, `_headers`, `_redirects`, `robots.txt`, `sitemap.xml`

## Bước 3 — Kiểm tra nhanh liên kết & cú pháp trước khi push
```bash
python3 - << 'EOF'
import os, re
missing = []
for root, _, files in os.walk('.'):
    if '.git' in root: continue
    for fn in files:
        if not fn.endswith('.html'): continue
        path = os.path.join(root, fn)
        txt = open(path, encoding='utf-8').read()
        for m in re.findall(r'(?:href|src)="([^"]+)"', txt):
            if m.startswith(('http', 'mailto:', 'tel:', '#', 'data:')): continue
            clean = m.split('#')[0].split('?')[0]
            if not clean: continue
            target = os.path.normpath(os.path.join(root, clean))
            if not os.path.exists(target):
                missing.append((path, m))
print("Broken local links:", len(missing))
for item in missing:
    print(" -", item)
EOF
```
Yêu cầu: `Broken local links: 0`.

## Bước 4 — Commit & Push lên GitHub
```bash
git status
git checkout -B main
git add .
git commit -m "feat: khoi tao website dangthuy.vn (trang chu, phễu cam nang 7 ngay, 5 bai blog SEO dau tien)"
git push -u origin main
```

## Bước 5 — Kết nối Cloudflare Pages để ra tên miền `dangthuy.vn`
*(Thực hiện 1 lần trên giao diện Cloudflare Dashboard hoặc qua Cloudflare API nếu Hermes có token):*
1. Vào **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Chọn GitHub account `thienthanbienspa-commits` → repo `dangthuy-vn`.
3. Thiết lập build:
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** *(để trống)*
   - **Build output directory:** `/` *(hoặc `.`)*
4. Bấm **Save and Deploy** → nhận URL tạm `*.pages.dev` và kiểm tra hiển thị.
5. Vào tab **Custom domains → Set up a custom domain → nhập `dangthuy.vn`** (và tùy chọn `www.dangthuy.vn`).
   - Cloudflare tự động tạo bản ghi DNS CNAME & cấp chứng chỉ SSL HTTPS miễn phí.

## Bước 6 — Quy trình đăng thêm 25 bài blog còn lại (tự động hằng ngày)
Khi có bài blog mới (ngày 6 → ngày 30 trong `assets/js/posts-data.js`):
1. Sao chép 1 file mẫu trong `blog/` (ví dụ `blog/vo-chong-im-lang-ca-tuan.html`), đổi tên thành `<slug>.html` và thay tiêu đề, meta description, ngày đăng, nội dung.
2. Cập nhật đúng mục đó trong `assets/js/posts-data.js`: đổi `published: true`, điền `url: "<slug>.html"` và `readTime: "4 phút đọc"`.
3. Thêm URL bài mới vào `sitemap.xml`.
4. Chạy `git add . && git commit -m "blog: dang bai ngay X" && git push` → Cloudflare Pages tự động deploy lại trong ~30 giây.

## Definition of Done (DoD để Hermes báo lại)
- [ ] Repo `thienthanbienspa-commits/dangthuy-vn` nhánh `main` có đủ toàn bộ file.
- [ ] Kiểm tra local link = `0` lỗi.
- [ ] Cloudflare Pages build thành công (`Success`).
- [ ] `https://dangthuy.vn` truy cập được HTTPS, hiển thị đúng ảnh chân dung cô Thủy, lọc blog chạy mượt, nút tải PDF `Cam-Nang-7-Ngay-Co-Dang-Thuy.pdf` hoạt động.
