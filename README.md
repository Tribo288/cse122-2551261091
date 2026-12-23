# CSE122 - Bài tập Web TLU

Repository lưu các bài thực hành HTML, CSS và Bootstrap của môn CSE122.

- **Sinh viên:** Đặng Quang Trí
- **Mã sinh viên:** 2551261091

## Cấu trúc dự án

```text
cse122-2551261091/
├── ex01/
├── ex02/
...
├── ex24/
└── ex25/
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        ├── 1-vinh-ha-long.jpg
        ├── 3-thac-ban-gioc.jpg
        └── 4-fansipan.jpg
```

Mỗi bài được đặt trong thư mục `exNN` và sử dụng đường dẫn tương đối. Tên thư mục, tệp và tài nguyên dùng chữ thường, không dấu và không có khoảng trắng.

## Bài 25 - Trang du lịch với Navbar & Grid

Trang giới thiệu ba điểm đến của CSE.TLU Travel, được xây dựng bằng Bootstrap 6.0.0-alpha.2.

### Chức năng và thành phần

- Thanh điều hướng xanh với thương hiệu `CSE.TLU Travel`.
- Menu ngang khi màn hình rộng từ 1024px (`lg:navbar-expand`).
- Nút hamburger và drawer menu từ bên phải trên màn hình nhỏ.
- Khối Hero với tiêu đề và mô tả.
- Lưới 12 cột: ba cột bằng nhau từ màn hình `md` trở lên và xếp chồng trên màn hình nhỏ.
- Ba thẻ địa danh có chiều cao đồng đều, ảnh đồng chiều và nút xem thêm.
- Chân trang nền đen, chữ trắng.
- Giao diện hỗ trợ tiếng Việt với thuộc tính `lang="vi"` và meta viewport.

### Tệp chính

- [`ex25/index.html`](ex25/index.html): cấu trúc trang, navbar/drawer, Hero, danh sách địa danh và footer.
- [`ex25/css/style.css`](ex25/css/style.css): đặt chiều cao ảnh và cắt ảnh đồng nhất.
- [`ex25/images/`](ex25/images): ba hình ảnh cho Vịnh Hạ Long, Thác Bản Giốc và Đỉnh Fansipan.

### Chạy trang

1. Mở trực tiếp [`ex25/index.html`](ex25/index.html) bằng trình duyệt.
2. Hoặc chạy server tĩnh tại thư mục gốc:

```powershell
python -m http.server 8000
```

3. Truy cập `http://localhost:8000/ex25/`.

Trang cần kết nối internet để tải Bootstrap CSS và JavaScript từ CDN. JavaScript Bootstrap được nạp bằng `type="module"` để các tương tác drawer hoạt động.

### Kiểm tra nhanh

- Tại màn hình rộng 1280px, menu hiển thị ngang và nút hamburger bị ẩn.
- Tại màn hình dưới 1024px, nút hamburger hiển thị và bấm vào sẽ mở drawer từ bên phải.
- Tại màn hình từ 768px, ba thẻ được chia đều trên lưới 12 cột.
- Tại màn hình nhỏ hơn 768px, các thẻ xếp chồng theo chiều dọc.
- Ba ảnh luôn có chiều cao 180px và được cắt vừa khung bằng `object-fit: cover`.

## Bài 26–30

Các bài tiếp theo được tổ chức cùng quy ước thư mục `exNN`, dùng Bootstrap 6.0.0-alpha.2 và có README riêng mô tả cấu trúc, chức năng, cách chạy và kiểm tra:

| Bài | Nội dung | Thư mục |
|---|---|---|
| 26 | Biểu mẫu đăng ký CLB với kiểm tra dữ liệu | [`ex26/`](ex26/), [README](ex26/README.md) |
| 27 | Card địa danh, Dialog chi tiết và Accordion câu hỏi thường gặp | [`ex27/`](ex27/), [README](ex27/README.md) |
| 28 | Carousel ảnh điểm đến và Tabs giới thiệu hành trình | [`ex28/`](ex28/), [README](ex28/README.md) |
| 29 | Bảng kết quả sinh viên responsive và phân trang | [`ex29/`](ex29/), [README](ex29/README.md) |
| 30 | Admin Dashboard với sidebar, KPI, progress và tiến độ chương | [`ex30/`](ex30/), [README](ex30/README.md) |

Mở `index.html` trong thư mục bài tương ứng, hoặc chạy `python -m http.server 8000` ở thư mục gốc rồi truy cập `http://localhost:8000/exNN/`. Các trang cần Internet để tải Bootstrap từ CDN; hình ảnh bài 27 và 28 được lưu cục bộ trong từng thư mục `images/`.
