# ex23 – Thư viện ảnh hiệu ứng Hover

![Demo](screenshots/demo.png)

## Description

Lưới 6 ảnh danh thắng; rê chuột lên ảnh thì ảnh **phóng to**, tên địa danh nằm trên lớp phủ ở
đáy ảnh. Bài 23 môn CSE122.

- Lưới `grid` 3 cột, `gap: 16px` (2 cột ở máy tính bảng, 1 cột ở điện thoại).
- Ô ảnh bo góc 12px, đổ bóng, ảnh cao 180px, `overflow: hidden` để phần ảnh phóng to không tràn ra ngoài.
- Hover: `transform: scale(1.12)` với `transition: .4s`.
- Lớp phủ `figcaption.lop-phu` căn đáy ảnh, gradient từ trong suốt đến `rgba(0, 0, 0, 0.75)`.
- Chọn ảnh bằng phím Tab (`tabindex="0"`) cũng có hiệu ứng như hover; mỗi ô ảnh có tên riêng qua
  `aria-labelledby` cho trình đọc màn hình.
- Ảnh đầu tải trước (`fetchpriority="high"`), các ảnh sau tải khi cần (`loading="lazy"`).
- Chân trang ghi nguồn ảnh và người thực hiện.
- Tự chuyển sang giao diện tối theo cài đặt của máy (`prefers-color-scheme: dark`).

## Công nghệ

- HTML5: `header`, `main`, `figure/figcaption`, `footer`
- CSS3: Grid, `:hover`, `:focus-visible`, `transform`, `transition`, `linear-gradient`, `object-fit`

## Cấu trúc thư mục

```
ex23/
├── README.md
├── css/style.css
├── images/1-vinh-ha-long.jpg
├── images/2-son-doong.jpg
├── images/3-thac-ban-gioc.jpg
├── images/4-fansipan.jpg
├── images/5-mekong.jpg
├── images/6-phong-nha.jpg
├── index.html
├── screenshots/demo.png
└── screenshots/hover.png
```

## Installation

1. Clone repository:
   ```bash
   git clone https://github.com/bonohope/cse122-2551271178.git
   ```
2. Mở thư mục `ex23/` bằng VS Code.

## Usage

- Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
  hoặc chạy `npm run ex23` ở thư mục gốc.
- Rê chuột lên ảnh, hoặc nhấn phím **Tab** để chọn từng ảnh, sẽ thấy ảnh phóng to:

  ![Ảnh Hang Sơn Đoòng phóng to khi rê chuột](screenshots/hover.png)
- **Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex23/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)

## License

Mã nguồn dùng cho mục đích học tập – môn CSE122. Hình ảnh thuộc về tác giả gốc.
