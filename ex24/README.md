# ex24 – Bảng giá dịch vụ 3 gói

![Demo](screenshots/demo.png)

## Description

Bảng giá khoá học gồm 3 gói Starter, Pro và Team, viết bằng CSS thuần. Bài 24 môn CSE122.

- Lưới 3 cột `repeat(3, 1fr)`, ba thẻ cao bằng nhau, nút nằm thẳng hàng ở đáy (`flex: 1` trên danh sách quyền lợi).
- Gói Pro (`.plan.hot`): viền `2px solid #4f46e5`, nhấc lên `translateY(-10px)`, bóng `rgba(79, 70, 229, 0.22)`.
- Màn hình ≤ 768px: 1 cột, bỏ `translateY` của gói Pro.
- Nền trang chuyển sắc nhạt `#eef2ff → #f8fafc`.
- Mỗi thẻ có tên gói qua `aria-labelledby`, mỗi nút có `aria-label` ghi rõ gói, giúp trình đọc màn hình phân biệt.
- Tự chuyển sang giao diện tối theo cài đặt của máy (`prefers-color-scheme: dark`).

## Công nghệ

- HTML5: `header`, `main`, `article`, `ul`, `aria-labelledby`, `aria-label`
- CSS3: Grid, Flexbox, biến CSS, `linear-gradient`, `transform`, `transition`, media query

## Cấu trúc thư mục

```
ex24/
├── README.md
├── css/style.css
├── index.html
└── screenshots/demo.png
```

## Installation

1. Clone repository:
   ```bash
   git clone https://github.com/bonohope/cse122-2551271178.git
   ```
2. Mở thư mục `ex24/` bằng VS Code.

## Usage

- Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
  hoặc chạy `npm run ex24` ở thư mục gốc.
- Thu hẹp cửa sổ dưới 768px để thấy ba gói xếp thành 1 cột.
- **Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex24/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)

## License

Mã nguồn dùng cho mục đích học tập – môn CSE122.
