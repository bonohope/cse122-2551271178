# ex15 – Máy tính đơn giản

![Demo](screenshots/demo.png)

## Description

Máy tính bỏ túi viết bằng JavaScript thuần: màn hình hiện **phép tính** (nhỏ) và **kết quả**
(lớn), bàn phím lưới 4 × 5. Bài 15 môn CSE122.

- Phím: số 0–9, dấu chấm, `+ − × ÷`, `%`, ngoặc `( )`, `C` (xoá hết), `=`.
- Tính đúng **thứ tự ưu tiên** (nhân/chia trước cộng/trừ), ví dụ `12 + 8 × 3 = 36`.
  Biểu thức được phân tích bằng hàm tự viết (đệ quy), **không dùng `eval()`**.
- Xử lý lỗi: chia cho 0 hiện “Lỗi ÷ 0”; làm tròn để `0.1 + 0.2` ra `0.3`.
- Bấm phép toán hai lần thì đổi phép; một số chỉ có một dấu chấm; ngoặc còn mở được tự đóng.
- Dùng được bàn phím máy tính: số, `+ - * /`, `Enter` (=), `Esc` (C), `Backspace`.
- Màu: vỏ rộng 320px, nền `#111827`, bo góc 16px; màn hình nền `#022c22`, chữ `#4ade80`; nút số `#25313f`;
  phép tính `#0d6efd`; `=` `#16a34a`; `C` `#dc2626`.
- Tự chuyển sang **giao diện tối** theo cài đặt của máy (`prefers-color-scheme: dark`).

## Công nghệ

- HTML5: `main`, `output`, `button`, thuộc tính `data-*`
- CSS3: Grid 4 cột, `grid-column: span 2`, biến CSS, `:focus-visible`
- JavaScript: arrow function, sự kiện `click` (event delegation) và `keydown`, biểu thức chính quy, `try…catch`

## Kiểm thử

| Nhập | Kết quả |
|------|---------|
| `12 + 8 × 3 =` | 36 (nhân trước, cộng sau) |
| `( 2 + 3 ) × 4 =` | 20 |
| `0.1 + 0.2 =` | 0.3 |
| `200 × 10 % =` | 20 |
| `5 ÷ 0 =` | Lỗi ÷ 0 |
| `( 2 + 3 =` | 5 (tự đóng ngoặc) |
| `3 + × 4 =` | 12 (đổi phép `+` thành `×`) |
| `1 . 2 . 3 =` | 1.23 (bỏ dấu chấm thừa) |
| `8 ÷ 4 =` rồi `+ 1 =` | 3 (tính tiếp từ kết quả) |
| Bàn phím: `7 * 8 Enter` | 56 |

## Cấu trúc thư mục

```
ex15/
├── README.md
├── css/style.css
├── index.html
├── js/script.js
└── screenshots/demo.png
```

## Installation

1. Clone repository:
   ```bash
   git clone https://github.com/bonohope/cse122-2551271178.git
   ```
2. Mở thư mục `ex15/` bằng VS Code.

## Usage

- Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
  hoặc chạy `npm run ex15` ở thư mục gốc.
- Bấm nút trên màn hình hoặc dùng bàn phím: số, `+ - * /`, `( )`, `%`, `Enter` (=), `Esc` (C), `Backspace`.
- **Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex15/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)

## License

Mã nguồn dùng cho mục đích học tập – môn CSE122. Hình ảnh thuộc về tác giả gốc.
