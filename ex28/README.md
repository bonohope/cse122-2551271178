# ex28 – Carousel & Tabs

![Demo](screenshots/demo.png)

## Description

Trang Khám phá điểm đến với trình chiếu ảnh và 3 tab thông tin. Bài 28 môn CSE122.

- Carousel 3 ảnh cao 360px `object-fit: cover`, tự chạy (`data-bs-autoplay`), có nút lùi/tiến và chỉ mục.
- Chú thích ảnh dựng bằng lớp tiện ích, nền đen mờ 50%.
- 3 tab Giới thiệu, Lịch trình, Chi phí dạng `nav-pills`.
- Nội dung rộng tối đa 900px; điện thoại ảnh thấp lại còn 260px.

## Công nghệ

- Bootstrap 6.0.0-alpha.2 (nạp từ CDN jsDelivr, JavaScript dạng module; cần có mạng khi mở trang)
- Thành phần: carousel, nav-pills, tab-content

## Cấu trúc thư mục

```
ex28/
├── README.md
├── css/style.css
├── images/1-vinh-ha-long.jpg
├── images/2-son-doong.jpg
├── images/3-thac-ban-gioc.jpg
├── index.html
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/bonohope/cse122-2551271178.git
   ```
2. Mở thư mục `ex28/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex28` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex28/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)
