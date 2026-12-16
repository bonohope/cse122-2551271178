# ex18 – Bông điên điển – món ngon mùa nước nổi

![Demo](screenshots/demo.png)

## Description

Trang bài viết “Bông điên điển – món ngon mùa nước nổi” kèm khối “Hương vị miền Nam” liệt kê
7 món đặc sản. Bài 18 môn CSE122 (Chương 3 – CSS3).

- Tiêu đề 2 dòng màu cam `#E65100`: dòng trên 30px in đậm, dòng dưới `0.6em` nét thường.
- Phần bài viết chia **2 cột `2fr 1fr`** bằng CSS Grid: cột trái là 2 đoạn văn, cột phải là ảnh
  bo góc 8px có chú thích.
- Chữ cái đầu đoạn 1 là **drop cap** màu `#E65100`, cỡ `3rem` (`p:first-of-type::first-letter`).
- Khối `aside` “Hương vị miền Nam”: viền `2px solid #2E7D32`, nền `#f4fbf4`, tiêu đề in nghiêng màu
  `#2E7D32`, danh sách 7 món **chia 2 cột** bằng `columns: 2`.
- Điện thoại: ảnh xuống dưới phần chữ, danh sách về 1 cột.
- Tự chuyển sang **giao diện tối** theo cài đặt của máy (`prefers-color-scheme: dark`).

## Công nghệ

- HTML5: `article`, `figure/figcaption`, `aside`, `ul`
- CSS3: `::first-letter`, Grid, `columns`, `break-inside`, media query

## Cấu trúc thư mục

```
ex18/
├── README.md
├── css/style.css
├── images/Diendien.jpg
├── index.html
└── screenshots/demo.png
```

## Installation

1. Clone repository:
   ```bash
   git clone https://github.com/bonohope/cse122-2551271178.git
   ```
2. Mở thư mục `ex18/` bằng VS Code.

## Usage

- Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
  hoặc chạy `npm run ex18` ở thư mục gốc.
- Mở trang là xem được ngay; thu hẹp cửa sổ dưới 600px để thấy ảnh và danh sách chuyển về 1 cột.
- **Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex18/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)

## License

Mã nguồn dùng cho mục đích học tập – môn CSE122. Hình ảnh thuộc về tác giả gốc.
