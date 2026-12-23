# ITC Platform (Next.js + NestJS + Prisma)

Kiến trúc phát triển lâu dài cho hệ thống **Website Trường Cao đẳng CNTT TP.HCM (ITC)** và **Cổng ĐKHP**.

## Cấu trúc
- `apps/api`: NestJS REST API + Prisma ORM (Auth, Programs, Articles, Students/Grades/Tuition, Diplomas, Admissions)
- `apps/web`: Next.js App Router (TypeScript) — giao diện đồng bộ ITC Website + `/dkhp/*`
- `docker-compose.yml`: PostgreSQL + Redis cho môi trường production/staging

## Chạy nhanh trên máy (Local Dev)
1. Cài dependencies:
   ```cmd
   npm install
   ```
2. Tạo database & seed dữ liệu mẫu từ ITC:
   ```cmd
   npm run db:push
   npm run db:seed
   ```
3. Chạy Backend API (port `4000`) và Frontend Next.js (port `3000`) ở 2 terminal:
   ```cmd
   npm run dev:api
   npm run dev:web
   ```

## Tài khoản & Dữ liệu mẫu
- Sinh viên đăng nhập: `CD26CT1101` / `123456` (hoặc `CD25LG0215` / `123456`)
- Giảng viên đăng nhập: `GV001` / `123456`
- Số hiệu văn bằng mẫu: `CD123456`, `ITC2026001`
