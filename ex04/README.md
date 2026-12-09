# ex04 – Đà Nẵng, thành phố đáng sống

![Demo](screenshots/demo.png)

## Description

Trang bài viết giới thiệu **Đà Nẵng – thành phố đáng sống**, dựng bằng HTML5 và CSS3
theo đặc tả bài tập ex04 (môn CSE122).

Đặc điểm giao diện:

- Tiêu đề h1 viết hoa, màu xanh dương `#1565C0`, phụ đề xuống dòng nhỏ hơn.
- Ảnh banner toàn chiều rộng, cao tối đa 280px (`object-fit: cover`), bo góc.
- Hiệu ứng **`transform: scale(1.02)`** khi rê chuột vào ảnh, có `transition` mượt.
- **Drop cap** chữ cái đầu mỗi đoạn màu đỏ `#C62828`, cỡ 3rem (2.4rem trên mobile).
- Tiêu đề h2 nền xanh dương, chữ trắng, căn phải.
- Màu sắc khai báo bằng biến CSS trong `:root`.
- Responsive: media query cho màn hình dưới 600px.

## Cấu trúc thư mục

```
ex04/
├── index.html
├── bai04.html        # cùng nội dung với index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   └── da-nang.jpg
└── screenshots/
    └── demo.png
```

## Installation

```bash
git clone https://github.com/bonohope/cse122-2551271178.git
```

Không cần cài thư viện hay công cụ build.

## Usage

1. Mở thư mục `ex04/`.
2. Mở `index.html` (hoặc `bai04.html`) bằng trình duyệt (Chrome, Edge, Firefox...) hoặc dùng
   extension **Live Server** trong VS Code.
3. Rê chuột vào ảnh banner để xem hiệu ứng phóng to.

## Công nghệ

- HTML5 ngữ nghĩa (`main`, `article`)
- CSS3: biến CSS, `object-fit`, `::first-letter`, `transform`, `transition`, media query

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)
