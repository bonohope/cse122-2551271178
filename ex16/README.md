# ex16 – Danh sách việc cần làm

![Demo](screenshots/demo.png)

## Description

Ứng dụng To-do: thêm việc, đánh dấu hoàn thành, xoá việc và đếm số việc còn lại — tất cả bằng
JavaScript, không tải lại trang. Bài 16 môn CSE122.

- Thẻ ứng dụng rộng 600px, nền `#FFFFFF`, đổ bóng; tiêu đề nền `#6d28d9` chữ trắng kèm mô tả.
- Ô nhập + nút **Thêm** (Enter cũng thêm được); bỏ qua việc rỗng.
- Mỗi việc có ô đánh dấu (viền `#a78bfa`, khi xong nền `#6d28d9`); bấm vào ô hoặc tên việc để
  đổi trạng thái, việc xong bị **gạch ngang**.
- Nút **Xoá** nền `#fde2e2`, chữ `#b91c1c`; các dòng ngăn cách bằng nét đứt `#ede9fe`.
- Cuối danh sách: “Còn N việc chưa hoàn thành”.
- Dữ liệu lưu trong một mảng; mỗi lần thay đổi gọi `veDanhSach()` để vẽ lại. Tên việc gán bằng
  `textContent` nên không chèn được mã HTML lạ.
- Tự chuyển sang **giao diện tối** theo cài đặt của máy (`prefers-color-scheme: dark`).

## Công nghệ

- HTML5: `form`, `label`, `ul/li`, `aria-live`
- CSS3: biến CSS, Flexbox, `appearance: none` để vẽ lại checkbox, `text-decoration: line-through`
- JavaScript: arrow function, template literal, `createElement`, `append`, `addEventListener`, `filter`, `find`, `preventDefault`

## Cấu trúc thư mục

```
ex16/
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
2. Mở thư mục `ex16/` bằng VS Code.

## Usage

- Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
  hoặc chạy `npm run ex16` ở thư mục gốc.
- Gõ việc cần làm rồi bấm **Thêm** hoặc Enter; bấm vào ô hoặc tên việc để đánh dấu xong; bấm **Xoá** để bỏ.
- **Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex16/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)

## License

Mã nguồn dùng cho mục đích học tập – môn CSE122. Hình ảnh thuộc về tác giả gốc.
