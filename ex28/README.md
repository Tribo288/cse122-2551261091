# Bài 28 – Trình chiếu ảnh Carousel và Tabs

## Mục tiêu

Thiết kế trang giới thiệu hành trình du lịch có trình chiếu ba ảnh điểm đến và ba tab nội dung. Bài tập thực hành Carousel, các nút điều khiển/indicator, Nav Pills và Tab Content với Bootstrap 6.0.0-alpha.2.

## Cấu trúc thư mục

```text
ex28/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    └── 3-thac-ban-gioc.jpg
```

## Giao diện và nội dung

- Vùng nội dung rộng tối đa 900px, tiêu đề “Khám phá điểm đến”.
- Carousel có ba ảnh: Vịnh Hạ Long, Hang Sơn Đoòng và Thác Bản Giốc. Mỗi ảnh cao 360px trên màn hình lớn, được cắt bằng `object-fit: cover` và có chú thích tương phản đặt trên ảnh.
- Nút trước/sau và ba indicator cho phép chọn slide; `data-bs-autoplay="true"` bật tự chạy theo API của Bootstrap 6.
- Ba tab “Giới thiệu”, “Lịch trình” và “Chi phí” hiển thị thông tin tương ứng mà không rời trang.
- Trên màn hình hẹp, ảnh, chú thích và vùng nội dung tab được thu gọn để phù hợp chiều rộng.

## Tệp và kỹ thuật

- `index.html`: cấu trúc Carousel, controls, tablist/tabpanel có liên kết ARIA và nội dung tiếng Việt.
- `css/style.css`: chiều rộng trang, ảnh, lớp chú thích phủ, indicator và điều chỉnh responsive.
- `images/`: ba ảnh được lưu cục bộ và tham chiếu bằng đường dẫn tương đối.
- Bootstrap CSS và JavaScript được nạp từ CDN; JavaScript dùng `type="module"` theo yêu cầu của Bootstrap 6.

## Chạy trang

Mở `index.html` trực tiếp hoặc khởi chạy máy chủ tĩnh từ thư mục gốc repository:

```powershell
python -m http.server 8000
```

Truy cập `http://localhost:8000/ex28/`. Cần kết nối Internet để tải Bootstrap từ jsDelivr.

## Kiểm tra thủ công

1. Chuyển lần lượt bằng nút Trước/Tiếp và chọn từng indicator; ảnh, tiêu đề và mô tả phải khớp.
2. Chọn ba tab và xác nhận đúng phần nội dung được hiển thị.
3. Thu nhỏ viewport để kiểm tra ảnh vẫn vừa khung, chú thích dễ đọc và tabs không tràn ngang.
4. Bật tùy chọn giảm chuyển động của hệ điều hành để kiểm tra trải nghiệm chuyển cảnh phù hợp.

## Phạm vi

Lịch trình và giá tour là dữ liệu tĩnh minh họa. Trang không có biểu mẫu đặt tour hay thanh toán.
