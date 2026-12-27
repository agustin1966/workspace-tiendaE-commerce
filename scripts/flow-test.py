"""Prueba end-to-end del flujo de compra en AUREA."""
import re

from playwright.sync_api import sync_playwright

errors = []

with sync_playwright() as p:
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport={"width": 1440, "height": 1000})
    page = ctx.new_page()
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))

    # 1. Detalle de producto: añadir al carrito
    page.goto("http://localhost:3000/producto/jarron-duna", wait_until="networkidle")
    page.get_by_role("button", name="Añadir al carrito").click()
    page.wait_for_timeout(600)
    assert page.locator("text=Jarrón Duna añadido al carrito").count() > 0, "no aparece el toast"
    print("OK  añadir al carrito desde detalle")

    # 2. Carrito: sumar una unidad
    page.goto("http://localhost:3000/carrito", wait_until="networkidle")
    page.wait_for_selector("text=Resumen del pedido")
    page.get_by_role("button", name="Aumentar cantidad").click()
    page.wait_for_timeout(300)
    total_txt = page.locator("aside").inner_text().replace("\xa0", " ")
    assert "136,00 €" in total_txt, f"total inesperado: {total_txt}"
    print("OK  carrito: cantidades y totales")
    page.screenshot(path="/tmp/render/carrito2.png", full_page=True)

    # 3. Checkout: completar formulario
    page.goto("http://localhost:3000/checkout", wait_until="networkidle")
    page.wait_for_selector("text=Tu pedido")
    page.fill("#nombre", "María García")
    page.fill("#email", "maria@test.com")
    page.fill("#telefono", "+34 600 000 000")
    page.fill("#direccion", "Calle del Almendro 12, 3ºB")
    page.fill("#ciudad", "Madrid")
    page.fill("#codigoPostal", "28001")
    page.get_by_role("button", name="Express").click()
    page.wait_for_timeout(300)
    page.screenshot(path="/tmp/render/checkout2.png", full_page=True)

    # 4. Enviar pedido
    page.get_by_role("button", name=re.compile("Confirmar pedido")).click()
    page.wait_for_url(re.compile(r"/pedido/AUR-"), timeout=15000)
    page.wait_for_selector("text=Resumen del pedido")
    print("OK  pedido creado ->", page.url)
    page.screenshot(path="/tmp/render/pedido2.png", full_page=True)

    # 5. Carrito vacío tras la compra
    page.goto("http://localhost:3000/carrito", wait_until="networkidle")
    page.wait_for_selector("text=Tu carrito está vacío")
    print("OK  carrito vacío tras confirmar")

    ctx.close()
    browser.close()

print("ERRORES DE CONSOLA:", errors if errors else "ninguno")
