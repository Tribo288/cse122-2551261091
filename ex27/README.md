# Bài 27 – Trang danh lam thắng cảnh với Card, Dialog và Accordion

## Mục tiêu

Xây dựng trang giới thiệu ba điểm đến du lịch bằng Bootstrap 6.0.0-alpha.2. Bài tập kết hợp lưới responsive, thẻ Card, hộp thoại chi tiết dựa trên phần tử `<dialog>` gốc của trình duyệt và Accordion tạo bằng `<details>`.

## Cấu trúc thư mục

```text
ex27/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Giao diện

- Tiêu đề “Danh lam thắng cảnh” căn giữa trên nền trang sáng.
- Ba Card giới thiệu Hang Sơn Đoòng, Đồng bằng sông Cửu Long và Động Phong Nha.
- Mỗi Card có ảnh cao 175px, mô tả và nút “Chi tiết”; các cột xếp một cột trên điện thoại, hai cột từ breakpoint `sm` và ba cột từ breakpoint `lg`.
- Khối câu hỏi thường gặp gồm “Kinh nghiệm du lịch” (mở sẵn) và “Chi phí dự kiến”.
- Hộp thoại có tiêu đề, thông tin điểm đến và hai nút đóng.

## Cách hoạt động

Ba nút chi tiết dùng `data-bs-toggle="dialog"` và cùng trỏ tới `#md`. Khi Dialog phát sự kiện `show.bs.dialog`, module JavaScript đọc `data-title` và `data-info` trên nút được chọn để cập nhật nội dung. Nội dung được gán bằng `textContent`, không diễn giải chuỗi thành HTML.

Accordion dùng hai phần tử `<details name="ac">`. Hành vi nhóm một mục mở tại một thời điểm dựa trên HTML gốc, không cần JavaScript riêng. Dialog gốc hỗ trợ nền mờ, phím Escape và quản lý tiêu điểm của trình duyệt.

## Tệp và kỹ thuật

- `index.html`: cấu trúc trang, nội dung, thuộc tính truy cập, Bootstrap 6 CDN và module cập nhật Dialog.
- `css/style.css`: chiều cao/cách cắt ảnh, trình bày Accordion và giới hạn kích thước Dialog.
- `images/`: ảnh địa phương, được nạp bằng đường dẫn tương đối để không phụ thuộc dịch vụ ảnh bên ngoài.
- CSS có điều chỉnh nhỏ cho màn hình hẹp và tôn trọng tùy chọn giảm chuyển động của hệ điều hành.

## Chạy trang

Mở `index.html` trong trình duyệt hoặc chạy máy chủ tĩnh tại thư mục gốc repository:

```powershell
python -m http.server 8000
```

Truy cập `http://localhost:8000/ex27/`. Cần Internet để tải Bootstrap 6 alpha.2 từ jsDelivr.

## Kiểm tra thủ công

1. Xem đủ ba Card, ảnh không méo và bố cục chuyển cột khi thu hẹp cửa sổ.
2. Bấm “Chi tiết” ở từng Card; tiêu đề và mô tả trong Dialog phải khớp địa danh đã chọn.
3. Đóng Dialog bằng nút đóng, nút “Đóng” hoặc phím Escape.
4. Mở “Chi phí dự kiến” và xác nhận “Kinh nghiệm du lịch” tự đóng.

## Phạm vi

Thông tin lịch trình và chi phí là nội dung minh họa giao diện; trang chưa tích hợp đặt tour hay dữ liệu từ máy chủ.
