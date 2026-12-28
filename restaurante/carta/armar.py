#!/usr/bin/env python3
"""Arma la carta que aguanta un apagón, con el diseño de la web del restaurante.

Lee los platos de ../datos.js y las letras y fotos de la web del restaurante.
  python3 armar.py [AAAA-MM-DD]                    escribe index.html e img/ (la web; sw.js la guarda en el teléfono)
  python3 armar.py [AAAA-MM-DD] --archivo RUTA     escribe un solo archivo con fotos y letras dentro
Requiere Node, Pillow y NumPy.
"""
import base64, datetime, hashlib, html, io, json, pathlib, re, subprocess, sys
import numpy as np
from PIL import Image, ImageOps

AQUI = pathlib.Path(__file__).resolve().parent
RAIZ = AQUI.parent
args = sys.argv[1:]
SUELTO = pathlib.Path(args[args.index("--archivo") + 1]) if "--archivo" in args else None
FECHA = datetime.date.fromisoformat(args[0]) if args and args[0][:2].isdigit() else datetime.date.today()
MES = {"es": "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split(),
       "en": "January February March April May June July August September October November December".split()}
DIA = {"es": f"{FECHA.day} de {MES['es'][FECHA.month - 1]} de {FECHA.year}", "en": f"{FECHA.day} {MES['en'][FECHA.month - 1]} {FECHA.year}"}
js = 'const s=require("fs").readFileSync(process.argv[1],"utf8");const M=new Function(s+";return MYL")();console.log(JSON.stringify({menu:M.menu,cats:M.cats,es:M.tx.es,en:M.tx.en}))'
D = json.loads(subprocess.check_output(["node", "-e", js, str(RAIZ / "datos.js")], text=True))
e = html.escape


def dos(es, en):
    return f'<span class="s" lang="es">{es}</span><span class="e" lang="en">{en}</span>'


def b64(datos, tipo):
    return f"data:{tipo};base64," + base64.b64encode(datos).decode()


CLARAS = {"tartar", "salmon", "tartaletas", "chocolate", "mojito", "tinto"}  # fotos de fondo claro: se oscurecen más


def luz(im, clara):
    """La misma luz para todas las fotos: cálida, algo menos saturada y con los bordes en penumbra."""
    a = np.asarray(im, dtype=np.float32) / 255
    if clara:
        a = a ** 1.55 * .86
    gris = a.mean(2, keepdims=True)
    a = np.clip(gris + (a - gris) * (.94 if clara else .9), 0, 1)
    a = (a * a * (3 - 2 * a) * .35 + a * .65) * np.array([1.04, .965, .87] if clara else [1.03, .985, .93], dtype=np.float32)
    h, w = a.shape[:2]
    y, x = np.ogrid[-1:1:h * 1j, -1:1:w * 1j]
    borde = 1 - np.clip(np.sqrt((x * x + y * y) * .9) - .45, 0, 1) ** 1.25 * (.95 if clara else .6)
    return Image.fromarray((np.clip(a * borde[..., None].astype(np.float32), 0, 1) * 255).astype("uint8"))


def foto(nombre, w, h, q, centro=(.5, .5)):
    im = ImageOps.fit(Image.open(RAIZ / "img" / f"{nombre}.webp").convert("RGB"), (w, h), Image.LANCZOS, centering=centro)
    out = io.BytesIO(); luz(im, nombre in CLARAS).save(out, "WEBP", quality=q, method=6)
    if SUELTO:
        return b64(out.getvalue(), "image/webp")
    # el nombre cambia si cambia la foto: así el teléfono nunca mezcla una carta nueva con fotos viejas
    ruta = f"img/{nombre}.{hashlib.sha256(out.getvalue()).hexdigest()[:8]}.webp"
    (AQUI / ruta).write_bytes(out.getvalue())
    return ruta


def letra(archivo):
    return b64((RAIZ / "fonts" / archivo).read_bytes(), "font/woff2") if SUELTO else "../fonts/" + archivo


def letras():
    cual = [("Bodoni", 500, "normal", "bodoni-500"), ("Bodoni", 500, "italic", "bodoni-500i"), ("Figtree", 400, "normal", "figtree-400"), ("Figtree", 600, "normal", "figtree-600")]
    return "\n".join(f'@font-face{{font-family:{f};src:url({letra(a + ".woff2")}) format("woff2");font-weight:{p};font-style:{e};font-display:swap}}' for f, p, e, a in cual)


def alergenos(lista, l):
    return ", ".join(D[l]["all"][a] for a in lista)


# escena que abre cada parte: foto, encuadre, título y frase en los dos idiomas
ESCENAS = {
    "ent": ("mesa", (.5, .55), "Para <i>empezar</i>", "To <i>start</i>", "Algo para compartir mientras llegan los demás", "Something to share while the others arrive"),
    "mar": ("terraza", (.6, .5), "Del <i>mar</i>", "The <i>sea</i>", "Vista al agua y atardecer", "Water views and sunset"),
    "len": ("fuego", (.35, .4), "De la <i>leña</i>", "The <i>fire</i>", "Todo pasa por el fuego delante de ti", "Everything meets the fire right in front of you"),
    "pos": ("tartaletas", (.5, .4), "<i>Postres</i>", "<i>Desserts</i>", "Para alargar la sobremesa", "To stay a little longer"),
    "beb": ("salon", (.5, .5), "<i>Bebidas</i>", "<i>Drinks</i>", "Un buen trago antes de cenar", "A good drink before dinner"),
}


def plato(d, primero):
    k, _, precio, marcas, al = d
    es, en = D["es"]["dish"][k], D["en"]["dish"][k]
    w, h, q = (760, 950, 42) if primero else (560, 747, 42)  # el primero de cada parte se ve más grande
    nota = f'<p class="al">{dos("Contiene " + alergenos(al, "es"), "Contains " + alergenos(al, "en"))}</p>' if al else ""
    return (f'<li data-id="{k}" data-p="{precio}" data-m="{marcas}"><div class="ph"><img src="{foto(k, w, h, q)}" width="{w}" height="{h}" alt="" loading="lazy"></div>'
            f'<div class="t"><h3>{dos(e(es[0]), e(en[0]))}</h3><p class="pr bo">${precio}</p></div><p class="de">{dos(e(es[1]), e(en[1]))}</p>{nota}</li>')


def parte(i, c):
    f, centro, es, en, fes, fen = ESCENAS[c]
    ps = [plato(d, not n) for n, d in enumerate(d for d in D["menu"] if d[1] == c)]
    larga = ' class="lar"' if c in ("ent", "len") else ""
    return (f'<section class="parte{" alt" if i % 2 else ""}" id="{c}" aria-labelledby="t-{c}"><div class="esc"><img src="{foto(f, 1200, 760, 38, centro)}" width="1200" height="760" alt="" loading="lazy">'
            f'<div><h2 id="t-{c}"><span{larga}>{dos(es, en)}</span></h2><p>{dos(fes, fen)}</p></div></div><ul class="pl">' + "\n".join(ps) + "</ul></section>")


def papel(c):
    filas = ""
    for k, _, precio, _, al in (d for d in D["menu"] if d[1] == c):
        es, en = D["es"]["dish"][k], D["en"]["dish"][k]
        nota = f'<small>{alergenos(al, "es")} <i lang="en">/ {alergenos(al, "en")}</i></small>' if al else ""
        filas += f'<li><p class="nb"><b>{e(es[0])}</b><b>${precio}</b></p><p class="i" lang="en">{e(en[0])}</p><p>{e(es[1])}. <span lang="en">{e(en[1])}.</span></p>{nota}</li>'
    return f'<div class="gp"><h2>{D["es"]["cat"][c]} <i lang="en">{D["en"]["cat"][c]}</i></h2><ul>{filas}</ul></div>'


nav = "".join(f'<a href="#{c}">{dos(D["es"]["cat"][c], D["en"]["cat"][c])}</a>' for c in D["cats"])
if not SUELTO:
    (AQUI / "img").mkdir(exist_ok=True)
    for f in (AQUI / "img").glob("*.webp"):
        f.unlink()
P = (AQUI / "plantilla.html").read_text("utf8")
for k, v in {
    "LETRAS": letras(),
    "PRECARGA": "" if SUELTO else "".join(f'\n<link rel="preload" href="../fonts/{f}.woff2" as="font" type="font/woff2" crossorigin>' for f in ("bodoni-500", "bodoni-500i", "figtree-400")),
    "PORTADA_M": foto("portada-m", 780, 1200, 40), "PORTADA": foto("portada", 1400, 875, 38), "NAV": nav, "PARTES": "\n".join(parte(i, c) for i, c in enumerate(D["cats"])),
    "PAPEL_A": "".join(map(papel, ["ent", "mar"])), "PAPEL_B": "".join(map(papel, ["len", "pos"])), "PAPEL_C": papel("beb"),
    "LOGO": b64((RAIZ / "logo.svg").read_bytes(), "image/svg+xml"),
    "FECHA_ES": DIA["es"], "FECHA_EN": DIA["en"],
}.items():
    P = P.replace("{{" + k + "}}", v)
(SUELTO or AQUI / "index.html").write_text(P, "utf8")
print(len(P.encode()) // 1024, "KB")
