# ex26 – Form đăng ký CLB Lập trình Web

![Demo](screenshots/demo.png)

## Description

Biểu mẫu đăng ký Câu lạc bộ Lập trình Web. Bài 26 môn CSE122.

- Thẻ `.club-card` rộng tối đa 720px, tiêu đề nền xanh lá.
- Lưới `row g-5` + `md:col-6`: họ tên, mã sinh viên, email, lớp; kỹ năng (radio), mục tiêu (textarea), cam kết (checkbox).
- `data-bs-validate`: ô bắt buộc bị tô viền đỏ sau khi người dùng đã tương tác.
- JavaScript chặn tải lại trang, kiểm tra bằng `checkValidity()`, hợp lệ thì hiện thông báo thành công; bấm **Nhập lại** thì ẩn thông báo.

## Công nghệ

- Bootstrap 6.0.0-alpha.2 (nạp từ CDN jsDelivr, JavaScript dạng module; cần có mạng khi mở trang)
- Thành phần: card, form-field, radio, check, alert
- JavaScript: `submit`, `reset`, `FormData`, `checkValidity`, `classList`

## Cấu trúc thư mục

```
ex26/
├── README.md
├── css/style.css
├── index.html
├── js/script.js
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/bonohope/cse122-2551271178.git
   ```
2. Mở thư mục `ex26/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex26` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex26/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)
