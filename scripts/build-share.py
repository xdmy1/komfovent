"""Pictures for link previews (1200x630) and for posts (1080x1350), one pair per model and language.
Run after build-data.mjs, with the site running:  python3 scripts/build-share.py [http://localhost:4610]
Needs Playwright and Google Chrome."""
import asyncio, base64, json, pathlib, sys
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4610"
OUT = ROOT / "public/og"
OUT.mkdir(exist_ok=True)
MODELS = json.loads((ROOT / "src/data/domekt.json").read_text())["models"]
LOGO = (ROOT / "public/komfovent-logo.svg").read_text().replace('fill="#0b0b0c"', 'fill="currentColor"')
T = {
    "ro": dict(u="m³/h", db="dB(A)", flow="debit maxim", eff="recuperare de căldură", n="zgomot la 3 m", role="Distribuitor oficial în Moldova"),
    "ru": dict(u="м³/ч", db="дБ(А)", flow="макс. расход", eff="рекуперация тепла", n="шум на 3 м", role="Официальный дистрибьютор в Молдове"),
}
CSS = """*{box-sizing:border-box;margin:0}body{font-family:var(--font-geist);color:#12242f;letter-spacing:-.02em;background:#fff;display:grid}
b{font-weight:600;display:block;letter-spacing:-.04em;line-height:1.1}small{font-size:.5em;font-weight:500}svg{width:auto}
footer{background:#194f9a;color:#fff;display:flex;justify-content:space-between;align-items:center}h1{font-weight:600;letter-spacing:-.045em;line-height:1}
.og{width:1200px;height:630px;grid-template:1fr 92px/580px 1fr}.og img{width:580px;align-self:center;padding-left:24px}.og main{align-self:center;padding:0 56px 0 28px}
.og h1{font-size:66px}.og dl{display:flex;gap:36px;margin-top:40px;font-size:21px;color:#4b6170}.og b{font-size:46px;color:#12242f;white-space:nowrap}.og footer{grid-column:1/-1;padding:0 48px;font-size:25px}.og svg{height:34px}
.post{width:1080px;height:1350px;grid-template-rows:auto 1fr auto 120px}.post h1{font-size:100px;padding:80px 72px 0}.post img{width:1000px;margin:auto}
.post dl{display:flex;justify-content:space-between;gap:24px;padding:0 72px 64px;font-size:28px;color:#4b6170}.post b{font-size:74px;color:#12242f;white-space:nowrap}.post footer{padding:0 72px;font-size:32px}.post svg{height:44px}"""

def html(m, lang, kind):
    t = T[lang]
    img = base64.b64encode((ROOT / "public/products" / m["image"]).read_bytes()).decode()
    figs = [(m["flowMax"], t["u"], t["flow"]), (m["eff"], "%", t["eff"]), (m["lpa"], t["db"], t["n"])]
    dl = "".join(f"<div><b>{v}<small> {u}</small></b>{l}</div>" for v, u, l in figs[: 2 if kind == "og" and m["eff"] else 3] if v is not None)
    pic = f'<img src="data:image/jpeg;base64,{img}">'
    foot = f"<footer>{LOGO}<span>{t['role']}</span></footer>"
    inner = f"{pic}<main><h1>{m['name']}</h1><dl>{dl}</dl></main>{foot}" if kind == "og" else f"<h1>{m['name']}</h1>{pic}<dl>{dl}</dl>{foot}"
    return f'<style>{CSS}</style><div class="{kind}" style="display:grid">{inner}</div>'

async def worker(ctx, jobs):
    page = await ctx.new_page()
    await page.goto(f"{BASE}/ro/contact")  # borrow the site's own font files
    while jobs:
        m, lang, kind = jobs.pop()
        await page.evaluate("h=>{document.body.innerHTML=h}", html(m, lang, kind))
        await page.evaluate("Promise.all([...document.images].map(i=>i.decode())).then(()=>document.fonts.ready)")
        await page.locator(f".{kind}").screenshot(path=str(OUT / f"{m['slug']}-{lang}{'-post' if kind == 'post' else ''}.jpg"), type="jpeg", quality=84)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(channel="chrome")
        ctx = await b.new_context(viewport={"width": 1200, "height": 1400})
        for lang in T:
            page = await ctx.new_page()
            await page.set_viewport_size({"width": 1200, "height": 630})
            await page.goto(f"{BASE}/{lang}")
            await page.add_style_tag(content=".hdr,.acts,nextjs-portal{display:none!important}.hero-grid{min-height:630px!important}.hero-sky{height:630px}")
            await page.wait_for_timeout(500)
            await page.screenshot(path=str(OUT / f"home-{lang}.jpg"), type="jpeg", quality=86)
        jobs = [(m, l, k) for m in MODELS for l in T for k in ("og", "post")]
        await asyncio.gather(*[worker(ctx, jobs) for _ in range(4)])
        await b.close()

asyncio.run(main())
