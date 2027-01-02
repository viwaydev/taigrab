// Cờ theo ngôn ngữ đang chọn (SVG tỉ lệ 3:2). Tiếng Anh dùng cờ Anh
const CO = (() => {
  const s = (vb, x) => `<svg class="la-co" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${x}</svg>`;
  const vach = (y, nua) => nua ? `<path d="M-6 ${y}h5M1 ${y}h5"/>` : `<path d="M-6 ${y}h12"/>`;
  const que = (x, y, g, a) => `<g transform="translate(${x} ${y}) rotate(${g})">${a.map((n, i) => vach((i - 1) * 3, n)).join("")}</g>`;
  return {
    vi: s("0 0 30 20", '<path fill="#da251d" d="M0 0h30v20H0z"/><path fill="#ff0" d="m15 4 1.35 4.15h4.36l-3.53 2.56 1.35 4.15L15 12.29l-3.53 2.57 1.35-4.15-3.53-2.56h4.36z"/>'),
    en: s("0 0 60 40", '<path fill="#012169" d="M0 0h60v40H0z"/><path stroke="#fff" stroke-width="8" d="m0 0 60 40M60 0 0 40"/><path transform="matrix(1 0 0 -1 0 40)" stroke="#c8102e" stroke-width="2.7" d="m-1 1 31 20.7M30 20l31 20.7M61-.700 30 20M30 18.7-1 39.3"/><path stroke="#fff" stroke-width="13.3" d="M30 0v40M0 20h60"/><path stroke="#c8102e" stroke-width="8" d="M30 0v40M0 20h60"/>'),
    ko: s("-36 -24 72 48", '<path fill="#fff" d="M-36-24h72v48h-72z"/><g transform="rotate(33.69)"><path fill="#cd2e3a" d="M-12 0a12 12 0 0 1 24 0z"/><path fill="#0047a0" d="M-12 0a12 12 0 0 0 24 0z"/><circle cx="-6" r="6" fill="#cd2e3a"/><circle cx="6" r="6" fill="#0047a0"/></g><g stroke="#000" stroke-width="2">' + que(-20.8, -13.87, -56.31, [0, 0, 0]) + que(20.8, 13.87, -56.31, [1, 1, 1]) + que(20.8, -13.87, 56.31, [1, 0, 1]) + que(-20.8, 13.87, 56.31, [0, 1, 0]) + "</g>"),
    zh: s("0 0 30 20", '<path fill="#ee1c25" d="M0 0h30v20H0z"/>' + [[5, 5, 3, 0], [10, 2, 1, 239], [12, 4, 1, 262], [12, 7, 1, 286], [10, 9, 1, 309]].map(([x, y, r, g]) => `<path fill="#ff0" transform="translate(${x} ${y}) rotate(${g}) scale(${r})" d="m0-1 .2245.691h.7266l-.5878.4271.2245.691L0 .382l-.5878.4271.2245-.691-.5878-.4271h.7266z"/>`).join("")),
    uk: s("0 0 30 20", '<path fill="#0057b7" d="M0 0h30v10H0z"/><path fill="#ffd700" d="M0 10h30v10H0z"/>'),
    ru: s("0 0 30 21", '<path fill="#fff" d="M0 0h30v7H0z"/><path fill="#0039a6" d="M0 7h30v7H0z"/><path fill="#d52b1e" d="M0 14h30v7H0z"/>'),
  };
})();
