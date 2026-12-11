# Portfolio Cá Nhân — Dark Bento Grid & Glassmorphism

Website giới thiệu bản thân dành cho Lập trình viên / Kỹ sư phần mềm, xây dựng bằng **React + Vite + Tailwind CSS v4 + TypeScript**, hỗ trợ chuyển đổi **Song ngữ Việt - Anh (VI / EN)** tức thì.

## Điểm nổi bật
- **Dark Bento Grid & Glassmorphism**: Bố cục thẻ Bento bất đối xứng kết hợp hiệu ứng spotlight theo vị trí con trỏ chuột.
- **Song ngữ Việt / Anh**: Chuyển đổi toàn bộ nội dung trực tiếp ngay trên thanh điều hướng.
- **Interactive Terminal & Live Clock**: Thẻ terminal tương tác và đồng hồ thời gian thực theo múi giờ địa phương.
- **Case Study Modal**: Xem chi tiết bài toán, giải pháp kiến trúc và chỉ số đạt được cho từng dự án.
- **Tùy biến tập trung tại 1 file**: Chỉ cần sửa `src/data/profileData.ts` để cập nhật tên, giới thiệu, kỹ năng, dự án, kinh nghiệm và liên kết cá nhân.

## Hướng dẫn chạy trên máy

1. Cài đặt dependencies:
   ```bash
   npm install
   ```
   *(Nếu PowerShell báo lỗi ExecutionPolicy với `npm.ps1`, chạy `npm.cmd install`)*

2. Khởi chạy server phát triển:
   ```bash
   npm run dev
   ```

3. Build bản production:
   ```bash
   npm run build
   ```

## Tùy chỉnh thông tin cá nhân
- Chỉnh sửa nội dung văn bản, liên kết mạng xã hội, dự án và kinh nghiệm trong: `src/data/profileData.ts`
- Thay ảnh đại diện và ảnh dự án trong thư mục: `public/images/` (`avatar.jpg`, `project-1.jpg`, `project-2.jpg`, `project-3.jpg`).
