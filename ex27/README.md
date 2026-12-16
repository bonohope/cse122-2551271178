# ex27 – Card, Dialog & Accordion

![Demo](screenshots/demo.png)

## Description

Trang Danh lam thắng cảnh với 3 địa danh. Bài 27 môn CSE122.

- Lưới `sm:col-6 lg:col-4`: 1 cột trên điện thoại, 2 cột từ 576px, 3 cột từ 1024px. Ảnh cao 175px.
- Nút **Chi tiết** mở một hộp thoại `<dialog>` dùng chung; nội dung lấy từ `data-title` và `data-info` của nút vừa bấm, lịch trình và giá vé hiện thành hai dòng.
- Accordion dùng thẻ `<details name="ac">`: mở mục này thì mục kia tự đóng, không cần JavaScript. Cả khối nằm trong `section` có tiêu đề “Câu hỏi thường gặp”.
- Tự chuyển sang giao diện tối theo cài đặt của máy (`prefers-color-scheme: dark`).

## Công nghệ

- Bootstrap 6.0.0-alpha.2 (nạp từ CDN jsDelivr, JavaScript dạng module; cần có mạng khi mở trang)
- Thành phần: card, dialog, accordion
- CSS3: biến CSS, Flexbox, `object-fit`
- JavaScript: module, sự kiện `show.bs.dialog`, `event.relatedTarget`, `dataset`

## Cấu trúc thư mục

```
ex27/
├── README.md
├── css/style.css
├── images/2-son-doong.jpg
├── images/5-mekong.jpg
├── images/6-phong-nha.jpg
├── index.html
├── js/script.js
└── screenshots/demo.png
```

## Installation

1. Clone repository:
   ```bash
   git clone https://github.com/bonohope/cse122-2551271178.git
   ```
2. Mở thư mục `ex27/` bằng VS Code.

## Usage

- Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
  hoặc chạy `npm run ex27` ở thư mục gốc.
- Bấm **Chi tiết** để xem lịch trình và giá vé; đóng bằng nút **Đóng**, dấu × hoặc phím Esc.
- **Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex27/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)

## License

Mã nguồn dùng cho mục đích học tập – môn CSE122. Hình ảnh thuộc về tác giả gốc.
