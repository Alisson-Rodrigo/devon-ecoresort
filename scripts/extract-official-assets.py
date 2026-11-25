"""Extract Devon presentation assets without modifying either source PDF.

Usage: python scripts/extract-official-assets.py SLIDES.pdf TCC.pdf
Requires PyMuPDF and Pillow in the Python environment.
"""

import argparse
import json
import re
from pathlib import Path
from xml.etree import ElementTree as ET

import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "assets" / "official"
BRAND = ROOT / "public" / "brand"
SVG = "http://www.w3.org/2000/svg"
XLINK = "http://www.w3.org/1999/xlink"
ET.register_namespace("", SVG)
ET.register_namespace("xlink", XLINK)

# Page numbers are the physical PDF pages, including the cover.
SLIDE_IMAGES = [
    ("landscape", "capadocia-capa", 1, 1026, "Afloramentos rochosos na capa", "Referência editorial; verificar crédito e autorização"),
    ("geology", "relevo-ruiniforme", 7, 98, "Formações ruiniformes com vegetação e água em primeiro plano", "Origem geológica; reprodução de redes sociais"),
    ("geology", "afloramento-rochoso", 8, 102, "Lajedo e pináculos da Capadócia Nordestina", "Origem geológica; reprodução de redes sociais"),
    ("landscape", "cascata-atrativos", 9, 1098, "Cascata no conjunto de atrativos", "Contexto turístico; confirmar autoria e local"),
    ("masterplan", "mapa-america-do-sul", 6, 1068, "Inserção sul-americana", "Localização territorial"),
    ("masterplan", "mapa-brasil", 6, 1073, "Mapa em escala nacional", "Localização territorial"),
    ("masterplan", "mapa-piaui", 6, 1076, "Piauí e contexto regional", "Localização territorial"),
    ("masterplan", "mapa-acesso-regional", 22, 199, "Mapa circular do acesso regional e PI-245", "Localização territorial"),
    ("masterplan", "mapa-municipio", 22, 200, "Mapa de contexto municipal", "Localização territorial"),
    ("masterplan", "mapa-terreno", 23, 206, "Polígono e entorno do terreno escolhido", "Localização territorial"),
    ("masterplan", "condicionantes-ambientais", 24, 212, "Síntese das condicionantes ambientais", "Contexto da implantação"),
    ("masterplan", "implantacao-geral", 26, 221, "Implantação humanizada do conjunto", "Base de leitura da implantação"),
    ("reception", "planta-recepcao", 29, 271, "Planta humanizada numerada da recepção", "Parear com legenda do slide 29"),
    ("restaurant", "planta-restaurante", 30, 276, "Planta humanizada numerada do restaurante", "Parear com legenda do slide 30"),
    ("architecture", "volumetria-recepcao-restaurante-01", 31, 281, "Vista volumétrica do bloco recepção e restaurante", "Comparação entre desenhos e volumetrias"),
    ("architecture", "volumetria-recepcao-restaurante-02", 31, 282, "Segundo ângulo do bloco recepção e restaurante", "Comparação entre desenhos e volumetrias"),
    ("floorplans", "planta-servico", 32, 286, "Planta humanizada do setor de serviço", "Parear com legenda do slide 32"),
    ("architecture", "volumetria-servico", 33, 291, "Vista volumétrica do setor de serviço", "Arquitetura em camadas"),
    ("leisure", "planta-lazer-terreo", 34, 295, "Planta do lazer com piscinas, bar e apoios", "Parear com legenda do slide 34"),
    ("wellness", "planta-lazer-bem-estar", 35, 300, "Academia, brinquedoteca, jogos, spa, salas de massagem e sauna", "Parear com legenda do slide 35"),
    ("leisure", "volumetria-lazer", 36, 305, "Vista volumétrica da área de lazer e piscinas", "Arquitetura em camadas"),
    ("architecture", "aerea-conjunto", 43, 345, "Vista oblíqua geral com via e edificações", "Contexto arquitetônico"),
    ("architecture", "aerea-chegada-lazer", 44, 348, "Vista elevada do acesso, bloco central e piscinas", "Contexto arquitetônico"),
]

TCC_IMAGES = [
    ("geology", "figura-01-capadocia", 22, 252, "Figura 01, Capadócia Nordestina, Rocha (2026)", "Fotografia autoral para a origem geológica"),
    ("geology", "figura-03-cidade-encantada", 23, 256, "Figura 03, Cidade Encantada, Rocha (2026)", "Fotografia autoral para a origem geológica"),
    ("geology", "figura-04-tres-irmaos", 24, 259, "Figura 04, Picos dos Três Irmãos, Rocha (2026)", "Fotografia autoral para a origem geológica"),
    ("landscape", "levantamento-terreno-01", 83, 419, "Levantamento de campo, vista do terreno", "Contexto do sítio"),
    ("landscape", "levantamento-terreno-02", 83, 420, "Levantamento de campo, acesso rural", "Contexto do sítio"),
    ("landscape", "levantamento-terreno-03", 84, 423, "Levantamento de campo, vista do terreno", "Contexto do sítio"),
    ("masterplan", "topografia-entorno", 96, 462, "Mapa 20, topografia do entorno", "Leitura topográfica em quadro independente"),
    ("masterplan", "drenagem", 97, 466, "Mapa 21, linhas naturais de drenagem", "Leitura ambiental"),
    ("masterplan", "vegetacao", 98, 470, "Mapa 22, vegetação e cobertura de solo", "Leitura ambiental"),
    ("materials", "moodboard", 101, 479, "Figura 38, moodboard de materialidade", "Referência para amostras editoriais"),
    ("sustainability", "telhado-verde", 102, 483, "Figura 40, esquema de cobertura verde", "Explicar camadas da cobertura; conferir crédito"),
    ("sustainability", "argila-expandida", 103, 486, "Figura 41, argila expandida como isolante", "Explicar a cobertura do bar; conferir crédito"),
    ("masterplan", "topografia-terreno", 107, 496, "Figura 43, curvas de nível do terreno", "Base de leitura de cotas, sem modelo altimétrico editável"),
    ("materials", "piso-travertino-tivoli", 123, 534, "Porcelanato Travertino Tivoli Satin, áreas internas", "Referência de material; conferir crédito da amostra"),
    ("materials", "pedra-moledo", 123, 538, "Pedra Moledo de fachada", "Materialidade de fachada"),
    ("materials", "tijolinho-ceramico", 124, 541, "Tijolinho de cerâmica natural de fachada", "Materialidade de fachada"),
    ("materials", "forro-amadeirado", 124, 544, "Forro vinílico amadeirado", "Materialidade de interior"),
    ("materials", "pedra-bege-bahia", 125, 548, "Pedra Bege Bahia de bancadas", "Materialidade de interior"),
    ("masterplan", "locacao-edificacoes", 109, 501, "Figura 44, planta de locação das edificações", "Complemento da implantação"),
    ("architecture", "setorizacao-volumetria", 109, 503, "Figura 45, setorização em volumetria", "Comparação com implantação e setores"),
    ("sustainability", "grafico-setores", 114, 515, "Figura 47, gráfico de áreas dos setores", "Valores de projeto, sem tratar como desempenho ambiental"),
]

CHALETS = [
    ("presidencial", 37, 309, 310),
    ("premium", 38, 315, 316),
    ("premium-acessivel", 39, 321, 322),
    ("familiar", 40, 327, 328),
    ("padrao", 41, 333, 334),
    ("padrao-acessivel", 42, 339, 340),
]


def record(path, source, page, category, dimensions, description, application, **extra):
    return {
        "id": path.stem,
        "path": path.relative_to(ROOT).as_posix(),
        "source": source.name,
        "page": page,
        "category": category,
        "dimensions": dimensions,
        "bytes": path.stat().st_size,
        "description": description,
        "application": application,
        **extra,
    }


def extract_image(doc, source, spec):
    category, name, page, xref, description, application = spec
    info = next(item for item in doc[page - 1].get_image_info(xrefs=True) if item["xref"] == xref)
    base = pymupdf.Pixmap(doc, xref)
    mask_xref = doc.extract_image(xref)["smask"]
    if mask_xref:
        base = pymupdf.Pixmap(base, pymupdf.Pixmap(doc, mask_xref))
    if base.colorspace.n > 3:
        base = pymupdf.Pixmap(pymupdf.csRGB, base)
    image = Image.frombytes("RGBA" if base.alpha else "RGB", (base.width, base.height), base.samples)
    a, b, _, _, _, _ = info["transform"]
    if abs(b) > abs(a):
        image = image.transpose(Image.Transpose.ROTATE_270 if b > 0 else Image.Transpose.ROTATE_90)
    path = DEST / category / f"{name}.webp"
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path, lossless=True, method=4)
    return record(path, source, page, category, list(image.size), description, application, pdfObject=xref)


def extract_brand(slides, source):
    root = ET.fromstring(slides[0].get_svg_image(text_as_path=True))
    glyphs = [
        item for item in root.iter(f"{{{SVG}}}use")
        if re.match(r"#font_(9|10)_", item.get(f"{{{XLINK}}}href", ""))
    ]
    assert "".join(item.get("data-text", "") for item in glyphs).replace(" ", "") == "DEVONECORESORT"
    refs = {item.get(f"{{{XLINK}}}href")[1:] for item in glyphs}
    outlines = [item for item in root.iter(f"{{{SVG}}}path") if item.get("id") in refs]
    width, height = 618, 190
    result = ET.Element(f"{{{SVG}}}svg", {"viewBox": f"68 182 {width} {height}", "width": str(width), "height": str(height)})
    ET.SubElement(result, f"{{{SVG}}}defs").extend(outlines)
    result.extend(glyphs)
    BRAND.mkdir(parents=True, exist_ok=True)

    for name, color in [("devon-ivory", "#f6f3eb"), ("devon-earth", "#4c3f2e")]:
        for glyph in glyphs:
            glyph.set("fill", color)
        path = BRAND / f"{name}.svg"
        ET.ElementTree(result).write(path, encoding="utf-8")
        yield record(path, source, 1, "brand", [width, height], "Marca DEVON ECO RESORT da capa", "Marfim sobre fundo escuro; terra sobre fundo claro", color=color)


def extract_diagram(slides, source, page, name, bbox, title, description):
    clip = pymupdf.Rect(bbox)
    with pymupdf.open() as source_page, pymupdf.open() as cropped:
        source_page.insert_pdf(slides, from_page=page - 1, to_page=page - 1)
        graphic = source_page[0]
        heading = next(word for word in graphic.get_text("words") if word[4] == title and word[1] < 120)
        graphic.add_redact_annot(pymupdf.Rect(heading[:4]), fill=False)
        graphic.apply_redactions(images=0, graphics=0)
        target = cropped.new_page(width=clip.width, height=clip.height)
        target.show_pdf_page(target.rect, source_page, 0, clip=clip)
        path = DEST / "masterplan" / f"{name}.svg"
        path.write_text(target.get_svg_image(text_as_path=True), encoding="utf-8")
    return record(path, source, page, "masterplan", [clip.width, clip.height], description, "Exibição com legenda e navegação; camadas originais combinadas")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("slides", type=Path)
    parser.add_argument("tcc", type=Path)
    args = parser.parse_args()
    with pymupdf.open(args.slides) as slides, pymupdf.open(args.tcc) as tcc:
        assets = list(extract_brand(slides, args.slides))
        assets.extend(extract_image(slides, args.slides, spec) for spec in SLIDE_IMAGES)
        assets.extend(extract_image(tcc, args.tcc, spec) for spec in TCC_IMAGES)
        for name, page, plan, volume in CHALETS:
            assets.append(extract_image(slides, args.slides, ("chalets", f"{name}-planta", page, plan, f"Planta do chalé {name}", "Tipologias de hospedagem")))
            assets.append(extract_image(slides, args.slides, ("chalets", f"{name}-volume", page, volume, f"Volumetria do chalé {name}", "Pareamento com a planta no mesmo slide")))
        assets.append(extract_diagram(slides, args.slides, 27, "setorizacao", (72, 126, 1370, 750), "SETORIZAÇÃO", "Setorização com legenda e norte"))
        assets.append(extract_diagram(slides, args.slides, 28, "fluxos-acessos", (72, 121, 1370, 754), "ACESSOS", "Fluxos de hóspedes, carrinhos de golfe e serviço"))
    for asset in assets:
        if asset["id"] in {"premium-acessivel-volume", "padrao-acessivel-volume"}:
            base_id = asset["id"].replace("-acessivel", "")
            base_asset = next(item for item in assets if item["id"] == base_id)
            assert (ROOT / asset["path"]).read_bytes() == (ROOT / base_asset["path"]).read_bytes()
            asset["sameVisualAs"] = base_id
            asset["application"] = "Volume reutilizado no PDF; não comprova a geometria da variante acessível"
    (DEST / "manifest.json").write_text(json.dumps(assets, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{len(assets)} recursos registrados.")


if __name__ == "__main__":
    main()
