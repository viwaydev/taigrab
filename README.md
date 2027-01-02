# Trang cảm ơn khách đi xe

- `config.js`: sửa tên, tài khoản nhận tip, số điện thoại liên hệ, mức tip, nhạc.
- `ngonngu.js`: lời trên trang bằng 6 thứ tiếng. Sửa xong file nào thì tăng số `?v=` trong `index.html` để máy khách tải bản mới.
- `qr.html`: thẻ QR để in hoặc mở trên điện thoại cho khách quét.
- `chia-se.png`: ảnh hiện ra khi gửi link, đổi ảnh thì tăng số `?v=` ở `og:image` trong `index.html`. Chat Grab cắt hai bên nên chữ và hình phải nằm trong 700px ở giữa.
- `thongke.js`: đếm lượt bấm vào Google Sheet, không lưu thông tin nhận ra khách.
- `co.js`: hình 6 lá cờ.
- `qrcode.js`: thư viện qrcode-generator của Kazuhiko Arase, giấy phép MIT.

Host trên GitHub Pages, đẩy lên nhánh `main` là trang tự cập nhật.
