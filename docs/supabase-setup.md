# Cấu hình Supabase cho website Kỹ nghệ Gỗ và Nội thất

Website hiện có 2 chế độ lưu dữ liệu:

- Không có biến môi trường Supabase: lưu local vào `content/content-store.json`.
- Có biến môi trường Supabase: tự đọc/ghi vào Supabase Database.

## 1. Tạo project Supabase

1. Tạo project trên Supabase.
2. Mở `Project Settings > API`.
3. Lấy:
   - Project URL
   - anon/public key
   - service_role key

Không đưa `SUPABASE_SERVICE_ROLE_KEY` lên client hoặc đặt tên `NEXT_PUBLIC_`.

## 2. Tạo bảng

Vào `SQL Editor` trong Supabase và chạy toàn bộ nội dung file:

```text
supabase/schema.sql
```

File này tạo:

- `posts`: bài viết, workshop, seminar, hoạt động.
- `student_projects`: sản phẩm sinh viên.
- `admission_leads`: thông tin đăng ký tư vấn tuyển sinh.
- RLS policy đọc bài published, đọc sản phẩm, và gửi lead tuyển sinh.

## 3. Tạo `.env.local`

Tạo file `.env.local` ở gốc project:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

Sau đó restart dev server:

```bash
npm run dev
```

## 4. Kiểm tra

- Mở `/quan-tri`.
- Nếu cấu hình đúng, phần Content store sẽ hiện `Supabase Database`.
- Thêm một bài viết.
- Kiểm tra bài mới ở `/hoat-dong`.
- Thêm một sản phẩm.
- Kiểm tra sản phẩm mới ở `/san-pham-sinh-vien`.
- Gửi form ở `/tuyen-sinh`, kiểm tra bảng `admission_leads`.

## 5. Bước tiếp theo

Hiện ảnh đang nhập bằng URL. Để upload ảnh trực tiếp từ máy, bước tiếp theo là:

- Tạo Supabase Storage bucket, ví dụ `media`.
- Thêm API upload ảnh server-side.
- Thay trường URL ảnh trong `/quan-tri` bằng input file.
- Lưu public URL vào `posts.image` hoặc `student_projects.image`.
