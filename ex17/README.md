# ex17 – Kiểm tra biểu mẫu bằng JavaScript

![Demo](screenshots/demo.png)

## Description

Form đăng ký tài khoản (Họ tên, Email, Mật khẩu, Xác nhận mật khẩu) được kiểm tra bằng
JavaScript trước khi gửi. Bài 17 môn CSE122.

Quy tắc kiểm tra:

| Ô | Điều kiện |
|---|-----------|
| Họ và tên | không để trống, ít nhất 2 ký tự |
| Email | đúng định dạng, kiểm tra bằng biểu thức chính quy `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` |
| Mật khẩu | ít nhất 6 ký tự |
| Xác nhận mật khẩu | khớp với mật khẩu |

- Ô sai: viền `#dc2626`, thông báo đỏ “✗ …” ngay dưới ô. Ô hợp lệ: viền `#16a34a`, “✓ Hợp lệ”.
- Bấm **Đăng ký** khi còn lỗi thì chặn gửi (`preventDefault`) và đưa con trỏ tới ô sai đầu tiên.
- Kiểm tra lại ngay khi rời ô (`blur`) và khi đang gõ sửa lỗi (`input`).
- Thẻ form rộng 560px, nền `#FFFFFF`, viền `#fed7aa`, bo góc 12px; tiêu đề `#c2410c`; nút nền `#c2410c`.
- Tự chuyển sang **giao diện tối** theo cài đặt của máy (`prefers-color-scheme: dark`).

## Công nghệ

- HTML5: `form novalidate`, `label`, `input type="email/password"`, `aria-describedby`, `aria-invalid`
- CSS3: biến CSS, `transition`, `:focus-visible`
- JavaScript: RegExp, sự kiện `submit/blur/input`, `classList.toggle`

## Cấu trúc thư mục

```
ex17/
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
2. Mở thư mục `ex17/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex17` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex17/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)
