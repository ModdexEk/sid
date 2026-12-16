#!/usr/bin/env python3
"""Собирает Bitrix-пакет SIDPLUS из самодостаточного SIDPLUS.html.

Скрипт не меняет исходник. Он:
  * вытаскивает шрифты, фотографии, логотипы и схемы в файлы шаблона;
  * разносит CSS, данные серий и логику по отдельным файлам;
  * режет лендинг на включаемые области Битрикса.

PHP-обвязка шаблона (header.php, footer.php, меню и т.д.) лежит в пакете
отдельно и этим скриптом не генерируется.

Запуск: python tools/build_bitrix_template.py
"""

from __future__ import annotations

import base64
import hashlib
import re
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "SIDPLUS.html"
PACKAGE = ROOT / "bitrix-template-sidplus-v3"
TEMPLATE_ID = "sidplus_v3"
TEMPLATE_URL = f"/local/templates/{TEMPLATE_ID}"
TEMPLATE = PACKAGE / "local" / "templates" / TEMPLATE_ID


def require(condition: bool, message: str) -> None:
    if not condition:
        raise AssertionError(message)


def write_bytes(path: Path, data: bytes) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)


def write_text(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8", newline="\n")


def slice_between(text: str, start: str, end: str) -> str:
    """Вернуть фрагмент от start включительно до end (не включая end)."""
    s = text.index(start)
    e = text.index(end, s + len(start))
    return text[s:e]


def build() -> None:
    source = SOURCE.read_text(encoding="utf-8")
    source_sha = hashlib.sha256(SOURCE.read_bytes()).hexdigest()

    styles = re.findall(r"(?s)<style>(.*?)</style>", source)
    scripts = re.findall(r"(?s)<script[^>]*>(.*?)</script>", source)
    require(len(styles) == 1, "Ожидался один <style>")
    require(len(scripts) == 2, "Ожидались два <script>")
    css, models_js, app_js = styles[0], scripts[0], scripts[1]

    # ------------------------------------------------------------------ fonts
    font_rules = list(re.finditer(r'url\("data:font/woff2;base64,([A-Za-z0-9+/=]+)"\)', css))
    require(len(font_rules) == 2, "Ожидались два встроенных woff2")
    font_names = ["golos-text-var.woff2", "golos-text-var-cyrillic.woff2"]
    for match, name in zip(font_rules, font_names):
        data = base64.b64decode(match.group(1))
        require(data[:4] == b"wOF2", f"{name}: не woff2")
        write_bytes(TEMPLATE / "fonts" / name, data)
        css = css.replace(match.group(0), f'url("fonts/{name}")')
    require("data:font" not in css, "В CSS остался встроенный шрифт")
    write_text(TEMPLATE / "template_styles.css", css)

    # --------------------------------------------------------- данные серий
    # 18 фотографий галерей лежат в первом скрипте в порядке серий.
    series = ["outside", "thermo", "base", "aqua", "strong", "hangar"]
    photo_number = 0

    def replace_model_photo(match: re.Match[str]) -> str:
        nonlocal photo_number
        key, index = series[photo_number // 3], photo_number % 3 + 1
        require(photo_number < 18, "Лишняя фотография в models")
        data = base64.b64decode(match.group(1), validate=True)
        require(data[:4] == b"RIFF" and data[8:12] == b"WEBP", f"{key}-{index}: не webp")
        name = f"models/{key}-{index}.webp"
        write_bytes(TEMPLATE / "images" / name, data)
        photo_number += 1
        return f"{TEMPLATE_URL}/images/{name}"

    models_out = re.sub(
        r"data:image/webp;base64,([A-Za-z0-9+/=]+)",
        replace_model_photo,
        models_js,
    )
    require(photo_number == 18, "Найдено не 18 фотографий галерей")
    require("base64," not in models_out, "В models.js остался base64")
    # Сохраняем исходный объёмный комментарий и const models:
    # script.js, как и раньше, получает models из области видимости скрипта.
    write_text(TEMPLATE / "js" / "models.js", models_out.lstrip("\n"))
    write_text(TEMPLATE / "js" / "script.js", app_js.lstrip("\n"))

    # ------------------------------------------------- изображения в разметке
    # Порядок вхождений data:image в HTML (шрифты уже обработаны отдельно).
    html_assets = [
        ("image/svg+xml", "favicon.svg"),
        ("image/svg+xml", "logo-sidplus.svg"),
        ("image/webp", "hero.webp"),
        ("image/svg+xml", "logo-shtromat.svg"),
        ("image/webp", "catalog/production.webp"),
        ("image/svg+xml", "sketches/production.svg"),
        ("image/webp", "catalog/cold.webp"),
        ("image/svg+xml", "sketches/cold.svg"),
        ("image/webp", "catalog/wash.webp"),
        ("image/svg+xml", "sketches/wash.svg"),
        ("image/webp", "catalog/wide.webp"),
        ("image/svg+xml", "sketches/wide.svg"),
        ("image/webp", "catalog/hangar.webp"),
        ("image/svg+xml", "sketches/hangar.svg"),
        ("image/webp", "about.webp"),
        ("image/svg+xml", "logo-sidplus.svg"),  # логотип в подвале = логотип в шапке
        ("image/svg+xml", "logo-sidplus-print.svg"),
        ("image/svg+xml", "measurement-drawing.svg"),
    ]
    # Разметку отделяем от скриптов: фотографии галерей уже вынесены выше.
    scripts_at = source.index("<script", source.index("</footer>"))
    markup = source[:scripts_at]
    tail = source[scripts_at:]
    pattern = re.compile(r"data:(image/(?:webp|svg\+xml));base64,([A-Za-z0-9+/=]+)")
    matched = list(pattern.finditer(markup))
    require(len(matched) == len(html_assets), f"В HTML найдено {len(matched)} data:image")
    stored: dict[str, str] = {}
    cursor = 0
    clean_parts: list[str] = []
    for n, (match, (mime, name)) in enumerate(zip(matched, html_assets)):
        require(match.group(1) == mime, f"HTML-ассет #{n}: тип {match.group(1)} вместо {mime}")
        data = base64.b64decode(match.group(2), validate=True)
        digest = hashlib.sha256(data).hexdigest()
        target = TEMPLATE / "images" / name
        if name in stored:
            require(stored[name] == digest, f"{name}: одинаковое имя для разных файлов")
        else:
            if mime == "image/webp":
                require(data[:4] == b"RIFF" and data[8:12] == b"WEBP", f"{name}: не webp")
            else:
                require(b"<svg" in data[:200], f"{name}: не svg")
            write_bytes(target, data)
            stored[name] = digest
        clean_parts.append(markup[cursor:match.start()])
        clean_parts.append(f"{TEMPLATE_URL}/images/{name}")
        cursor = match.end()
    clean_parts.append(markup[cursor:])
    clean_markup = "".join(clean_parts)
    # В CSS остаётся только маленькая percent-кодированная SVG-стрелка;
    # никаких base64-вложений в разметке и стилях быть не должно.
    require(";base64," not in clean_markup[clean_markup.index('<body id="top">'):], "В разметке остался base64")
    clean = clean_markup + tail

    # ---------------------------------------------------- включаемые области
    includes = PACKAGE / "include" / "sidplus"
    main_inner = slice_between(clean, '<main id="main">', "</main>")
    main_inner = main_inner[len('<main id="main">'):].strip()

    starts = [
        ("hero.php", '<section class="hero" aria-labelledby="headline">'),
        ("benefits.php", '<div class="benefits">'),
        ("catalog.php", '<section class="wrap catalog section" id="products"'),
        ("about.php", '<section class="about" id="about"'),
        ("process.php", '<section class="wrap section process" id="process"'),
        ("contact.php", '<section class="contact section" id="contact"'),
    ]
    positions = []
    for filename, marker in starts:
        require(main_inner.count(marker) == 1, f"{filename}: маркер не уникален")
        positions.append(main_inner.index(marker))
    require(positions == sorted(positions), "Секции идут не в том порядке")
    require(main_inner[: positions[0]] == "", "Перед hero есть неожиданный контент")
    ends = positions[1:] + [len(main_inner)]
    for (filename, _), start, end in zip(starts, positions, ends):
        chunk = main_inner[start:end].strip() + "\n"
        require(len(chunk) > 100, f"{filename}: подозрительно пустой")
        write_text(includes / filename, chunk)

    symbols = slice_between(clean, '<svg class="symbols"', "</svg>") + "</svg>"
    require(symbols.count("<symbol") == 6, "Спрайт символов неполный")
    write_text(TEMPLATE / "include" / "symbols.php", "\n" + symbols + "\n")

    dialogs = slice_between(clean, '<dialog id="detail"', "<script>").rstrip()
    require(dialogs.count("<dialog") == 4 and dialogs.endswith("</dialog>"), "Диалоги неполные")
    write_text(TEMPLATE / "include" / "dialogs.php", "\n" + dialogs + "\n\n")

    print("source:", SOURCE.name, "sha256:", source_sha)
    print("css:", len(css.encode("utf-8")), "bytes")
    print("js models:", len(models_out.encode("utf-8")), "bytes; app:", len(app_js.encode("utf-8")), "bytes")
    print("images written:", sum(1 for _ in (TEMPLATE / "images").rglob("*") if _.is_file()))
    print("includes:", ", ".join(name for name, _ in starts))


if __name__ == "__main__":
    try:
        build()
    except AssertionError as error:
        print("BUILD ERROR:", error, file=sys.stderr)
        raise SystemExit(1)
