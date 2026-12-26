"""Kiểm các luật thiết kế của trang trước khi đẩy lên GitHub:  python3 check_design.py
1. Cỏ bốn lá là giao diện gốc: màu và các nét riêng (lưới nền, đĩa kẻ ô, vòng xoay quanh ảnh, viền chạy sáng của nút Hành trình, vệt tô chữ, logo màu) phải còn nguyên.
2. Bảng khác: giữ mọi nét gốc, chỉ đổi màu và thêm một hiện tượng tự nhiên trong ambient.js. Không hình vẽ, biểu tượng, ảnh nền trang trí.
3. Chữ ở các bảng thêm đủ tương phản (từ 4,5)."""
import re, sys
from pathlib import Path
A = Path(__file__).resolve().parent / "assets"; doc = lambda f: (A / f).read_text(encoding="utf8"); css, js, am = doc("style.css"), doc("main.js"), doc("ambient.js"); loi = []
css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)

# 1. giao diện gốc
GOC = {"--paper": "#FBFDF8", "--ink": "#18241A", "--ink2": "#46554A", "--mute": "#7C8A7F", "--line": "#DFEAD7", "--leaf": "#3F7F12", "--leaf-mid": "#65A21B", "--leaf-bright": "#8BC02B", "--leaf-soft": "#EAF5DA", "--leaf-tint": "#F4FAEA",
       "--night": "#111A13", "--disc1": "#F4FAE6", "--disc2": "#D3EBA6", "--disc3": "#B9DD7C", "--jnen": "#0F1611", "--neon2": "#D9FF8A", "--neon3": "#4FD1C5"}
bien = lambda k: dict(re.findall(r"(--[\w-]+)\s*:\s*(#[0-9A-Fa-f]{6})\b", k)); goc = {}
for k in re.findall(r"(?:^|\})\s*:root\{([^}]*)\}", css): goc.update(bien(k))
for k, v in GOC.items():
    if goc.get(k) != v: loi.append(f"giao diện gốc: {k} phải là {v}, đang là {goc.get(k)}")
for ten, mau in {"lưới nền": r"body\{[^}]*1px,transparent 1px\)[^}]*32px 32px", "đĩa kẻ ô": r"\.portrait \.disc\{[^}]*22px 22px", "vòng xoay quanh ảnh": r"\.portrait \.orbit\{[^}]*dashed[^}]*spin [^}]*infinite",
                 "viền chạy sáng của nút Hành trình": r"\.jbtn::before\{[^}]*conic-gradient\(from var\(--ang\)[^}]*spinb [^}]*infinite", "vệt tô chữ": r"\.bio \.ri[^{]*\{[^}]*linear-gradient\(transparent 60%"}.items():
    if not re.search(mau, css): loi.append(f"giao diện gốc: mất {ten}")
if re.search(r"\.brand img[^{]*\{[^}]*mask:", css): loi.append("giao diện gốc: logo cỏ bốn lá bị đổi thành một màu")

# 2. các bảng thêm
for u in re.findall(r"url\(([^)]+)\)", css):
    if "viewBox='0 0 24 24" in u or u.startswith(("#", "data:font")) or u == "projects/fpt_trung.webp": continue
    loi.append(f"style.css: hình trong nền: {u[:80]}")
if re.search(r"\.(webp|png|jpe?g|svg)\b|<svg|fillText|new Path2D", am): loi.append("ambient.js: chỉ được vẽ ánh sáng, bóng, hạt; không hình minh hoạ")
if "prefers-reduced-motion" not in am: loi.append("ambient.js: phải tắt khi người xem bật giảm chuyển động")
if (A / "scenes.js").exists(): loi.append("scenes.js: cảnh vẽ đã bỏ, không đưa lại")

# 3. tương phản
def sang(h): r = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]; r = [c / 12.92 if c <= .03928 else ((c + .055) / 1.055) ** 2.4 for c in r]; return .2126 * r[0] + .7152 * r[1] + .0722 * r[2]
def tp(a, b): x, y = sorted((sang(a), sang(b)), reverse=True); return (x + .05) / (y + .05)
bang = {}
for ten, k in re.findall(r'(?<=[}\s])\[data-pal="(\w+)"\]\{([^}]*)\}', css): bang.setdefault(ten, dict(goc)).update(bien(k))
CAP = [(c, n) for c in ("--ink", "--ink2", "--mute", "--leaf") for n in ("--paper", "--card", "--band", "--tren")] + [("--btn-ink", "--btn"), ("--on-night", "--night"), ("--glow", "--night")]; thap = 99
for ten, b in bang.items():
    for c, n in CAP:
        if c in b and n in b:
            t = tp(b[c], b[n]); thap = min(thap, t)
            if t < 4.5: loi.append(f"bảng {ten}: {c} trên {n} chỉ đạt {t:.2f}")
ten_js = set(re.findall(r"\['(\w+)','[^']+','[^']+',\[", js[:3000]))
if ten_js != set(bang) | {"clover"}: loi.append(f"bảng màu trong main.js {sorted(ten_js)} khác style.css {sorted(bang)}")
toi = [t for t, b in bang.items() if sang(b["--paper"]) < .2]; m = re.search(r"PAL_TOI=\[([^\]]*)\]", js)
if not m or set(re.findall(r"\w+", m[1])) != set(toi): loi.append(f"main.js: nhóm nền tối trong bảng chọn phải là {sorted(toi)}")
canh = doc("journey3d.js")
for t in toi:
    if not re.search(rf"\b{t}: \{{[^}}]*doi:", canh): loi.append(f"journey3d.js: bảng tối {t} thiếu màu đồi và mặt đất, ban đêm sẽ không thấy cảnh")
    if f'[data-pal="{t}"]' not in css.split(".j3d-ms{background:var(--ink)")[0][-200:]: loi.append(f"style.css: bảng tối {t} chưa đảo màu nhãn ở Hành trình")
for t in bang:
    if f"function {t}()" not in am: loi.append(f"ambient.js: thiếu hiện tượng của bảng {t}")
print("\n".join(loi) if loi else f"ĐẠT: giao diện gốc nguyên vẹn, {len(bang)} bảng màu thêm, cặp chữ và nền thấp nhất {thap:.2f}"); sys.exit(bool(loi))
