# ex12 – Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

![Demo](screenshots/demo.png)

## Description

Trang mô phỏng một **tờ lịch bloc truyền thống** kèm biểu mẫu tra cứu: nhập Ngày, Tháng,
Năm rồi bấm **“In lịch”**, tờ lịch cập nhật ngay mà không tải lại trang. Bài tập ex12
môn CSE122, viết bằng HTML5, CSS3 và JavaScript thuần.

Đặc điểm:

- **Tờ lịch** (`div.to-lich#ket-qua`, viền `1px solid #ccc`, nền `#FFFFFF`) có 4 dòng căn giữa:
  - Năm: chữ đỏ `#C62828`, 14px
  - Tháng (“Tháng 12”): chữ xanh `#1565C0`, 18px
  - Số ngày: chữ đỏ `#C62828`, 52px, in đậm
  - Thứ trong tuần: chữ xanh `#1565C0`, 18px, tính tự động bằng
    `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`
- **Lời chào** (`p.chao#loi-chao`, nghiêng, đỏ `#C62828`, 17px) lấy giờ thực tế của máy
  bằng `new Date().getHours()`: trước 12h “Chào buổi sáng!”, 12h–17h “Chào buổi chiều!”,
  từ 18h “Chào buổi tối!”.
- **Biểu mẫu** `form#form-lich`: viền `2px solid #1565C0`, bo góc 8px,
  `display: flex; gap: 10px`, 3 ô nhập số có `label` và nút “In lịch”.
  Sự kiện `submit` gọi `event.preventDefault()` để chặn tải lại trang.
- Khi mở trang, lịch hiển thị sẵn **ngày hôm nay**.
- Kiểm tra dữ liệu: ngày từ 1 đến 31, tháng từ 1 đến 12, năm từ 1 đến 9999 và ngày phải có thật
  (31/4 hay 29/2/2025 sẽ báo lỗi và ô sai được tô viền đỏ).
- Màn hình ≤ 480px: các ô nhập tự giãn, nút **In lịch** xuống hàng riêng.
- Tự chuyển sang **giao diện tối** theo cài đặt của máy (`prefers-color-scheme: dark`).
- Khung chính `main.khung-bai` rộng 420px, nền `rgba(255,255,255,0.94)`, bo góc 10px,
  đổ bóng, nằm giữa trang trên ảnh nền lặp `images/Nen.gif`.

## Cấu trúc thư mục

```
ex12/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── Nen.gif
└── screenshots/
    └── demo.png
```

## Installation

1. Clone repository:
   ```bash
   git clone https://github.com/bonohope/cse122-2551271178.git
   ```
2. Mở thư mục `ex12/` bằng VS Code.

## Usage

- Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
  hoặc chạy `npm run ex12` ở thư mục gốc.
- Nhập Ngày, Tháng, Năm rồi bấm **In lịch** (hoặc nhấn Enter).
- **Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex12/

## Công nghệ

- HTML5: `main`, `form`, `label`, `input type="number"`, `aria-live`
- CSS3: biến CSS, Flexbox, ảnh nền lặp, `rgba()`, `box-shadow`, `:focus-visible`, media query
- JavaScript: arrow function, `new Date(year, monthIndex, day)`, `Intl.DateTimeFormat`, sự kiện `submit`,
  `event.preventDefault()`

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)

## License

Mã nguồn dùng cho mục đích học tập – môn CSE122. Hình ảnh thuộc về tác giả gốc.
