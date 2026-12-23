# Bài 26 – Biểu mẫu đăng ký Câu lạc bộ Lập trình Web

## Mục tiêu

Xây dựng biểu mẫu đăng ký thành viên câu lạc bộ, kết hợp các loại trường HTML, kiểm tra dữ liệu bằng Constraint Validation API và thông báo kết quả bằng JavaScript.

## Cấu trúc thư mục

```text
ex26/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Trường thông tin

- Họ và tên, mã sinh viên, email và lớp.
- Chọn một kỹ năng yêu thích: HTML5/CSS3, JavaScript hoặc Bootstrap 6.
- Mục tiêu tham gia và xác nhận cam kết dự các buổi sinh hoạt.
- Nút “Đăng ký ngay” và “Nhập lại”.

Các trường bắt buộc và định dạng email được kiểm tra bằng thuộc tính HTML `required`, `type="email"` cùng `form.checkValidity()`/`form.reportValidity()`. Khi hợp lệ, trang hiển thị thông tin đăng ký trong vùng thông báo có `aria-live`; khi nhấn “Nhập lại”, nội dung thông báo được xóa sau khi trình duyệt khôi phục giá trị mặc định.

## Tệp và kỹ thuật

- `index.html`: cấu trúc form, label gắn với từng trường, radio cùng nhóm, checkbox cam kết và vùng thông báo kết quả.
- `css/style.css`: kiểu thẻ form, điều khiển nhập, trạng thái focus/lỗi và bố cục responsive.
- `js/script.js`: xử lý gửi form hợp lệ và đặt lại form.
- Bootstrap 6.0.0-alpha.2 được tải từ CDN; không cần ảnh hoặc backend.

## Chạy trang

Mở `index.html` trong trình duyệt hoặc chạy máy chủ tĩnh tại thư mục gốc repository:

```powershell
python -m http.server 8000
```

Truy cập `http://localhost:8000/ex26/`. Cần Internet để tải Bootstrap từ jsDelivr.

## Kiểm tra thủ công

1. Gửi form khi để trống trường bắt buộc hoặc nhập email không hợp lệ; trình duyệt phải báo lỗi và không hiện thông báo đăng ký thành công.
2. Điền thông tin hợp lệ, chọn lớp/kỹ năng và gửi; nội dung kết quả phải hiển thị đúng.
3. Bấm “Nhập lại”; các trường trở về mặc định và thông báo kết quả biến mất.
4. Thu nhỏ viewport để kiểm tra form xếp một cột và các nút vẫn dễ thao tác.

## Phạm vi

Form chỉ minh họa kiểm tra dữ liệu và phản hồi trên giao diện. Thông tin không được gửi hoặc lưu lên máy chủ.
