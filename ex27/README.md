# ex27 – Card, Dialog & Accordion

![Demo](screenshots/demo.png)

## Description

Trang Danh lam thắng cảnh với 3 địa danh. Bài 27 môn CSE122.

- Lưới `sm:col-6 lg:col-4`: 1 cột trên điện thoại, 2 cột từ 576px, 3 cột từ 1024px. Ảnh cao 175px.
- Nút **Chi tiết** mở một hộp thoại `<dialog>` dùng chung; nội dung lấy từ `data-title` và `data-info` của nút vừa bấm.
- Accordion dùng thẻ `<details name="ac">`: mở mục này thì mục kia tự đóng, không cần JavaScript.

## Công nghệ

- Bootstrap 6.0.0-alpha.2 (nạp từ CDN jsDelivr, JavaScript dạng module; cần có mạng khi mở trang)
- Thành phần: card, dialog, accordion
- JavaScript: sự kiện `show.bs.dialog`, `event.relatedTarget`, `dataset`

## Cấu trúc thư mục

```
ex27/
├── README.md
├── css/style.css
├── images/2-son-doong.jpg
├── images/5-mekong.jpg
├── images/6-phong-nha.jpg
├── index.html
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/bonohope/cse122-2551271178.git
   ```
2. Mở thư mục `ex27/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex27` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex27/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)
