// CHỈ CẦN SỬA FILE NÀY. Trang công khai: ai mở cũng thấy các thông tin dưới đây.
// Để trống bin hoặc soTaiKhoan thì ẩn phần tip, trống soDienThoai thì ẩn liên hệ, trống nhacNen thì ẩn nút nhạc.
const CAU_HINH = {
  ten: "Linh Tài",
  nganHang: "Vietcombank",
  bin: "970436",       // mã BIN 6 số của ngân hàng
  soTaiKhoan: "0041000389938",
  chuTaiKhoan: "NGUYEN TRUONG LINH TAI",
  soDienThoai: "0823889686", // dùng cho nút gọi, Zalo, WhatsApp. Để "" thì ẩn cả phần liên hệ
  noiDung: "Tip tai xe Tai", // không dấu
  mucTip: [10000, 20000, 50000, 0], // 0 = khách tự nhập số tiền
  // File nhạc nền tự phát lặp lại khi mở trang (để cùng thư mục với index.html). amLuong từ 0 đến 1
  nhacNen: "nhac-nen.mp3",
  amLuong: 0.6,
  // Link Apps Script của Google Sheet để đếm lượt bấm, để "" là tắt
  thongKe: "https://script.google.com/macros/s/AKfycbxfWbSDhRGrRxh1320tHpJF8D5CWGCxH-GiywY0wCG6s4iPFG2DaisyRmKdt9-z21pCjg/exec",
};
