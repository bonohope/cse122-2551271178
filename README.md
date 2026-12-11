# cse122-2551271178

Repository chứa các bài tập HTML/CSS của môn **CSE122** (11 bài, từ `ex01` đến `ex11`).

## Danh sách bài tập

| Bài | Nội dung | Thư mục | Demo |
|-----|----------|---------|------|
| ex01 | Bài thơ "Bốn Mùa" | [ex01/](ex01/) | [Xem](https://bonohope.github.io/cse122-2551271178/ex01/) |
| ex02 | Quảng cáo "Hành trình Trung Hoa" | [ex02/](ex02/) | [Xem](https://bonohope.github.io/cse122-2551271178/ex02/) |
| ex03 | Bài viết "Vịnh Hạ Long" | [ex03/](ex03/) | [Xem](https://bonohope.github.io/cse122-2551271178/ex03/) |
| ex04 | Bài viết "Đà Nẵng – thành phố đáng sống" | [ex04/](ex04/) | [Xem](https://bonohope.github.io/cse122-2551271178/ex04/) |
| ex05 | Công ty Hoa tươi Nhân Ái | [ex05/](ex05/) | [Xem](https://bonohope.github.io/cse122-2551271178/ex05/) |
| ex06 | Các món ngon Hà Nội | [ex06/](ex06/) | [Xem](https://bonohope.github.io/cse122-2551271178/ex06/) |
| ex07 | Khuyến mãi dầu gội Double Rich | [ex07/](ex07/) | [Xem](https://bonohope.github.io/cse122-2551271178/ex07/) |
| ex08 | Cổng thông tin "Ai? Cái gì? Ở đâu? …" | [ex08/](ex08/) | [Xem](https://bonohope.github.io/cse122-2551271178/ex08/) |
| ex09 | CV Online – Hồ sơ cá nhân | [ex09/](ex09/) | [Xem](https://bonohope.github.io/cse122-2551271178/ex09/) |
| ex10 | Biểu mẫu "Liên hệ với chúng tôi" | [ex10/](ex10/) | [Xem](https://bonohope.github.io/cse122-2551271178/ex10/) |
| ex11 | Thư viện ảnh Việt Nam | [ex11/](ex11/) | [Xem](https://bonohope.github.io/cse122-2551271178/ex11/) |

Mỗi bài nằm trong thư mục riêng, gồm `index.html`, `css/style.css` và thư mục ảnh
(nếu có). Mô tả chi tiết, ảnh chụp giao diện và cách dùng của từng bài nằm trong
README riêng ở thư mục của bài.

## Cấu trúc repository

```
cse122-2551271178/
├── README.md
├── package.json      # script chạy thử từng bài bằng máy chủ tĩnh
├── .gitignore
├── ex01/ … ex11/     # mỗi bài một thư mục
```

## Cách chạy

**Cách 1 – mở trực tiếp:** mở `exNN/index.html` bằng trình duyệt, hoặc dùng
**Live Server** trong VS Code.

**Cách 2 – máy chủ tĩnh (cần Node.js):**

```bash
npm start          # phục vụ cả repository tại http://localhost:3000
npm run ex03       # chỉ phục vụ bài ex03 (tương tự ex01 … ex11)
```

## Tác giả

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)

## License

Mã nguồn dùng cho mục đích học tập – môn CSE122. Hình ảnh thuộc về tác giả gốc.
