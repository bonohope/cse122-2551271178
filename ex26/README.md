# ex26 – Form đăng ký CLB Lập trình Web

![Demo](screenshots/demo.png)

## Description

Biểu mẫu đăng ký Câu lạc bộ Lập trình Web. Bài 26 môn CSE122.

- Thẻ `.club-card` rộng tối đa 720px, tiêu đề nền xanh lá.
- Lưới `row g-5` + `md:col-6`: họ tên, mã sinh viên, email, lớp; kỹ năng (radio), mục tiêu (textarea), cam kết (checkbox).
- `data-bs-validate`: ô bắt buộc bị tô viền đỏ sau khi người dùng đã tương tác.
- Form có `novalidate` nên mọi lần gửi đều đi qua JavaScript: chặn tải lại trang, cắt khoảng trắng thừa, kiểm tra bằng `checkValidity()`.
- Hợp lệ thì hiện thông báo thành công; sửa một ô hoặc bấm **Nhập lại** thì ẩn thông báo.
- Mã sinh viên phải đủ 10 chữ số (`pattern="[0-9]{10}"`).
- Tự chuyển sang giao diện tối theo cài đặt của máy (`prefers-color-scheme: dark`).

## Công nghệ

- Bootstrap 6.0.0-alpha.2 (nạp từ CDN jsDelivr, JavaScript dạng module; cần có mạng khi mở trang)
- Thành phần: card, form-field, radio, check, alert
- CSS3: biến CSS, Flexbox, media query
- JavaScript: `submit`, `reset`, `input`, `FormData`, `checkValidity`, `reportValidity`, `classList`

## Cấu trúc thư mục

```
ex26/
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
2. Mở thư mục `ex26/` bằng VS Code.

## Usage

- Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
  hoặc chạy `npm run ex26` ở thư mục gốc.
- Điền form rồi bấm **Đăng ký ngay**; bấm **Nhập lại** để xóa form và ẩn thông báo.
- **Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex26/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)

## License

Mã nguồn dùng cho mục đích học tập – môn CSE122. Hình ảnh thuộc về tác giả gốc.
