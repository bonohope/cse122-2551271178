# ex21 – Bố cục trang 4 vùng

![Demo](screenshots/demo.png)

## Description

Trang “Hệ thống bài tập Lập trình Web” chia **4 vùng** bằng CSS Grid, không dùng bảng để dàn
trang. Bài 21 môn CSE122.

| Vùng | Thẻ | Định dạng |
|------|-----|-----------|
| Banner | `header` | nền `#C62828` và ảnh nền, logo, chữ trắng |
| Menu dọc | `nav` | gradient `#C62828 → #8E0000`, cột trái 200px |
| Nội dung | `main` | nền `#FFFFFF`, hộp menu con nền `#FFE082` bo góc, khung nội dung viền `#e0e0e0` |
| Quảng cáo | `aside` | cột phải 160px, 2 ảnh xếp dọc |

- Lưới khai báo bằng `grid-template-areas`, mỗi vùng nhận chỗ bằng `grid-area`.
- Màn hình ≤ 1100px: ẩn ảnh nền banner để chữ không đè lên tiêu đề.
- Màn hình ≤ 900px: quảng cáo xuống dưới nội dung. Màn hình ≤ 600px: gộp về **1 cột**.
- Mục menu đang mở được đánh dấu bằng `aria-current="page"`.
- Tự chuyển sang giao diện tối theo cài đặt của máy (`prefers-color-scheme: dark`).

## Công nghệ

- HTML5: `header`, `nav`, `main`, `aside`, `aria-label`, `aria-current`
- CSS3: Grid (`grid-template-areas`), Flexbox, biến CSS, `linear-gradient`, media query

## Cấu trúc thư mục

```
ex21/
├── README.md
├── css/style.css
├── images/LogoTT.gif
├── images/Nen_banner.jpg
├── images/Qcao01.gif
├── images/Qcao02.gif
├── index.html
└── screenshots/demo.png
```

## Installation

1. Clone repository:
   ```bash
   git clone https://github.com/bonohope/cse122-2551271178.git
   ```
2. Mở thư mục `ex21/` bằng VS Code.

## Usage

- Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
  hoặc chạy `npm run ex21` ở thư mục gốc.
- Thu hẹp cửa sổ dưới 900px rồi dưới 600px để thấy các vùng đổi chỗ.
- **Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex21/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)

## License

Mã nguồn dùng cho mục đích học tập – môn CSE122. Hình ảnh thuộc về tác giả gốc.
