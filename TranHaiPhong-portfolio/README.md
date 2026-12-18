# Trang cá nhân — Trần Hải Phong

Trang tĩnh chạy trên **GitHub Pages**, không cần server. Toàn bộ nội dung (dự án, kinh nghiệm, thành tích, kỹ năng…) nằm trong một file `data.json`, và bạn sửa file đó bằng trang **admin.html**.

```
index.html    trang chính
admin.html    trang quản trị nội dung
data.json     toàn bộ nội dung (song ngữ Việt – Anh)
style.css     giao diện
site.js       code hiển thị trang chính
assets/       ảnh (avatar.webp)
```

## 1. Đưa lên GitHub (làm một lần)

1. Tạo repo mới trên GitHub, ví dụ `tranhaiphong.github.io` (đặt đúng tên này thì địa chỉ trang sẽ là `https://tranhaiphong.github.io`; đổi `tranhaiphong` thành tên tài khoản của bạn).
2. Vào repo → **Add file → Upload files** → kéo hết các file và thư mục `assets` trong gói này vào → **Commit changes**.
3. Vào **Settings → Pages** → mục *Build and deployment*: Source chọn **Deploy from a branch**, Branch chọn **main** và **/(root)** → **Save**.
4. Đợi 1–2 phút, mở địa chỉ GitHub hiện ở đầu trang Settings → Pages.

> Mở trực tiếp `index.html` bằng cách nhấp đúp trên máy sẽ không đọc được `data.json` (trình duyệt chặn). Muốn xem trên máy thì chạy `python3 -m http.server` trong thư mục này rồi mở `http://localhost:8000`.

## 2. Tạo token để admin lưu được lên GitHub

1. GitHub → ảnh đại diện → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. *Repository access*: **Only select repositories** → chọn đúng repo trang cá nhân.
3. *Permissions → Repository permissions → Contents*: **Read and write**.
4. Đặt hạn dùng (ví dụ 90 ngày) → **Generate** → sao chép token (`github_pat_…`).

Token chỉ được lưu trong trình duyệt của bạn, không bao giờ được ghi vào repo. Đừng gửi token cho ai và đừng bật “Ghi nhớ token” trên máy dùng chung.

## 3. Dùng trang admin

Mở `https://<tên-bạn>.github.io/admin.html`.

1. Tab **GitHub**: owner/repo thường đã tự điền sẵn. Dán token → **Kiểm tra kết nối**.
2. Sửa nội dung ở các tab **Hồ sơ & liên hệ**, **Dự án**, **Kinh nghiệm**, **Thành tích**, **Kỹ năng & công cụ**, **Mục khác**:
   - **+ Thêm mới**: mục mới nằm trên cùng. Nút ↑ ↓ đổi thứ tự, ⧉ nhân bản, **Xóa** (bấm hai lần để chắc chắn).
   - Mỗi ô có hai cột **VI / EN**. Để trống EN thì trang tiếng Anh dùng luôn bản tiếng Việt.
   - **Link bài đăng**: mở bài trên Facebook → bấm vào giờ đăng (hoặc **⋯ → Sao chép liên kết**) → dán vào.
3. **Xem trước**: mở trang chính với bản nháp đang sửa (chỉ trên trình duyệt này).
4. **Lưu lên GitHub**: commit `data.json` mới. Trang thật cập nhật sau khoảng 1 phút.

Không muốn dùng token? Bấm **Tải data.json**, rồi trên GitHub mở repo → **Add file → Upload files** → thả file vào để thay file cũ → Commit.

Thay đổi chưa lưu được giữ tự động trong trình duyệt. Có thể bấm **Bỏ thay đổi** để quay về bản trên web.

## Ghi chú

- Ai cũng mở được `admin.html`, nhưng không có token của bạn thì không ai lưu được gì lên repo. Trang này cũng đã được đặt `noindex` để Google không đưa vào kết quả tìm kiếm.
- Đổi ảnh đại diện: tab **Hồ sơ** → **Tải ảnh mới lên GitHub**, rồi bấm **Lưu lên GitHub**. Ảnh nên tách nền, khổ dọc 4:5.
