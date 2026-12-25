"""Tab icon: a bold rupee rising from the logo's lotus, on teal cloth. Run: python3 make_favicon.py (needs playwright)."""
import os
from playwright.sync_api import sync_playwright
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../public")
def svg(stitch, w):
    edge = '<rect x="4.5" y="4.5" width="55" height="55" rx="10" fill="none" stroke="#ffe3ab" stroke-width="2" stroke-dasharray="5.6 3.9" stroke-linecap="round"/>' if stitch else ""
    k = "translate(32 27) scale(.86) translate(-32 -27)" if stitch else ""
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#073b3a"/>{edge}<g transform="{k}"><path d="M32 61 Q10 60 4 38 Q22 38 32 61Z M32 61 Q54 60 60 38 Q42 38 32 61Z" fill="#ff8a5c"/><path d="M18 9 H46 M18 20.5 H46 M18 9 H28 C43 9 43 32 28 32 H19 L39 51" fill="none" stroke="#ffc24d" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/></g></svg>'''
with sync_playwright() as p:
    b = p.chromium.launch()
    for name, size, s in (("favicon-16.png", 16, svg(False, 7.4)), ("favicon-32.png", 32, svg(False, 6.8)), ("favicon.png", 96, svg(True, 6.6))):
        g = b.new_page(viewport=dict(width=size, height=size)); g.set_content(f"<style>*{{margin:0}}svg{{display:block;width:{size}px;height:{size}px}}</style>{s}")
        g.screenshot(path=f"{OUT}/{name}", omit_background=True)
