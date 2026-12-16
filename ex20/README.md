# ex20 – Hiệu ứng ảnh với CSS Filter

![Demo](screenshots/demo.png)

## Description

Ảnh hoa hồng kèm dòng chữ “Special For You” và thanh **13 nút** áp hiệu ứng bằng CSS3
`filter` / `transform`. Bài 20 môn CSE122.

| Nút | CSS áp dụng |
|-----|-------------|
| Gray (mặc định) | `filter: grayscale(1)` |
| Xray | `filter: grayscale(1) invert(1)` |
| Invert | `filter: invert(1)` |
| FlipH / FlipV | `transform: scaleX(-1)` / `scaleY(-1)` |
| Glow / Shadow / Bold Shadow / DropShadow | các biến thể `drop-shadow(...)` |
| Blur | `filter: blur(3px)` |
| Wave | bộ lọc SVG `feTurbulence` + `feDisplacementMap` (gợn sóng chuyển động) |
| Mask | `mask-image: radial-gradient(...)`, thu dần bằng `@keyframes` |
| Alpha | `filter: opacity(0.4)` |

- Nền trang tối, khung ảnh nền `#1c2226` bo góc 12px; dòng chữ gradient vàng gold, in nghiêng.
- Nút nền `#232b30`; nút đang chọn tô `#0d6efd` (dùng `aria-pressed="true"`).
- Bấm nút: JavaScript gỡ lớp `hu-*` cũ, gắn lớp mới; ảnh chuyển mượt nhờ `transition`.
  Dòng dưới cùng hiện câu lệnh CSS của hiệu ứng đang dùng.

## Công nghệ

- HTML5: `header`, `section`, `footer`, `button`, `aria-pressed`, `aria-controls`, SVG `filter`
- CSS3: `filter`, `transform`, `mask-image`, `background-clip: text`, `transition`
- JavaScript: arrow function, template literal, event delegation, `classList`, `dataset`

## Ghi chú tương thích

- Nút Wave cần trình duyệt hỗ trợ bộ lọc SVG, nút Mask cần `mask-image`: dùng bản mới của
  Chrome, Edge hoặc Firefox.
- Nếu máy bật chế độ giảm chuyển động (`prefers-reduced-motion`), sóng của nút Wave đứng yên và ảnh
  đổi hiệu ứng ngay, không chạy `transition`.

## Cấu trúc thư mục

```
ex20/
├── README.md
├── css/style.css
├── images/hoahong.gif
├── index.html
├── js/script.js
└── screenshots/demo.png
```

## Installation

1. Clone repository:
   ```bash
   git clone https://github.com/bonohope/cse122-2551271178.git
   ```
2. Mở thư mục `ex20/` bằng VS Code.

## Usage

- Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
  hoặc chạy `npm run ex20` ở thư mục gốc.
- Bấm một trong 13 nút để áp hiệu ứng; dòng dưới cùng cho biết câu lệnh CSS đang dùng.
- **Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex20/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)

## License

Mã nguồn dùng cho mục đích học tập – môn CSE122. Hình ảnh thuộc về tác giả gốc.
