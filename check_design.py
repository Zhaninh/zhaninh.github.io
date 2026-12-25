"""Kiểm các luật thiết kế của trang trước khi đẩy lên GitHub:  python3 check_design.py
Luật: chủ đề chỉ nằm ở màu và ánh sáng. Nền không có hình vẽ, biểu tượng, hạt bay, hoa văn, viền phát sáng; chữ ở mọi bảng màu đủ tương phản (≥ 4,5)."""
import re, sys
from pathlib import Path
A = Path(__file__).resolve().parent / "assets"; css = (A / "style.css").read_text(encoding="utf8"); js = (A / "main.js").read_text(encoding="utf8"); loi = []
css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)

# 1. nền và hiệu ứng
for ten, mau in {"hoa văn lặp": r"repeating-(linear|radial|conic)", "viền chạy màu": r"conic-gradient", "bóng phát sáng": r"drop-shadow\(|text-shadow:(?!none)", "lưới kẻ ô": r"1px,transparent 1px\)"}.items():
    for m in re.finditer(mau, css): loi.append(f"style.css: {ten}: …{css[max(0, m.start() - 60):m.end() + 20]!r}")
HINH = {"clover_mark.svg"}                                            # chỉ biểu trưng được dùng làm hình trong CSS
for u in re.findall(r"url\(([^)]+)\)", css):
    if "viewBox='0 0 24 24" in u: continue                            # biểu tượng nút phóng ảnh
    if not u.startswith(("#", "data:font")) and u.strip("'\"").split("/")[-1] not in HINH: loi.append(f"style.css: hình trong nền: {u[:80]}")
CHAY = {"blink", "breathe", "pinpulse", "nudge"}                     # con trỏ gõ chữ, chấm mục lục, ghim và gợi ý cuộn ở trang Hành trình
for a in re.findall(r"animation:([^;}]*infinite[^;}]*)", css):
    if not set(re.findall(r"[a-z]+", a)) & CHAY: loi.append(f"style.css: chuyển động chạy mãi: {a}")
for t in ("scenes.js", "'fx'"):
    if t in js: loi.append(f"main.js: {t}")

# 2. tương phản
def sang(h): r = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]; r = [c / 12.92 if c <= .03928 else ((c + .055) / 1.055) ** 2.4 for c in r]; return .2126 * r[0] + .7152 * r[1] + .0722 * r[2]
def tp(a, b): x, y = sorted((sang(a), sang(b)), reverse=True); return (x + .05) / (y + .05)
bien = lambda k: dict(re.findall(r"(--[\w-]+)\s*:\s*(#[0-9A-Fa-f]{6})\b", k)); goc = {}
for k in re.findall(r"(?:^|\})\s*:root\{([^}]*)\}", css): goc.update(bien(k))
bang = {"clover": goc}
for ten, k in re.findall(r'(?<=[}\s])\[data-pal="(\w+)"\]\{([^}]*)\}', css): bang.setdefault(ten, dict(goc)).update(bien(k))
CAP = [(c, n) for c in ("--ink", "--ink2", "--mute", "--leaf") for n in ("--paper", "--card", "--band", "--tren")] + [("--btn-ink", "--btn"), ("--on-night", "--night"), ("--glow", "--night")] + [(c, "--day") for c in ("--day-ink", "--day-ink2", "--day-mute", "--day-acc")]
thap = 99
for ten, b in bang.items():
    for c, n in CAP:
        if c in b and n in b:
            t = tp(b[c], b[n]); thap = min(thap, t)
            if t < 4.5: loi.append(f"bảng {ten}: {c} trên {n} chỉ đạt {t:.2f}")
ten_js = re.findall(r"\['(\w+)','[^']+','[^']+',\[", js[:3000])
if set(ten_js) != set(bang): loi.append(f"bảng màu trong main.js {ten_js} khác style.css {list(bang)}")
print("\n".join(loi) if loi else f"ĐẠT: {len(bang)} bảng màu, cặp chữ và nền thấp nhất {thap:.2f}"); sys.exit(bool(loi))
