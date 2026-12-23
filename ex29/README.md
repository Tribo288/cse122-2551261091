# Bài 29 – Bảng dữ liệu sinh viên và phân trang

## Mục tiêu

Trình bày bảng kết quả học tập sinh viên theo phong cách trang quản trị. Bài tập sử dụng bảng responsive, huy hiệu trạng thái và thanh phân trang Bootstrap 6.0.0-alpha.2.

## Cấu trúc thư mục

```text
ex29/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── pagination.js
```

## Giao diện và dữ liệu

- Thẻ nội dung nền trắng trên trang xám nhạt, tiêu đề “Bảng kết quả học tập” và huy hiệu “Học kỳ 2 - 2026”.
- Bảng có sáu cột: số thứ tự, mã sinh viên, họ tên, lớp, điểm trung bình và trạng thái.
- Có năm dòng dữ liệu mẫu. Điểm 4.2 hiển thị trạng thái “Thi lại”; các dòng còn lại hiển thị “Đạt”.
- `table-responsive` cho phép cuộn ngang trên màn hình nhỏ; các dòng được tô xen kẽ, có hiệu ứng hover và căn giữa theo chiều dọc.
- Header dùng `data-bs-theme="dark"`; trạng thái dùng huy hiệu màu dễ phân biệt.

## Phân trang

Thanh điều hướng gồm “Trước”, trang 1–3 và “Sau”. `js/pagination.js` cập nhật mục được chọn, thuộc tính `aria-current`, trạng thái vô hiệu hóa ở hai đầu và thông báo trang qua vùng `aria-live`.

> Phân trang hiện minh họa trạng thái điều khiển giao diện. Bảng chỉ chứa năm bản ghi mẫu nên nội dung các dòng chưa thay đổi theo trang.

## Tệp và kỹ thuật

- `index.html`: bảng có tiêu đề cột `scope="col"`, điều hướng phân trang có nhãn truy cập và vùng thông báo ẩn.
- `css/style.css`: biến màu, bảng responsive, huy hiệu và breakpoint cho tiêu đề trên màn hình nhỏ.
- `js/pagination.js`: quản lý trang hiện tại và xử lý click bằng event delegation.
- Không cần ảnh hoặc dịch vụ dữ liệu ngoài. Bootstrap được tải qua CDN.

## Chạy trang

Mở `index.html` trong trình duyệt hoặc chạy máy chủ tĩnh tại thư mục gốc repository:

```powershell
python -m http.server 8000
```

Truy cập `http://localhost:8000/ex29/`. Cần Internet để tải Bootstrap 6 alpha.2 từ jsDelivr.

## Kiểm tra thủ công

1. Bấm các trang 1, 2, 3; trạng thái active và thông báo trang phải cập nhật.
2. Ở trang đầu, nút Trước phải vô hiệu hóa; ở trang cuối, nút Sau phải vô hiệu hóa.
3. Thu nhỏ cửa sổ đến khoảng 375px; bảng phải cuộn ngang thay vì làm vỡ bố cục.
4. Dùng bàn phím để đi qua các liên kết phân trang và xác nhận có thể nhận biết mục hiện tại.
