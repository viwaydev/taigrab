{
const C = CAU_HINH, $ = id => document.getElementById(id);
let L = "vi", T = NGON_NGU.vi, sao = 0, muc = null;
const tien = n => n.toLocaleString(L) + (L === "vi" ? "đ" : " ₫");
const the = (loai, chu, lop) => { const e = document.createElement(loai); if (chu) e.textContent = chu; if (lop) e.className = lop; return e; };

// Hiệu ứng: chỉ dùng transform/opacity cho nhẹ máy, tắt hết khi khách bật "giảm chuyển động"
const it = matchMedia("(prefers-reduced-motion:reduce)");
const SAO = "m12 2 3 6.6 7.2.8-5.4 4.8 1.5 7.1L12 17.7l-6.3 3.6 1.5-7.1L1.8 9.4 9 8.6z";
function ban(goc, hinh, n) { // bắn sao hoặc tiền từ giữa một phần tử
  if (it.matches) return;
  const h = goc.getBoundingClientRect(), x = h.left + h.width / 2, y = h.top + h.height / 2;
  for (let i = 0; i < n; i++) {
    const e = the("div", "", "roi"), w = 20 + Math.random() * 20, mau = ["#d10f58", "#ff8a1f", "#06301d", "#ffc21a"][i % 4];
    e.innerHTML = hinh === "sao" ? `<svg width="${w}" height="${w}" viewBox="0 0 24 24"><path fill="${mau}" d="${SAO}"/></svg>`
      : `<svg width="${w * 1.7}" height="${w * .85}" viewBox="0 0 40 20"><rect width="40" height="20" fill="${mau}"/><circle cx="20" cy="10" r="6" fill="#fff"/></svg>`;
    document.body.append(e);
    const goc2 = Math.random() * Math.PI * 2, xa = 70 + Math.random() * 130, dx = Math.cos(goc2) * xa, dy = Math.sin(goc2) * xa - 90, q = Math.random() * 720 - 360;
    e.animate([
      { transform: `translate(${x}px,${y}px) scale(.2)`, opacity: 1, easing: "cubic-bezier(.1,.8,.4,1)" },
      { transform: `translate(${x + dx}px,${y + dy}px) rotate(${q / 2}deg)`, opacity: 1, offset: .4, easing: "cubic-bezier(.5,0,.9,.6)" },
      { transform: `translate(${x + dx * 1.3}px,${y + dy + 420}px) rotate(${q}deg)`, opacity: 0 },
    ], { duration: 1300 + Math.random() * 600 }).finished.finally(() => e.remove());
  }
}
function bocDau() { // bấm vào xe là bốc đầu
  if (it.matches) return;
  $("boc").style.transformOrigin = "122px 226px";
  $("boc").animate([{ transform: "none" }, { transform: "rotate(-24deg)", offset: .35 }, { transform: "rotate(-20deg)", offset: .65 }, { transform: "none" }], { duration: 900, easing: "ease-in-out" });
}
$("canh").onclick = bocDau;

// Nhạc nền: tự phát khi mở trang; nếu trình duyệt chặn tự phát thì phát ngay ở cú chạm đầu tiên
const am = $("nhac-nen");
if (C.nhacNen && am.getAttribute("src") !== C.nhacNen) am.src = C.nhacNen;
am.volume = C.amLuong ?? 0.6;
$("nut-nhac").hidden = !C.nhacNen;
document.querySelector(".tip").hidden = !C.bin || !C.soTaiKhoan;
let tuTat = false; // khách đã tự tắt nhạc thì đổi ngôn ngữ cũng không bật lại
function veNutNhac() {
  const dangPhat = !am.paused;
  $("canh").classList.toggle("quay", dangPhat);
  $("nut-nhac").setAttribute("aria-pressed", dangPhat);
  $("nut-nhac").textContent = document.body.classList.contains("chon") ? (dangPhat ? "♪ Stop music" : "♪ Play music") : dangPhat ? T.tatNhac : T.batNhac;
}
am.addEventListener("play", veNutNhac);
am.addEventListener("pause", veNutNhac);
function goChoCham() {
  for (const sk of ["click", "touchend", "keydown"]) document.removeEventListener(sk, phatKhiCham, true);
}
function phatKhiCham(ev) {
  if (tuTat || ev.target.closest?.("#nut-nhac")) return;
  thuPhat();
}
function thuPhat() {
  if (tuTat || !C.nhacNen) return;
  if (!am.paused) { goChoCham(); return; }
  am.play().then(goChoCham).catch(() => {
    for (const sk of ["click", "touchend", "keydown"]) document.addEventListener(sk, phatKhiCham, true);
  });
}
$("nut-nhac").onclick = () => {
  if (am.paused) {
    tuTat = false;
    am.play().then(goChoCham).catch(() => {});
    bocDau();
  } else {
    tuTat = true;
    am.pause();
    goChoCham();
  }
};

// Đóng dấu: con dấu lơ lửng trên ô số 5, bấm ô nào thì nện xuống ô đó
const dau = the("div"); dau.id = "dau"; dau.setAttribute("aria-hidden", "true");
dau.innerHTML = `<svg viewBox="0 0 72 96"><path d="M25 24q-1-20 13-20t13 20q0 9-7 14-3 4-2 20H34q1-16-2-20-7-5-7-14z" fill="#ff8a1f"/><path d="M25 24q-1-20 13-20-10 7-7 22 1 9 6 14 2 5 1 18h-4q1-16-2-20-7-5-7-14z" fill="#c95a00"/><path d="M44 11q5 5 3 14" stroke="#ffd09a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M12 58h52l4 20H8z" fill="#00b14f"/><path d="M12 58h16l-3 20H8z" fill="#008a3e"/><path d="M12 58h52l1 5H11z" fill="#7fe0a6"/><path d="M8 78h60v7H8z" fill="#06301d"/><path d="M11 85h54v5H11z" fill="#d10f58"/></svg>`;
function nen(i) {
  const cu = dau.style.getPropertyValue("--x") || "400%", x = (i - 1) * 100 + "%";
  dau.style.setProperty("--x", x);
  if (it.matches) return;
  dau.animate([
    { transform: `translate(${cu},0)`, easing: "ease-out" },
    { transform: `translate(${x},-34px) rotate(-8deg)`, offset: .3, easing: "cubic-bezier(.7,0,1,.6)" },
    { transform: `translate(${x},44px)`, offset: .46 },
    { transform: `translate(${x},44px)`, offset: .62, easing: "cubic-bezier(.3,1.4,.5,1)" },
    { transform: `translate(${x},0)` },
  ], { duration: 620 });
  $("sao").parentNode.animate([{ transform: "none" }, { transform: "translateY(4px)", offset: .4 }, { transform: "none" }], { duration: 130, delay: 285 });
  [...$("sao").querySelectorAll(".bat .muc-dau")].forEach((e, j) => e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 60, delay: 290 + (i - 1 - j) * 45, fill: "backwards" }));
  $("loi-sao").firstChild.animate([{ opacity: 0, transform: "rotate(-7deg) scale(1.3)" }, { opacity: 1, transform: "rotate(-2.5deg) scale(.96)", offset: .7 }, { opacity: 1, transform: "rotate(-2.5deg)" }], { duration: 260, delay: 520, fill: "backwards", easing: "ease-in" });
}
for (let i = 1; i <= 5; i++) {
  const b = the("button"); b.type = "button";
  b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path class="o-sao" d="${SAO}"/><g class="muc-dau"><path fill="#d10f58" d="${SAO}"/><path d="M8 11.4l1.3-.5M14.6 8.2l.7.9M10.4 15.3l1.6-.4M16 11.8l1 .1M12.2 6l.2.9M7.6 17.4l.6-.5M13.2 12.6l.5.2" stroke="#fff" stroke-width=".6" stroke-linecap="round"/></g></svg>`;
  b.style.setProperty("--r", [-9, 6, -4, 11, -6][i - 1] + "deg");
  b.onclick = () => { sao = i; veSao(); nen(i); if (i >= 4) setTimeout(() => ban($("sao"), "sao", i === 5 ? 22 : 8), it.matches ? 0 : 300); };
  $("sao").append(b);
}
$("sao").append(dau);
function veSao() {
  [...$("sao").querySelectorAll("button")].forEach((x, j) => { x.classList.toggle("bat", j < sao); x.setAttribute("aria-pressed", j + 1 === sao); x.setAttribute("aria-label", T.nSao.replace("{n}", j + 1)); });
  $("loi-sao").className = sao ? "co" : ""; $("loi-sao").replaceChildren(the("span", sao ? T.loi[sao - 1] : T.bamThu));
}

// VietQR (chuẩn EMVCo của NAPAS), tạo ngay trên máy khách
const o = (ma, v) => ma + String(v.length).padStart(2, "0") + v;
function vietqr(sotien) {
  const s = o("00", "01") + o("01", sotien ? "12" : "11") + o("38", o("00", "A000000727") + o("01", o("00", C.bin) + o("01", C.soTaiKhoan)) + o("02", "QRIBFTTA")) + o("53", "704") + (sotien ? o("54", String(sotien)) : "") + o("58", "VN") + (sotien ? o("62", o("08", C.noiDung)) : "") + "6304";
  let crc = 0xffff;
  for (const ch of s) { crc ^= ch.charCodeAt(0) << 8; for (let i = 0; i < 8; i++) crc = (crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1) & 0xffff; }
  return s + crc.toString(16).toUpperCase().padStart(4, "0");
}
function veQR(chu) {
  const q = qrcode(0, "M"); q.addData(chu); q.make();
  const n = q.getModuleCount(), k = 12, c = the("canvas"); c.width = c.height = (n + 8) * k;
  const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.fillStyle = "#000";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) g.fillRect((x + 4) * k, (y + 4) * k, k, k);
  c.setAttribute("role", "img"); c.setAttribute("aria-label", T.qr);
  return c;
}
function xeCuong(b) { // cuống giấy đứt ra, xoay rồi rơi xuống
  if (it.matches) return;
  const h = b.getBoundingClientRect(), e = the("div", "", "cuong bay"), v = `translate(${h.left}px,${h.top}px)`;
  e.innerHTML = b.innerHTML; e.style.width = b.offsetWidth + "px"; document.body.append(e);
  e.animate([
    { transform: v + " rotate(0deg)", opacity: 1, easing: "ease-out" },
    { transform: v + " rotate(13deg)", opacity: 1, offset: .22, easing: "ease-in" },
    { transform: v + " translate(-14px,60px) rotate(-16deg)", opacity: 1, offset: .5 },
    { transform: v + " translate(10px,330px) rotate(24deg)", opacity: 0 },
  ], { duration: 900 }).finished.finally(() => e.remove());
}
function veTip() {
  $("muc").replaceChildren(...C.mucTip.map(m => {
    const b = the("button", "", "cuong"); b.append(the("span", m ? tien(m) : T.tuyTam)); b.type = "button"; b.setAttribute("aria-pressed", m === muc);
    b.onclick = () => { if (muc !== m) xeCuong(b); muc = m; veTip(); $("muc").querySelector("[aria-pressed=true]").focus({ preventScroll: true }); ban($("muc").querySelector("[aria-pressed=true]"), "tien", 12); $("ck").className = ""; void $("ck").offsetWidth; $("ck").className = "moi"; $("ck").scrollIntoView({ block: "nearest", behavior: it.matches ? "auto" : "smooth" }); };
    return b;
  }));
  const k = $("ck"); k.replaceChildren();
  if (muc === null || !C.bin || !C.soTaiKhoan) return;
  const c = veQR(vietqr(muc));
  const chep = the("button", T.chepSTK), luu = the("button", T.luuQR), hang = the("div", "", "nut");
  chep.onclick = async () => { try { await navigator.clipboard.writeText(C.soTaiKhoan); chep.textContent = T.daChep; } catch { chep.textContent = T.nhanGiu; } };
  luu.onclick = () => c.toBlob(async bl => {
    const f = new File([bl], "tip-tai-xe.png", { type: "image/png" });
    if (navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); } catch {} return; }
    const a = the("a"); a.href = URL.createObjectURL(bl); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  });
  hang.append(luu, chep);
  k.append(the("p", muc ? tien(muc) : T.tuyTam, "so-tien"));
  if (T.canApp) k.append(the("p", T.canApp, "can-app"));
  k.append(c, hang, the("p", T.cachDung), the("p", C.soTaiKhoan, "stk"), the("p", [C.nganHang, C.chuTaiKhoan].filter(Boolean).join(", ")));
}

function veGoi() { // nút gọi, Zalo, WhatsApp cho khách chưa hài lòng
  const so = (C.soDienThoai || "").replace(/\D/g, "").replace(/^(84|0)/, "");
  $("lien-he").hidden = !so;
  if (!so) return;
  const nhom = so.replace(/(\d{3})(?=\d)/g, "$1 ").trim(), hien = L === "vi" ? "0" + nhom : "+84 " + nhom; // khách nước ngoài cần mã +84
  const nut = (chu, link, lop) => { const a = the("a", chu, lop); a.href = link; if (!lop) { a.target = "_blank"; a.rel = "noopener"; } return a; };
  const goi = nut(hien, "tel:+84" + so, "so"), zalo = nut("Zalo", "https://zalo.me/0" + so), wa = nut("WhatsApp", "https://wa.me/84" + so);
  goi.setAttribute("aria-label", T.goi + " " + hien);
  goi.insertAdjacentHTML("afterbegin", '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 2.5 9.4 8 7.2 10.300q2.200 4.300 6.500 6.500L16 14.600l5.500 2.800v3.300q0 1.300-1.400 1.300Q12.500 21.700 7.400 16.600T2 3.900q0-1.400 1.300-1.400z"/></svg>');
  $("goi").replaceChildren(goi, ...(L === "vi" ? [zalo, wa] : [wa, zalo]));
}
const coRieng = () => L !== "en"; // tiếng Anh nhiều nước dùng nên chọn xong không hiện cờ, con tem thành trái tim
const TIM = '<svg class="la-co" viewBox="-24 -5 72 32" aria-hidden="true"><path fill="#ffd9e6" d="M-30-20H60v60H-30z"/><path fill="#d10f58" d="M12 21Q0 13 0 6 0 0 6 0q5 0 6 5 1-5 6-5 6 0 6 6 0 7-12 15z"/></svg>';
function coBay() { // cờ nước khách chọn bay ra giữa màn hình, phất rồi thu về nút góc trên
  if (it.matches || !coRieng()) return;
  document.getElementById("co-bay")?.remove();
  const e = the("div"); e.id = "co-bay"; e.setAttribute("aria-hidden", "true"); e.innerHTML = CO[L]; document.body.append(e);
  const d = $("doi-tieng").querySelector(".la-co").getBoundingClientRect(), g = e.getBoundingClientRect();
  const ve = `translate(${d.left + d.width / 2 - g.left - g.width / 2}px,${d.top + d.height / 2 - g.top - g.height / 2}px) scale(${d.width / g.width})`;
  e.animate([
    { opacity: 0, transform: "translateY(60vh) rotate(-24deg) scale(.5)", easing: "cubic-bezier(.2,1.2,.4,1)" },
    { opacity: 1, transform: "rotate(5deg)", offset: .3, easing: "ease-in-out" },
    { opacity: 1, transform: "rotate(-5deg) scale(1.04)", offset: .48, easing: "ease-in-out" },
    { opacity: 1, transform: "rotate(3deg)", offset: .64, easing: "cubic-bezier(.6,0,.3,1)" },
    { opacity: 1, transform: ve },
  ], { duration: 1700 }).finished.finally(() => e.remove());
}
// Phần nào khuất màn hình thì cho nghỉ hiệu ứng để máy yếu vẫn mượt; thư thì hiện dần khi lướt tới
const nhin = new IntersectionObserver(ds => { for (const d of ds) {
  d.target.classList.toggle("nghi", !d.isIntersecting);
  if (d.isIntersecting && d.target.matches(".thu")) d.target.classList.add("hien");
} }, { rootMargin: "60px 0px" });
for (const x of [$("canh"), $("muc"), $("sao"), $("lien-he"), document.querySelector(".thu")]) nhin.observe(x);

// Ngôn ngữ nằm ở đuôi link (#ko, #en...) nên tải lại trang vẫn giữ, nút Back quay về màn chọn
const MA = Object.keys(NGON_NGU);
const may = (navigator.languages || [navigator.language]).map(x => x.slice(0, 2).toLowerCase()).find(x => MA.includes(x)) || "en";
for (const ma of [may, ...MA.filter(x => x !== may)]) {
  const a = the("a", NGON_NGU[ma].ten); a.href = "#" + ma; a.lang = ma; a.hreflang = ma; a.style.setProperty("--i", $("tieng").children.length); a.insertAdjacentHTML("afterbegin", CO[ma]); $("tieng").append(a);
}
$("doi-tieng").onclick = () => { location.hash = ""; };
function doiTieng(ev) {
  const ma = location.hash.slice(1), dang = !MA.includes(ma);
  L = dang ? may : ma; T = NGON_NGU[L];
  if (L === "ko" && !$("jua")) { const f = the("link"); f.id = "jua"; f.rel = "stylesheet"; f.href = "https://fonts.googleapis.com/css2?family=Black+Han+Sans&display=swap"; document.head.append(f); }
  document.documentElement.lang = L; document.title = dang ? "Hello! Xin chào!" : T.trang; document.body.className = dang ? "chon" : ""; document.querySelector(".thu").classList.remove("hien"); void document.body.offsetWidth; document.body.classList.add("vao");
  $("canh").setAttribute("aria-label", T.canh);
  $("tieu-de").textContent = dang ? "Hello!\nXin chào!" : T.camOn; // màn chọn chào nhiều thứ tiếng cho ai cũng hiểu
  if (dang) $("tieu-de").lang = "vi"; else $("tieu-de").removeAttribute("lang");
  $("doi-tieng").innerHTML = coRieng() ? CO[L] : ""; $("doi-tieng").append(the("span", T.ten)); $("doi-tieng").setAttribute("aria-label", T.doi + ": " + T.ten);
  $("loi-chao").textContent = T.chao.replace("{ten}", C.ten);
  for (const e of document.querySelectorAll("[data-t]")) e.textContent = T[e.dataset.t];
  veGoi();
  $("buoc").replaceChildren(...T.buoc.map(x => the("li", x)));
  $("thu").replaceChildren(...T.thu.map((x, i) => { const p = the("p", x); p.style.setProperty("--i", i); return p; }));
  $("ky").textContent = C.ten; $("tem").innerHTML = coRieng() ? CO[L] : TIM;
  veNutNhac();
  if (!dang || !ev) thuPhat(); // thử phát khi mở trang; nếu bị chặn sẽ phát ở cú chạm đầu tiên (kể cả chọn ngôn ngữ)
  $("ck").className = ""; veSao(); veTip();
  if (ev && !dang) coBay();
  if (ev) { scrollTo(0, 0); $("tieu-de").focus({ preventScroll: true }); }
}
addEventListener("hashchange", doiTieng);
doiTieng();
}
