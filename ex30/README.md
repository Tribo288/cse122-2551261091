# Bài 30 – Bảng điều khiển quản trị Admin Dashboard

## Mục tiêu

Tạo bảng điều khiển toàn màn hình cho học phần Web CSE.TLU. Bài tổng hợp bố cục sidebar/main, các thẻ thống kê, thanh tiến độ, badge và danh sách chương với Bootstrap 6.0.0-alpha.2.

## Cấu trúc thư mục

```text
ex30/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── dashboard.js
```

## Bố cục và dữ liệu

- Khung `.container-fluid` cao tối thiểu bằng viewport, gồm sidebar rộng 230px và vùng nội dung chính.
- Sidebar “CSE.TLU Admin” có các mục Tổng quan, Sinh viên, Bài tập và Báo cáo; mục đang chọn được đánh dấu.
- Tiêu đề trang “Bảng điều khiển học phần Web” và nút “+ Thêm bài tập”.
- Bốn thẻ KPI: 128 sinh viên (80%), 96 đã nộp (75%), 32 chưa nộp (25%) và điểm trung bình 7.8 (78%). Mỗi thanh tiến độ có tên truy cập và các giá trị ARIA.
- Danh sách tiến độ bốn chương có trạng thái hoàn thành/đang học/mới mở.
- Ở màn hình nhỏ sidebar chuyển thành thanh điều hướng ngang; các thẻ thống kê xuống dòng.

## Tương tác

`js/dashboard.js` cập nhật mục menu đang hoạt động khi người dùng chọn liên kết. Nút “+ Thêm bài tập” hiển thị thông báo trạng thái qua vùng `aria-live`; đây là minh họa giao diện, không tạo hay lưu bài tập.

## Tệp và kỹ thuật

- `index.html`: cấu trúc landmark, sidebar, KPI, progress bar và danh sách chương.
- `css/style.css`: bảng màu, bố cục hai cột, kiểu sidebar, thẻ thống kê và các breakpoint responsive.
- `js/dashboard.js`: xử lý tương tác menu và thông báo nút.
- Không cần ảnh hay backend. Bootstrap CSS/JS được tải từ CDN; JavaScript Bootstrap dùng `type="module"`.

## Chạy trang

Mở `index.html` trong trình duyệt hoặc chạy máy chủ tĩnh từ thư mục gốc repository:

```powershell
python -m http.server 8000
```

Truy cập `http://localhost:8000/ex30/`. Cần Internet để tải Bootstrap 6 alpha.2 từ jsDelivr.

## Kiểm tra thủ công

1. Chọn các liên kết sidebar và xác nhận chỉ mục được chọn có trạng thái active.
2. Bấm “+ Thêm bài tập” và xác nhận thông báo được đọc bởi công nghệ hỗ trợ.
3. Kiểm tra bốn con số, phần trăm và màu sắc progress bar.
4. Thử viewport rộng, dưới 768px và dưới 480px để kiểm tra sidebar, thẻ KPI và danh sách chương.

## Phạm vi

Các chỉ số và tiến độ là dữ liệu tĩnh phục vụ bài thực hành. Dashboard chưa kết nối API, cơ sở dữ liệu hoặc xác thực quản trị.
