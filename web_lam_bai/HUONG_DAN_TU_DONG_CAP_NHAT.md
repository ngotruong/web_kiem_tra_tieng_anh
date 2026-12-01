# Hướng dẫn tự động cập nhật Web lên Netlify (Không cần kéo thả lại mỗi lần sửa)

> **Lưu ý nhanh:** Hiện tại nếu bạn chỉ dùng **1 lần Netlify Drop**, mỗi khi sửa `cau_hinh_de.json` (đổi giờ mở/đóng hoặc thêm đề), bạn có thể nối **GitHub + Netlify** 1 lần duy nhất để sau này web tự cập nhật.

---

## Phần A: Kết nối GitHub với Netlify (chỉ làm 1 lần duy nhất — KHÔNG cần gõ lệnh)

### Bước 1: Đưa thư mục `web_lam_bai` lên GitHub
1. Truy cập **https://github.com** và đăng nhập (hoặc tạo tài khoản miễn phí).
2. Bấm dấu **`+`** ở góc trên bên phải → chọn **New repository**.
3. Đặt tên kho (ví dụ: `web-kiem-tra-tieng-anh`) → chọn **Public** (hoặc Private) → bấm **Create repository**.
4. Ở trang vừa tạo, bấm dòng chữ **uploading an existing file**.
5. Mở thư mục `web_lam_bai` trên máy tính, kéo thả toàn bộ các file bên trong (`index.html`, `cau_hinh_de.json`, thư mục `data`, ...) vào khung GitHub → kéo xuống dưới bấm nút xanh **Commit changes**.

### Bước 2: Nối kho GitHub vào Netlify
1. Truy cập **https://app.netlify.com** và đăng nhập.
2. Bấm **Add new site** → chọn **Import an existing project**.
3. Chọn **Deploy with GitHub** → bấm cấp quyền cho Netlify xem kho GitHub của bạn.
4. Chọn đúng kho `web-kiem-tra-tieng-anh` vừa tạo → giữ nguyên mặc định → bấm **Deploy site**.
5. Chờ 15 giây, Netlify sẽ cấp cho bạn 1 đường link cố định (dạng `https://ten-web.netlify.app`) để gửi học sinh.

---

## Phần B: Sau này mỗi khi muốn đổi giờ đóng/mở hoặc thêm đề mới
1. Trên máy tính: sửa file `cau_hinh_de.json` (giờ `mo_tu`, `dong_luc`, `ma_truy_cap`) rồi nháy đúp **`cap_nhat_de_web.bat`**.
2. Mở lại trang kho `web-kiem-tra-tieng-anh` trên **GitHub.com** → bấm **Add file** → **Upload files** → kéo 2 file mới trong `web_lam_bai/data/` (`de_thi.json` và `de_thi.js`) thả vào → bấm **Commit changes**.
3. **Xong!** Trong vòng 10–15 giây, **Netlify tự động cập nhật web mới** trên đúng đường link cũ, bạn không cần mở Netlify nữa.

---

## Mẹo nâng cao (nếu muốn đổi giờ mà KHÔNG cần đụng cả GitHub lẫn Netlify)
Khi bạn đã kết nối Google Sheets (`google_apps_script.js`), chỉ cần báo tôi mở thêm 1 tab **"Cấu hình giờ & Mã đề"** ngay trong Google Sheet đó — lúc đó bạn chỉ cần gõ giờ mở/đóng trực tiếp vào ô Excel/Google Sheet là web tự nhận ngay lập tức.
