"""Prepara a foto do Patrick para a seção "Quem atende é quem faz".

Tira o fundo (rembg, roda no próprio computador), coloca a pessoa sobre o carvão do site com uma luz quente
vinda da esquerda, como a da luminária das cenas, e ajusta só a cor (nada no rosto). Recorta em 4:5.

Uso: python -I tools/preparar-foto.py <foto-original> public/patrick
Gera patrick-880.webp e patrick-1320.webp. A foto original não fica no projeto.
"""

import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter
from rembg import new_session, remove

CARVAO = (14, 13, 12)
LUZ = (70, 46, 24)  # o âmbar da luminária, bem apagado
PAREDE = (236, 235, 231)  # cor da parede da foto original, para limpar o contorno


def fundo(tamanho):
    largura, altura = tamanho
    base = Image.new("RGB", tamanho, CARVAO)
    luz = Image.new("L", tamanho, 0)
    ImageDraw.Draw(luz).ellipse(
        (-largura * 0.6, -altura * 0.1, largura * 0.55, altura * 0.7), fill=255
    )
    luz = luz.filter(ImageFilter.GaussianBlur(largura * 0.25))
    return Image.composite(Image.new("RGB", tamanho, LUZ), base, luz.point(lambda v: int(v * 0.6)))


def limpar_contorno(pessoa):
    """Tira o branco da parede que sobra nos fios de cabelo.

    Encolhe um pouco a máscara e, onde ela é parcial, desconta a cor da parede: F = (I - (1 - a) * parede) / a.
    """
    alfa = pessoa.getchannel("A").filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(1.2))
    rgb = pessoa.convert("RGB")
    pixels_rgb, pixels_a = rgb.load(), alfa.load()
    for y in range(rgb.height):
        for x in range(rgb.width):
            a = pixels_a[x, y]
            if 0 < a < 250:
                f = a / 255
                pixels_rgb[x, y] = tuple(
                    max(0, min(255, int((c - (1 - f) * w) / max(f, 0.15)))) for c, w in zip(pixels_rgb[x, y], PAREDE)
                )
    rgb.putalpha(alfa)
    return rgb


def graduar(pessoa):
    rgb, alfa = pessoa.convert("RGB"), pessoa.getchannel("A")
    rgb = ImageEnhance.Brightness(rgb).enhance(0.86)
    rgb = ImageEnhance.Contrast(rgb).enhance(1.06)
    rgb = ImageEnhance.Color(rgb).enhance(0.9)
    r, g, b = rgb.split()  # puxa levemente para o tungstênio
    r = r.point(lambda v: min(255, int(v * 1.04)))
    b = b.point(lambda v: int(v * 0.93))
    rgb = Image.merge("RGB", (r, g, b))
    rgb.putalpha(alfa)
    return rgb


def main(origem: Path, destino: Path) -> None:
    destino.mkdir(parents=True, exist_ok=True)
    foto = Image.open(origem).convert("RGB")
    sessao = new_session("isnet-general-use")
    pessoa = remove(foto, session=sessao, alpha_matting=False)
    pessoa = graduar(limpar_contorno(pessoa))

    composta = fundo(foto.size)
    composta.paste(pessoa, (0, 0), pessoa)

    # Recorte 4:5: cabeça e ombros, com o paletó entrando pela base.
    largura = round(foto.width * 0.84)
    altura = round(largura * 5 / 4)
    esquerda = (foto.width - largura) // 2
    recorte = composta.crop((esquerda, 0, esquerda + largura, altura))

    for alvo in (880, 1320):
        copia = recorte.resize((alvo, round(alvo * 5 / 4)), Image.LANCZOS)
        caminho = destino / f"patrick-{alvo}.webp"
        copia.save(caminho, "WEBP", quality=82, method=6)
        print(f"{caminho.name}: {copia.size} {caminho.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main(Path(sys.argv[1]), Path(sys.argv[2]))
