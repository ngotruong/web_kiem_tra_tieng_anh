# Hướng dẫn sử dụng Web làm bài trực tuyến (`web_lam_bai/`)

## 1. Mở xem & làm thử ngay trên máy tính (không cần gõ lệnh)
- Chỉ cần **nháy đúp chuột vào file `index.html`** trong thư mục `web_lam_bai/` là mở được ngay bằng Chrome/Edge (đã nạp sẵn đủ 3 đề Unit 4–5–6).

## 2. Cập nhật đề mới lên web (0 tốn token AI)
- **Cách 1 (dễ nhất):** Nháy đúp vào file `cap_nhat_de_web.bat` ngay trong thư mục `web_lam_bai/`.
- **Cách 2 (chạy lệnh PowerShell):** Mở terminal đúng thư mục dự án rồi chạy:
```powershell
cd "c:\Users\ngo35.RIYU\Downloads\XNXX_1\part5\kho-de-tieng-anh\kho-de-tieng-anh"
python scripts/xuat_web_de.py
```

## 3. Đưa lên mạng miễn phí cho học sinh làm bài
- Vào **https://app.netlify.com/drop** (hoặc Cloudflare Pages), kéo thả cả thư mục `web_lam_bai/` vào → nhận ngay đường link gửi cho học sinh.
- **Thu bài về Google Sheets tự động:** Làm theo 4 bước ghi ở đầu file `google_apps_script.js` rồi dán URL vào biến `APPS_SCRIPT_URL` trong `index.html`.
- Nếu chưa gắn Google Sheets, học sinh vẫn bấm **"Sao chép kết quả gửi Zalo / Messenger"** hoặc **"Tải phiếu bài làm (.txt)"** để gửi cho bạn ngay lập tức.
