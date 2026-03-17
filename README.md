# 🕊️ Sự Hài Hòa giữa Đức Tin và Lý Trí - Báo Cáo Nghiên Cứu Chuyên Sâu

![Version](https://img.shields.io/badge/version-1.0.0-burgundy)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-blue)
![Academic](https://img.shields.io/badge/Edition-Academic-gold)

Một ứng dụng web hiện đại được thiết kế để trình bày báo cáo nghiên cứu thần học và triết học Công giáo với trải nghiệm đọc cao cấp, tập trung vào tính thẩm mỹ học thuật và sự tiện dụng tối đa cho học giả.

## 🌟 Tính Năng Nổi Bật

### 🖋️ Trải Nghiệm Đọc Học Thuật Cao Cấp
- **Typography Serif Tinh Tế**: Sử dụng sự kết hợp giữa các font chữ có chân (Literata & Noto Serif) tối ưu cho việc đọc văn bản dài.
- **Hiệu Ứng Vân Giấy (Paper Texture)**: Lớp nền xúc giác mang lại cảm giác của một ấn bản in thực thụ.
- **Chế Độ Tối (Ultra Dark Mode)**: Chế độ nền đen sâu (`#000000`) giúp giảm mỏi mắt và tạo không gian đọc tập trung, chuyên sâu.

### 📚 Hệ Thống Điều Hướng Thông Minh
- **Sticky Table of Contents (TOC)**: Mục lục tự động highlight khi cuộn trang, giúp người đọc luôn biết mình đang ở đâu trong bài nghiên cứu.
- **Mobile Optimized**: Mục lục di động được đặt ở vị trí công thái học (góc dưới bên phải) dễ dàng thao tác bằng một tay.
- **Reading Progress Bar**: Thanh tiến trình mượt mà ở đầu trang cho biết dung lượng nội dung đã khám phá.

### 🔬 Công Cụ Nghiên Cứu
- **Citation System**: Hệ thống chú thích (citation) thông minh với Popover xem nhanh và chuyển hướng ngược về nguồn trích dẫn.
- **Zoomable Data Table**: Bảng so sánh học thuật có khả năng phóng to toàn màn hình để nghiên cứu dữ liệu chi tiết.
- **APA Citation Box**: Tự động tạo định dạng trích dẫn chuẩn APA ở cuối bài để sinh viên và giáo sư dễ dàng tham chiếu.

## 🛠️ Công Nghệ Sử Dụng

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion & CSS Transtions
- **Content Engine**: Custom Text-to-JSON Parser (Xử lý tập dữ liệu thô từ `ductinlytri.txt`)

## 🏗️ Cấu Trúc Thư Mục

```text
├── app/                  # Route và Metadata (Next.js App Router)
│   ├── globals.css      # Hệ thống màu sắc (Burgundy/Navy/Gold) và vân giấy
│   └── layout.tsx       # Cấu trúc nền tảng và SEO
├── components/           # Các thành phần giao diện chính
│   ├── ArticleLayout.tsx # Xương sống của bài báo cáo
│   ├── TableOfContents.tsx # Hệ thống mục lục thông minh
│   ├── ZoomableTable.tsx # Xử lý bảng dữ liệu phức tạp
│   └── CitationPopover.tsx # Hiển thị chú thích nhanh
├── lib/                  # Logic xử lý dữ liệu
│   └── article.ts       # Parser nội dung từ văn bản sang cấu trúc dữ liệu
└── public/               # Tài nguyên tĩnh
```

## 🚀 Khởi Chạy Dự Án

### Cài đặt dependencies:
```bash
npm install
```

### Chế độ phát triển (Development):
```bash
npm run dev
```

### Xây dựng bản sản xuất (Production Build):
```bash
npm run build
npm start
```

## 📖 Dữ Liệu Nội Dung
Toàn bộ nội dung bài báo cáo được quản lý trong tệp `ductinlytri.txt`. Hệ thống Parser sẽ tự động nhận diện:
- Tiêu đề (H1, H2, H3) dựa trên cấu trúc dòng.
- Các đoạn trích dẫn quan trọng (Blockquotes).
- Bảng so sánh (Comparison Tables).
- Danh sách 45 nguồn trích dẫn học thuật ở cuối bài.

---

**Bản Quyền & Phát Hành**: Catholic Academic Press © 2026.
*Thiết kế và phát triển với tâm thế tôn vinh sự giao thoa giữa Tri thức và Đức tin.*
