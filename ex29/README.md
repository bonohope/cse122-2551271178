# ex29 – Bảng dữ liệu sinh viên & Phân trang

![Demo](screenshots/demo.png)

## Description

Bảng kết quả học tập học kỳ 2 – 2026, mỗi trang 5 sinh viên. Bài 29 môn CSE122.

- Bảng `table-striped table-hover`, đầu bảng nền tối bằng `data-bs-theme="dark"`.
- Huy hiệu trạng thái: xanh là Đạt, vàng là Thi lại.
- `table-responsive`: bảng cuộn ngang trên điện thoại.
- Trang 1 là 5 sinh viên theo đề, viết sẵn trong HTML. Trang 2 và 3 là dữ liệu mẫu thêm để minh họa phân trang.
- Phân trang: `slice()` cắt mảng `SINH_VIEN` theo trang, `map()` dựng lại các dòng của bảng. Nút **Trước** bị khóa ở trang 1, nút **Sau** bị khóa ở trang 3.
- Vùng `aria-live` đọc “Trang 2 trên 3” cho trình đọc màn hình.
- Tự chuyển sang giao diện tối theo cài đặt của máy (`prefers-color-scheme: dark`).

## Công nghệ

- Bootstrap 6.0.0-alpha.2 (nạp từ CDN jsDelivr, JavaScript dạng module; cần có mạng khi mở trang)
- Thành phần: card, table, badge, pagination
- CSS3: biến CSS, Flexbox, media query
- JavaScript: module, `slice`, `map`, template literal, `dataset`, `classList.toggle`, event delegation

## Cấu trúc thư mục

```
ex29/
├── README.md
├── css/style.css
├── index.html
├── js/script.js
└── screenshots/demo.png
```

## Installation

1. Clone repository:
   ```bash
   git clone https://github.com/bonohope/cse122-2551271178.git
   ```
2. Mở thư mục `ex29/` bằng VS Code.

## Usage

- Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
  hoặc chạy `npm run ex29` ở thư mục gốc.
- Bấm số trang, **Trước** hoặc **Sau** để xem nhóm 5 sinh viên tiếp theo.
- **Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex29/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)

## License

Mã nguồn dùng cho mục đích học tập – môn CSE122. Hình ảnh thuộc về tác giả gốc.
