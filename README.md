# Lẩu Nướng 379 — Website Giới Thiệu Món Ăn & Quản Lý Ảnh

Website chính thức cho nhà hàng **Lẩu Nướng 379** (Thôn Đông Kinh, Xã Bắc Đông Hưng, Hưng Yên).

## Tính năng
- **Trang khách hàng (`/`)**: Hero banner, thực đơn lọc theo danh mục (Nướng Bơ & Than Hoa, Lẩu & Hải Sản, Combo & Cỗ Bàn, Đồ Uống), thư viện ảnh thực tế có phóng to, bản đồ Google Maps và nút gọi đặt bàn (`0389 247 121`).
- **Trang quản trị (`/admin`)**: Đăng nhập bằng mã PIN (mặc định `379379`), thêm/sửa/xóa món ăn, bật/tắt trạng thái còn món, **tải ảnh trực tiếp từ điện thoại/máy tính** (tự động nén ảnh nhẹ).

## Kích hoạt lưu ảnh Cloud miễn phí với Supabase (3 bước)
1. Tạo 1 project miễn phí tại https://supabase.com.
2. Vào **SQL Editor** → dán toàn bộ nội dung file `supabase/schema.sql` rồi bấm **Run**.
3. Copy `Project URL` và `anon public key` (trong *Project Settings → API*) dán vào Environment Variables trên Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_ADMIN_PIN` (đổi mã PIN riêng của bạn)
4. Redeploy là mọi ảnh bạn tải lên ở `/admin` sẽ lưu thật trên Cloud và hiển thị cho mọi khách hàng ngay lập tức!
