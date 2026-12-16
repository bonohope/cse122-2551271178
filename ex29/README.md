# ex29 – Bảng dữ liệu sinh viên & Phân trang

![Demo](screenshots/demo.png)

## Description

Bảng kết quả học tập học kỳ 2 – 2026 của 5 sinh viên. Bài 29 môn CSE122.

- Bảng `table-striped table-hover`, đầu bảng nền tối bằng `data-bs-theme="dark"`.
- Huy hiệu trạng thái: xanh là Đạt, vàng là Thi lại.
- `table-responsive`: bảng cuộn ngang trên điện thoại.
- Thanh phân trang: bấm số trang, Trước hoặc Sau thì trang đang chọn được tô nổi bật. Dữ liệu mẫu chỉ có 5 dòng nên bảng không đổi theo trang.

## Công nghệ

- Bootstrap 6.0.0-alpha.2 (nạp từ CDN jsDelivr, JavaScript dạng module; cần có mạng khi mở trang)
- Thành phần: card, table, badge, pagination
- JavaScript: `dataset`, `classList.toggle`, event delegation

## Cấu trúc thư mục

```
ex29/
├── README.md
├── css/style.css
├── index.html
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/bonohope/cse122-2551271178.git
   ```
2. Mở thư mục `ex29/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex29` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex29/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)
