#!/usr/bin/env python3
"""Arma la carta que aguanta un apagón, con el diseño de la web del restaurante.

Lee los platos de ../datos.js y el diseño de ../estilo.css.
  python3 armar.py [AAAA-MM-DD]                    escribe index.html e img/ (la web; sw.js la guarda en el teléfono)
  python3 armar.py [AAAA-MM-DD] --archivo RUTA     escribe un solo archivo con fotos y letras dentro
Requiere Node y Pillow.
"""
import base64, datetime, hashlib, html, io, json, pathlib, re, subprocess, sys
from PIL import Image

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


def foto(nombre, w, h, q, centro=.5):
    im = Image.open(RAIZ / "img" / f"{nombre}.webp").convert("RGB")
    W, H = im.size
    if W / H > w / h:
        c = round(H * w / h); x = (W - c) // 2; im = im.crop((x, 0, x + c, H))
    else:
        c = round(W * h / w); y = round((H - c) * centro); im = im.crop((0, y, W, y + c))
    out = io.BytesIO(); im.resize((w, h), Image.LANCZOS).save(out, "WEBP", quality=q, method=6)
    if SUELTO:
        return b64(out.getvalue(), "image/webp")
    # el nombre cambia si cambia la foto: así el teléfono nunca mezcla una carta nueva con fotos viejas
    ruta = f"img/{nombre}.{hashlib.sha256(out.getvalue()).hexdigest()[:8]}.webp"
    (AQUI / ruta).write_bytes(out.getvalue())
    return ruta


def letra(archivo):
    return b64((RAIZ / "fonts" / archivo).read_bytes(), "font/woff2") if SUELTO else "../fonts/" + archivo


def estilo():
    return re.sub(r"url\(fonts/([^)]+)\)", lambda m: f"url({letra(m[1])})", (RAIZ / "estilo.css").read_text("utf8"))


def alergenos(lista, l):
    return ", ".join(D[l]["all"][a] for a in lista)


def plato(d, primero):
    k, _, precio, marcas, al = d
    es, en = D["es"]["dish"][k], D["en"]["dish"][k]
    w, h, q = (760, 844, 44) if primero else (600, 667, 42)  # el primero de cada parte se ve más grande en computadora
    nota = dos("Contiene: " + alergenos(al, "es"), "Contains: " + alergenos(al, "en")) if al else dos("Sin alérgenos declarados", "No allergens listed")
    return (f'<li class="dish" data-id="{k}" data-p="{precio}" data-m="{marcas}"><span class="ph"><img src="{foto(k, w, h, q)}" width="{w}" height="{h}" alt="" loading="lazy"></span>'
            f'<div class="t"><span>{dos(e(es[0]), e(en[0]))}</span><span>${precio}</span></div><p>{dos(e(es[1]), e(en[1]))}</p><div class="a"><small>{nota}</small></div></li>')


def parte(i, c):
    ps = [plato(d, not n) for n, d in enumerate(d for d in D["menu"] if d[1] == c)]
    return f'<section id="{c}" aria-labelledby="t-{c}"><h3 id="t-{c}">{dos(D["es"]["cat"][c], D["en"]["cat"][c])}</h3><ul class="dishes{" alt" if i % 2 else ""}">' + "\n".join(ps) + "</ul></section>"


def papel(c):
    filas = ""
    for k, _, precio, _, al in (d for d in D["menu"] if d[1] == c):
        es, en = D["es"]["dish"][k], D["en"]["dish"][k]
        nota = f'<small>{alergenos(al, "es")} <i lang="en">/ {alergenos(al, "en")}</i></small>' if al else ""
        filas += f'<li><p class="nb"><b>{e(es[0])}</b><b>${precio}</b></p><p class="i" lang="en">{e(en[0])}</p><p>{e(es[1])}. <span lang="en">{e(en[1])}.</span></p>{nota}</li>'
    return f'<div class="gp"><h2>{D["es"]["cat"][c]} <i lang="en">{D["en"]["cat"][c]}</i></h2><ul>{filas}</ul></div>'


nav = "".join(f'<a class="chip" href="#{c}">{dos(D["es"]["cat"][c], D["en"]["cat"][c])}</a>' for c in D["cats"])
if not SUELTO:
    (AQUI / "img").mkdir(exist_ok=True)
    for f in (AQUI / "img").glob("*.webp"):
        f.unlink()
P = (AQUI / "plantilla.html").read_text("utf8")
for k, v in {
    "ESTILO": estilo(),
    "PRECARGA": "" if SUELTO else "".join(f'\n<link rel="preload" href="../fonts/{f}.woff2" as="font" type="font/woff2" crossorigin>' for f in ("bodoni-500", "bodoni-500i", "figtree-400")),
    "PORTADA_M": foto("portada-m", 780, 934, 40), "PORTADA": foto("portada", 1280, 800, 38), "FUEGO": foto("fuego", 1100, 672, 38), "NAV": nav, "PARTES": "\n".join(parte(i, c) for i, c in enumerate(D["cats"])),
    "PAPEL_A": "".join(map(papel, ["ent", "mar"])), "PAPEL_B": "".join(map(papel, ["len", "pos"])), "PAPEL_C": papel("beb"),
    "LOGO": b64((RAIZ / "logo.svg").read_bytes(), "image/svg+xml"),
    "FECHA_ES": DIA["es"], "FECHA_EN": DIA["en"],
}.items():
    P = P.replace("{{" + k + "}}", v)
(SUELTO or AQUI / "index.html").write_text(P, "utf8")
print(len(P.encode()) // 1024, "KB")
