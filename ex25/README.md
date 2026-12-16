# ex25 – Trang du lịch với Navbar & Grid

![Demo](screenshots/demo.png)

## Description

Trang chủ CSE.TLU Travel giới thiệu 3 điểm đến. Bài 25 môn CSE122.

- Navbar `lg:navbar-expand`: từ 1024px menu nằm ngang, nhỏ hơn thì thu vào nút hamburger và trượt ra dạng drawer.
- Khối Hero nền trắng, bo góc, bóng nhẹ.
- Lưới `row g-7` + `md:col-4`: 3 cột từ 768px, điện thoại 1 cột. Ba thẻ cao bằng nhau, ảnh cao 180px `object-fit: cover`.
- Chân trang nền đen, chữ trắng.
- `css/style.css` khai báo biến trong `:root` (màu nền, chiều cao ảnh); điện thoại thu nhỏ khối Hero.
- Tự chuyển sang giao diện tối theo cài đặt của máy (`prefers-color-scheme: dark`).

## Công nghệ

- Bootstrap 6.0.0-alpha.2 (nạp từ CDN jsDelivr, JavaScript dạng module; cần có mạng khi mở trang)
- Thành phần: navbar, drawer, card, lưới 12 cột
- HTML5: `nav`, `main`, `section`, `article`, `dialog`, `footer`

## Cấu trúc thư mục

```
ex25/
├── README.md
├── css/style.css
├── images/1-vinh-ha-long.jpg
├── images/3-thac-ban-gioc.jpg
├── images/4-fansipan.jpg
├── index.html
└── screenshots/demo.png
```

## Installation

1. Clone repository:
   ```bash
   git clone https://github.com/bonohope/cse122-2551271178.git
   ```
2. Mở thư mục `ex25/` bằng VS Code.

## Usage

- Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
  hoặc chạy `npm run ex25` ở thư mục gốc.
- Thu hẹp cửa sổ dưới 1024px để thấy nút hamburger, bấm vào thì menu trượt ra từ bên phải.
- **Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex25/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)

## License

Mã nguồn dùng cho mục đích học tập – môn CSE122. Hình ảnh thuộc về tác giả gốc.
