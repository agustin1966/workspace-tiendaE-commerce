"""Capturas de pantalla de AUREA para revisión visual."""
import json
import os

from playwright.sync_api import sync_playwright

OUT = "/tmp/render"
os.makedirs(OUT, exist_ok=True)

errors = []

with sync_playwright() as p:
    browser = p.chromium.launch()

    ctx = browser.new_context(viewport={"width": 1440, "height": 1000})
    page = ctx.new_page()
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))

    page.goto("http://localhost:3000/", wait_until="networkidle")
    page.screenshot(path=f"{OUT}/home.png", full_page=True)

    # Añadir al carrito desde la tarjeta (botón rápido)
    page.locator('button[aria-label^="Añadir"]').first.click()
    page.wait_for_timeout(500)
    page.screenshot(path=f"{OUT}/toast.png")

    page.goto("http://localhost:3000/tienda", wait_until="networkidle")
    page.screenshot(path=f"{OUT}/tienda.png", full_page=True)

    page.goto("http://localhost:3000/producto/jarron-atlas", wait_until="networkidle")
    page.screenshot(path=f"{OUT}/producto.png", full_page=True)

    page.goto("http://localhost:3000/carrito", wait_until="networkidle")
    page.wait_for_selector("text=Resumen del pedido")
    page.screenshot(path=f"{OUT}/carrito.png", full_page=True)

    page.goto("http://localhost:3000/checkout", wait_until="networkidle")
    page.wait_for_selector("text=Tu pedido")
    page.screenshot(path=f"{OUT}/checkout.png", full_page=True)

    page.goto("http://localhost:3000/pedido/AUR-7CE48YP", wait_until="networkidle")
    page.screenshot(path=f"{OUT}/pedido.png", full_page=True)

    page.goto("http://localhost:3000/ayuda", wait_until="networkidle")
    page.screenshot(path=f"{OUT}/ayuda.png", full_page=False)

    ctx.close()

    # Móvil
    ctx_m = browser.new_context(viewport={"width": 390, "height": 844})
    mobile = ctx_m.new_page()
    mobile.goto("http://localhost:3000/", wait_until="networkidle")
    mobile.screenshot(path=f"{OUT}/mobile-home.png")
    mobile.click('button[aria-label="Abrir menú"]')
    mobile.wait_for_timeout(400)
    mobile.screenshot(path=f"{OUT}/mobile-menu.png")
    mobile.goto("http://localhost:3000/tienda", wait_until="networkidle")
    mobile.screenshot(path=f"{OUT}/mobile-tienda.png")
    ctx_m.close()

    browser.close()

print("ERRORES DE CONSOLA:")
print(json.dumps(errors, ensure_ascii=False, indent=1))
print("Capturas en", OUT)
