# ex19 – Mũi Né – Huyền bí và quyến rũ

![Demo](screenshots/demo.png)

## Description

Trang giới thiệu địa danh Mũi Né (Phan Thiết, đồi cát, bờ biển Hòn Rơm). Bài 19 môn CSE122.

- Bố cục 2 cột `300px 1fr` bằng CSS Grid: ảnh đồi cát bên trái, bo góc 8px, đổ bóng,
  có chú thích `figcaption`.
- Tiêu đề 28px, chữ `#C9A227` có bóng đổ (`text-shadow`).
- Khối nội dung viền nét đứt `2px dashed #E07B00`, bo góc 8px, chữ căn đều hai bên.
- Các từ **Phan Thiết**, **Hòn Rơm** dùng `strong`, tô đỏ `#C62828`.
- Điện thoại: ảnh nằm trên, chữ bên dưới.
- Tự chuyển sang giao diện tối theo cài đặt của máy (`prefers-color-scheme: dark`).

## Công nghệ

- HTML5: `main`, `figure/figcaption`, `article`, `strong`
- CSS3: Grid, biến CSS, `border: dashed`, `text-shadow`, `box-shadow`, media query

## Cấu trúc thư mục

```
ex19/
├── README.md
├── css/style.css
├── images/muine.jpg
├── index.html
└── screenshots/demo.png
```

## Installation

1. Clone repository:
   ```bash
   git clone https://github.com/bonohope/cse122-2551271178.git
   ```
2. Mở thư mục `ex19/` bằng VS Code.

## Usage

- Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
  hoặc chạy `npm run ex19` ở thư mục gốc.
- Mở trang là xem được ngay; thu hẹp cửa sổ dưới 700px để thấy ảnh chuyển lên trên phần chữ.
- **Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex19/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)

## License

Mã nguồn dùng cho mục đích học tập – môn CSE122. Hình ảnh thuộc về tác giả gốc.
