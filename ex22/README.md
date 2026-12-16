# ex22 – Chế độ Sáng / Tối

![Demo](screenshots/demo.png)

## Description

Trang có **nút gạt** chuyển giao diện Sáng/Tối. Mọi màu khai báo bằng biến CSS trong `:root`;
chế độ tối ghi đè bằng class `.toi` trên `<body>`. Bài 22 môn CSE122.

- Biến màu: `--nen`, `--chu`, `--the`, `--vien`, `--nhan`… Chế độ tối: nền `#0f172a`,
  chữ `#e2e8f0`, nhấn `#60a5fa`; chế độ sáng: nền `#ffffff`, thẻ `#f1f5f9`, nhấn `#2563eb`.
- Thẻ thông tin nền `var(--the)`, viền `var(--vien)`, bo góc 10px.
- Nút gạt `.cong-gat` 64×32px nền `var(--nhan)`, là `button role="switch"` với `aria-checked`, có nhãn
  “Chế độ tối” bên cạnh nối bằng `aria-labelledby`; JavaScript dùng
  `classList.toggle("toi")` trên `<body>`.
- `transition: background-color .4s, color .4s` cho màu chuyển mượt.
- Sáng tạo thêm: ghi nhớ lựa chọn bằng `localStorage`; lần đầu mở trang theo cài đặt hệ điều
  hành (`prefers-color-scheme`) và tự đổi theo khi người dùng chưa tự gạt nút.

## Công nghệ

- HTML5: `header`, `main`, `article`, `role="switch"`
- CSS3: biến CSS (custom properties), `transition`, `prefers-reduced-motion`
- JavaScript: `classList.toggle`, `localStorage`, `matchMedia`

## Cấu trúc thư mục

```
ex22/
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
2. Mở thư mục `ex22/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex22` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex22/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)
