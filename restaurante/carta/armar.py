#!/usr/bin/env python3
"""Arma la carta que aguanta un apagón: un solo archivo con textos, fotos y letras dentro.

Lee los platos de ../datos.js y escribe index.html. Uso: python3 armar.py [AAAA-MM-DD]
Requiere Node y Pillow. sw.js guarda index.html en el teléfono al abrirlo por primera vez.
"""
import base64, datetime, html, io, json, pathlib, subprocess, sys
from PIL import Image

AQUI = pathlib.Path(__file__).resolve().parent
RAIZ = AQUI.parent
FECHA = datetime.date.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else datetime.date.today()
MES = {"es": "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split(),
       "en": "January February March April May June July August September October November December".split()}
DIA = {"es": f"{FECHA.day} de {MES['es'][FECHA.month - 1]} de {FECHA.year}", "en": f"{FECHA.day} {MES['en'][FECHA.month - 1]} {FECHA.year}"}
GRANDES = {"tartar", "arroz", "costillas", "tartaletas", "coctel"}  # el plato que abre cada parte

js = 'const s=require("fs").readFileSync(process.argv[1],"utf8");const M=new Function(s+";return MYL")();console.log(JSON.stringify({menu:M.menu,cats:M.cats,es:M.tx.es,en:M.tx.en}))'
D = json.loads(subprocess.check_output(["node", "-e", js, str(RAIZ / "datos.js")], text=True))
e = html.escape


def dos(es, en):
    return f'<span class="s" lang="es">{es}</span><span class="e" lang="en">{en}</span>'


def b64(datos, tipo):
    return f"data:{tipo};base64," + base64.b64encode(datos).decode()


def foto(nombre, w, h, q, centro=.5):
    im = Image.open(RAIZ / "img" / f"{nombre}.webp").convert("RGB")
    W, H = im.size
    if W / H > w / h:
        c = round(H * w / h); x = (W - c) // 2; im = im.crop((x, 0, x + c, H))
    else:
        c = round(W * h / w); y = round((H - c) * centro); im = im.crop((0, y, W, y + c))
    out = io.BytesIO(); im.resize((w, h), Image.LANCZOS).save(out, "WEBP", quality=q, method=6)
    return b64(out.getvalue(), "image/webp")


def letra(archivo):
    return b64((RAIZ / "fonts" / archivo).read_bytes(), "font/woff2")


def alergenos(lista, l):
    return ", ".join(D[l]["all"][a] for a in lista)


def plato(d):
    k, _, precio, marcas, al = d
    es, en = D["es"]["dish"][k], D["en"]["dish"][k]
    g = k in GRANDES
    w, h, q = (640, 480, 46) if g else (260, 260, 48)
    img = f'<img src="{foto(k, w, h, q)}" width="{w}" height="{h}" alt="">'
    notas = []
    if "v" in marcas: notas.append(dos("Vegetariano", "Vegetarian"))
    if "g" in marcas: notas.append(dos("Sin gluten", "Gluten free"))
    if al: notas.append(dos("Contiene " + alergenos(al, "es"), "Contains " + alergenos(al, "en")))
    pie = f'<p class="al">{" · ".join(notas)}</p>' if notas else ""
    return (f'<li class="{"gr" if g else "ch"}" data-id="{k}">{img}<div><h3>{dos(e(es[0]), e(en[0]))}</h3><p class="de">{dos(e(es[1]), e(en[1]))}</p>{pie}'
            f'<p class="pr"><b>${precio}</b></p></div></li>')


def parte(c):
    ps = sorted((d for d in D["menu"] if d[1] == c), key=lambda d: d[0] not in GRANDES)
    return f'<section id="{c}" aria-labelledby="t-{c}"><h2 id="t-{c}">{dos(D["es"]["cat"][c], D["en"]["cat"][c])}</h2><ul>' + "\n".join(map(plato, ps)) + "</ul></section>"


def papel(c):
    filas = ""
    for k, _, precio, _, al in (d for d in D["menu"] if d[1] == c):
        es, en = D["es"]["dish"][k], D["en"]["dish"][k]
        nota = f'<small>{alergenos(al, "es")} <i lang="en">/ {alergenos(al, "en")}</i></small>' if al else ""
        filas += f'<li><p class="n"><b>{e(es[0])}</b><b>${precio}</b></p><p class="i" lang="en">{e(en[0])}</p><p>{e(es[1])}. <span lang="en">{e(en[1])}.</span></p>{nota}</li>'
    return f'<div class="gp"><h2>{D["es"]["cat"][c]} <i lang="en">{D["en"]["cat"][c]}</i></h2><ul>{filas}</ul></div>'


nav = "".join(f'<a href="#{c}">{dos(D["es"]["cat"][c], D["en"]["cat"][c])}</a>' for c in D["cats"])
P = (AQUI / "plantilla.html").read_text("utf8")
for k, v in {
    "BODONI_I": letra("bodoni-500i.woff2"), "BODONI": letra("bodoni-500.woff2"), "FIGTREE_B": letra("figtree-600.woff2"), "FIGTREE": letra("figtree-400.woff2"),
    "PORTADA": foto("portada", 1000, 626, 38), "NAV": nav, "PARTES": "\n".join(map(parte, D["cats"])),
    "PAPEL_A": "".join(map(papel, ["ent", "mar"])), "PAPEL_B": "".join(map(papel, ["len", "pos"])), "PAPEL_C": papel("beb"),
    "LOGO": b64((RAIZ / "logo.svg").read_bytes(), "image/svg+xml"),
    "FECHA_ES": DIA["es"], "FECHA_EN": DIA["en"],
}.items():
    P = P.replace("{{" + k + "}}", v)
(AQUI / "index.html").write_text(P, "utf8")
print(len(P.encode()) // 1024, "KB")
