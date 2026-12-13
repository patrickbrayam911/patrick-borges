"""Gera as versões WebP das cenas do estúdio para o site.

Lê os originais do Higgsfield (public/estudio/*.jpg, 2688x1520) e grava em public/estudio/web/
três larguras de cada um: 1200, 1800 e 2688 px.

Uso: python -I tools/gerar-cenas.py public/estudio
"""

import sys
from pathlib import Path

from PIL import Image

LARGURAS = (1200, 1800, 2688)


def main(pasta: Path) -> None:
    saida = pasta / "web"
    saida.mkdir(exist_ok=True)
    for original in sorted(pasta.glob("*.jpg")):
        with Image.open(original) as imagem:
            imagem = imagem.convert("RGB")
            for largura in LARGURAS:
                altura = round(imagem.height * largura / imagem.width)
                copia = imagem if largura == imagem.width else imagem.resize((largura, altura), Image.LANCZOS)
                destino = saida / f"{original.stem}-{largura}.webp"
                copia.save(destino, "WEBP", quality=78, method=6)
                print(f"{destino.name}: {destino.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main(Path(sys.argv[1]))
