# Website Xe Dịch Vụ Tú Linh

Website chuẩn SEO cho **XE DỊCH VỤ TÚ LINH** – xe ghép, taxi, xe đưa đón tại Tam Kỳ, Đà Nẵng và khu vực Quảng Nam.
Hotline: **0367.016.234** – **0915.442.932**.

- Công nghệ: [Astro](https://astro.build) (trang tĩnh, gần như không có JavaScript) + Markdown.
- Triển khai: Cloudflare Pages (kết nối trực tiếp kho GitHub này).
- Quản trị nội dung: Sveltia CMS tại `/admin` (sửa bài, ảnh, giá, số điện thoại, SEO… ngay trên trình duyệt).
- Theo dõi lượt nhấn gọi: sự kiện GA4 `click_call` + bộ đếm riêng trên Cloudflare (trang `/admin/thong-ke.html`).

## Nội dung có sẵn

| Loại | Số lượng | Thư mục |
|---|---|---|
| Trang dịch vụ | 11 (6 dịch vụ chính + 5 trang tuyến/khu vực) | `src/content/services/` |
| Bài viết | 30 | `src/content/posts/` |
| Danh mục bài viết | 6 | `src/content/categories/` |
| Trang Giới thiệu, Chính sách bảo mật | 2 | `src/content/pages/` |
| Trang chủ, Giá cước, Hỏi đáp, Liên hệ, Tin tức, 404 | – | `src/pages/` |
| Cài đặt chung (tên, số điện thoại, GA4, địa chỉ…) | – | `src/data/site.json` |
| Bảng giá / Câu hỏi thường gặp | – | `src/data/pricing.json`, `src/data/faq.json` |

**Hình ảnh:** ảnh xe thực tế của Tú Linh nằm trong `public/images/thuc-te/` (WebP 1200×675 kèm bản 640px). Logo chính thức: `public/logo-tu-linh.png` / `.webp`; favicon: `favicon.ico`, `apple-touch-icon.png`, `icon-192/512.png`.

**Không tự tạo thông tin:** website không có đánh giá khách hàng, số năm kinh nghiệm cụ thể, bảng giá, địa chỉ văn phòng hay thông tin xe chưa được xác nhận. Địa chỉ, Google Maps, bảng giá chỉ hiển thị khi được điền trong trang quản trị.

## 1. Triển khai lên Cloudflare Pages

1. Đăng nhập [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → tab **Pages** → **Connect to Git**.
2. Chọn kho `hnmv210595-droid/tulinh`, nhánh `main`.
3. Cấu hình build:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Biến môi trường (tùy chọn): `NODE_VERSION` = `22`
4. Đặt tên dự án là `xe-dich-vu-tu-linh` để có địa chỉ `https://xe-dich-vu-tu-linh.pages.dev`.
5. Bấm **Save and Deploy**. Từ nay, mỗi lần có thay đổi trên GitHub (kể cả từ trang quản trị), Cloudflare tự build lại và cập nhật sitemap.

### Tự động deploy bằng GitHub Actions (đang dùng)

File `.github/workflows/deploy.yml` tự build và deploy lên Cloudflare Pages (dự án `xe-dich-vu-tu-linh`) mỗi khi có commit mới trên `main`. Cần 2 secret trong GitHub → Settings → Secrets and variables → Actions: `CLOUDFLARE_API_TOKEN` (quyền Cloudflare Pages: Edit) và `CLOUDFLARE_ACCOUNT_ID`. Muốn deploy lại thủ công: GitHub → Actions → “Deploy lên Cloudflare Pages” → **Run workflow**.

### Gắn tên miền riêng

Trong dự án Pages → **Custom domains** → thêm tên miền (HTTPS được cấp tự động). Sau đó **đổi tên miền** ở 2 nơi:
- `src/data/site.json` → trường `url` (hoặc trong `/admin` → Cài đặt chung)
- `public/admin/config.yml` → `site_url` và `display_url`

Canonical, sitemap, robots.txt, Open Graph đều lấy theo trường `url`.

## 2. Bộ đếm lượt nhấn gọi (Cloudflare KV)

1. Cloudflare → **Storage & Databases** → **KV** → **Create namespace**, đặt tên `tulinh-calls`.
2. Dự án Pages → **Settings** → **Bindings** → **Add** → **KV namespace**: Variable name `CALLS`, chọn `tulinh-calls`.
3. Dự án Pages → **Settings** → **Variables and Secrets** → thêm **Secret** `STATS_KEY` = một mật khẩu tùy chọn.
4. Deploy lại. Xem thống kê tại `https://<ten-mien>/admin/thong-ke.html` (nhập `STATS_KEY`).

Mỗi lần khách nhấn bất kỳ nút gọi nào, website ghi nhận: số hotline, vị trí nút (thanh gọi dưới màn hình, đầu trang, cuối bài…), trang đang xem. Không lưu số điện thoại của khách.

## 3. Google Analytics 4 và Search Console

- **GA4:** tạo thuộc tính tại analytics.google.com → lấy mã `G-XXXXXXX` → nhập vào `/admin` → Cài đặt chung → “Mã Google Analytics 4”. Sự kiện nhấn gọi có tên `click_call` (tham số `phone_number`, `call_location`, `page_path`). Trong GA4 → Admin → Events, đánh dấu `click_call` là **Key event** để theo dõi chuyển đổi.
- **Search Console:** thêm thuộc tính “URL prefix” → chọn xác minh bằng **thẻ HTML** → copy giá trị `content="..."` → nhập vào “Mã xác minh Google Search Console”. Sau khi xác minh, gửi sitemap: `https://<ten-mien>/sitemap-index.xml`.
- **Google Business Profile / Google Maps:** khi doanh nghiệp đã được xác minh, điền địa chỉ, link Business Profile và link nhúng bản đồ trong Cài đặt chung. Schema sẽ tự chuyển từ `Organization` sang `LocalBusiness` có địa chỉ.

## 4. Trang quản trị `/admin`

Trang quản trị dùng [Sveltia CMS](https://github.com/sveltia/sveltia-cms): mọi thay đổi được lưu thành commit trên GitHub, Cloudflare tự build lại sau khoảng 1–2 phút.

**Đăng nhập nhanh bằng mã truy cập GitHub (khuyên dùng cho 1–2 người quản trị):**
1. Vào GitHub → Settings → Developer settings → **Fine-grained personal access tokens** → Generate new token.
2. Repository access: chỉ chọn `tulinh`. Permissions → Repository → **Contents: Read and write**.
3. Mở `https://<ten-mien>/admin/` → **Sign In with Token** → dán token.

**(Tùy chọn) Nút “Đăng nhập với GitHub”:** triển khai [sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth) lên Cloudflare Workers, rồi bỏ dấu `#` ở dòng `base_url` trong `public/admin/config.yml`.

Trong trang quản trị có thể:
- Thêm / sửa / xóa **bài viết**, chọn danh mục, ảnh đại diện, ALT, Meta Title, Meta Description, câu hỏi thường gặp, bài và dịch vụ liên quan.
- Sửa **trang dịch vụ**, **danh mục**, **Giới thiệu**, **Chính sách bảo mật**.
- **Cài đặt chung:** tên thương hiệu, **số điện thoại** (thay đổi áp dụng cho toàn website), Zalo, email, khu vực phục vụ, địa chỉ, GA4, Search Console.
- **Bảng giá:** thêm dòng giá khi có giá chính thức (để trống thì website hiển thị “báo giá qua điện thoại”).
- **Câu hỏi thường gặp** chung.
- Tải ảnh lên (lưu tại `public/images/uploads/`). Nên dùng ảnh WebP ≤ 300KB.

## 5. Phát triển trên máy

```bash
npm install
npm run dev            # http://localhost:4321
npm run build          # build ra thư mục dist/
npm run check:content  # kiểm tra liên kết hỏng, H1, canonical, title/description trùng
npm run images         # (cũ) tạo bộ ảnh minh họa SVG, không còn dùng
```

## 6. SEO kỹ thuật đã có

- HTML semantic, Mobile First, 1 thẻ H1 mỗi trang, H2/H3 hợp lý, mục lục tự động cho bài dài.
- Meta Title / Description riêng cho từng trang, canonical, Open Graph, Twitter Card.
- Schema JSON-LD: `Organization`/`LocalBusiness`, `WebSite`, `Service`, `BlogPosting`, `BreadcrumbList`, `FAQPage`, `ContactPage`, `AboutPage`.
- `sitemap-index.xml` tự sinh khi build, `robots.txt`, trang 404 thân thiện.
- Ảnh WebP, `srcset`, `loading="lazy"`, có width/height chống nhảy bố cục; font tự lưu trữ (không chặn hiển thị).
- Chỉ ~1KB JavaScript (theo dõi nút gọi); hiệu ứng chuyển động bằng CSS, tự tắt khi người dùng chọn giảm chuyển động.
- Thanh 2 nút **GỌI NGAY** cố định cuối màn hình điện thoại, nút có hiệu ứng rung nhẹ; lời kêu gọi đặt xe ở mọi bài viết, trang dịch vụ và cuối trang.

## 7. Phân bổ từ khóa (tránh cạnh tranh nội bộ)

| Từ khóa chính | Trang đích |
|---|---|
| Xe dịch vụ Tú Linh | Trang chủ, `/gioi-thieu/`, bài “Vì sao nên lựa chọn…” |
| Xe ghép Tam Kỳ Đà Nẵng (+ giá rẻ) | `/xe-ghep-tam-ky-da-nang/` (bài “giá xe ghép…” nhắm ý định tìm hiểu giá) |
| Xe ghép Đà Nẵng Tam Kỳ | `/xe-ghep-da-nang-tam-ky/` |
| Xe dịch vụ Tam Kỳ, đặt xe dịch vụ Tam Kỳ | `/xe-dich-vu-tam-ky/`, bài “Hướng dẫn đặt xe…” |
| Taxi Tam Kỳ / số điện thoại taxi Tam Kỳ | `/taxi-tam-ky/` / bài “Taxi Tam Kỳ – Số điện thoại…” |
| Taxi Quảng Nam, taxi khu vực Quảng Nam | `/taxi-quang-nam/` |
| Xe đưa đón sân bay Đà Nẵng | `/xe-san-bay-da-nang/` |
| Xe Tam Kỳ đi sân bay Đà Nẵng / Xe sân bay Đà Nẵng về Tam Kỳ | 2 bài riêng theo chiều đi |
| Xe hợp đồng Tam Kỳ, xe đi tỉnh từ Tam Kỳ | `/xe-hop-dong-di-tinh/` + bài “những điều cần biết”, bài “đi tỉnh” |
| Xe tham quan du lịch Tam Kỳ | `/xe-du-lich/` + bài “thuê xe đi du lịch” (gợi ý lịch trình) |
| Xe cưới hỏi Tam Kỳ | `/xe-cuoi-hoi-tam-ky/` |
| Xe chở bệnh nhân Tam Kỳ | `/xe-cho-benh-nhan-tam-ky/` (bài “xe Tam Kỳ đi bệnh viện Đà Nẵng” nhắm tuyến cụ thể) |
| Xe đi lễ hội Tam Kỳ | `/xe-di-le-hoi-quang-nam/` |
| Xe đưa đón tận nơi Tam Kỳ | bài “Xe đưa đón tận nhà tại Tam Kỳ” |
| Xe dịch vụ có tài xế nhiều năm kinh nghiệm | bài cùng tên |
| Xe Tam Kỳ đi Hội An / Núi Thành / Chu Lai / bệnh viện Đà Nẵng | 4 bài tuyến riêng |

Mỗi bài viết có trường `keyword` trong phần đầu file để theo dõi; khi viết bài mới, hãy chọn từ khóa chưa được trang nào nhắm tới.
