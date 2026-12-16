# ex30 – Bảng điều khiển quản trị

![Demo](screenshots/demo.png)

## Description

Bảng điều khiển CSE.TLU Admin. Bài 30 môn CSE122.

- Khung `row g-0 min-vh-100`: sidebar rộng 230px, nội dung tự giãn phần còn lại.
- 4 thẻ thống kê `md:col-3`, mỗi thẻ có thanh tiến độ cao 6px.
- Danh sách tiến độ theo chương dạng `list-group-flush` với huy hiệu màu.
- Điện thoại: sidebar nằm trên, mỗi thẻ chiếm một hàng.
- Menu sidebar đổi nền khi rê chuột và có viền rõ khi chọn bằng phím Tab.
- Tự chuyển sang giao diện tối theo cài đặt của máy (`prefers-color-scheme: dark`).

## Công nghệ

- Bootstrap 6.0.0-alpha.2 (nạp từ CDN jsDelivr, JavaScript dạng module; cần có mạng khi mở trang)
- Thành phần: nav, card, progress, list-group, badge

## Cấu trúc thư mục

```
ex30/
├── README.md
├── css/style.css
├── index.html
├── screenshots/demo.png
└── screenshots/mobile.png
```

## Installation

1. Clone repository:
   ```bash
   git clone https://github.com/bonohope/cse122-2551271178.git
   ```
2. Mở thư mục `ex30/` bằng VS Code.

## Usage

- Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
  hoặc chạy `npm run ex30` ở thư mục gốc.
- Thu hẹp cửa sổ dưới 768px để xem bản điện thoại:

  ![Bản điện thoại của trang](screenshots/mobile.png)
- **Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex30/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)

## License

Mã nguồn dùng cho mục đích học tập – môn CSE122. Hình ảnh thuộc về tác giả gốc.
