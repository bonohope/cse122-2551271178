# ex28 – Carousel & Tabs

![Demo](screenshots/demo.png)

## Description

Trang Khám phá điểm đến với trình chiếu ảnh và 3 tab thông tin. Bài 28 môn CSE122.

- Carousel 3 ảnh cao 360px `object-fit: cover`, tự chạy (`data-bs-autoplay`), có nút lùi/tiến và chỉ mục.
- Chú thích ảnh dựng bằng lớp tiện ích, nền đen mờ 50%.
- 3 tab Giới thiệu, Lịch trình, Chi phí dạng `nav-pills`.
- Nội dung rộng tối đa 900px; điện thoại ảnh thấp lại còn 260px.
- `css/style.css` khai báo biến trong `:root`, nền `.bg-1` và căn giữa các nút tab bằng `justify-content`.
- Tự chuyển sang giao diện tối theo cài đặt của máy (`prefers-color-scheme: dark`).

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

## Installation

1. Clone repository:
   ```bash
   git clone https://github.com/bonohope/cse122-2551271178.git
   ```
2. Mở thư mục `ex28/` bằng VS Code.

## Usage

- Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
  hoặc chạy `npm run ex28` ở thư mục gốc.
- Chờ 5 giây ảnh tự chuyển, hoặc bấm mũi tên và chấm chỉ mục; bấm 3 nút bên dưới để đổi nội dung.
- Trang cần có mạng và bật JavaScript: Bootstrap được nạp từ CDN.
- **Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex28/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)

## License

Mã nguồn dùng cho mục đích học tập – môn CSE122. Hình ảnh thuộc về tác giả gốc.
