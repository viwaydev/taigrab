// Đếm lượt bấm vào Google Sheet (link ở thongKe trong config.js, để "" là tắt).
// Chỉ gửi: trang nào, khách làm gì, loại máy. Không lưu tên, IP hay thứ gì nhận ra được khách.
{
  const link = CAU_HINH.thongKe, trang = location.pathname.split("/")[1], ua = navigator.userAgent;
  if (link && location.hostname.endsWith(".github.io")) {
    const may = /iPhone|iPad/.test(ua) ? "iPhone" : /Android/.test(ua) ? "Android" : "Máy tính";
    const gui = (viec, chiTiet = "") => { try { navigator.sendBeacon(link, JSON.stringify({ trang, viec, chiTiet, may })); } catch {} };
    gui("Mở trang", "Máy để tiếng " + (navigator.language || "?"));
    document.addEventListener("click", ev => {
      const o = ev.target.closest?.("a,button");
      if (!o) return;
      if (o.closest("#tieng")) gui("Chọn tiếng", o.textContent);
      else if (o.closest("#sao")) gui("Bấm sao", [...o.parentElement.querySelectorAll("button")].indexOf(o) + 1 + " sao");
      else if (o.closest("#muc")) gui("Xem tip", o.textContent);
      else if (o.closest("#ck .nut")) gui("Lưu QR / chép STK", o === o.parentElement.firstElementChild ? "Lưu QR" : "Chép STK");
      else if (o.closest("#goi")) gui("Liên hệ", o.classList.contains("so") ? "Gọi điện" : o.textContent);
    }, true);
  }
}
