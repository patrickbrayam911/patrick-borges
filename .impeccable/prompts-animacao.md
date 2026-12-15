# Prompts para animar a tripulação (Gemini Veo ou Leonardo)

Objetivo: um vídeo curto **em loop** de cada boneco. Depois eu tiro o fundo do vídeo e coloco no
site no lugar da imagem parada.

## Antes de começar

As imagens de entrada estão em `patrick-borges/animar/` (essa pasta não vai para o git):

| Arquivo | Boneco | O que ele faz no vídeo |
|---|---|---|
| `orbita.jpg` | ÓRBITA (balão de conversa) | acena e os pontinhos do balão "digitam" |
| `pulsar.jpg` | PULSAR (relógio) | o ponteiro do relógio gira, ele balança no ritmo |
| `sonda.jpg` | SONDA (tablet) | toca no tablet, as barras sobem, a antena pisca |
| `mascote.png` | Mascote (flutuando, já **sem o cabo**) | flutua sem gravidade e acena |

**Regras que fazem o vídeo funcionar no site** (já estão escritas nos prompts, mas confira no resultado):

1. **Câmera parada.** Sem zoom, sem girar, sem aproximar. Se a câmera se mexe, o loop não fecha.
2. **Fundo liso, da mesma cor do começo ao fim.** Sem estrelas, sem brilho, sem fumaça, sem sombra no chão.
   É esse fundo liso que eu recorto.
3. **Termina na mesma pose em que começou.** É o que faz o loop emendar sem pulo.
4. **O boneco inteiro dentro do quadro**, pés incluídos, sem sair do centro.
5. **Ninguém aparece dentro do visor.** Só os dois olhos âmbar.

**Como gerar:**

- **Gemini (Veo):** em "Vídeo", anexe a imagem do boneco e cole o prompt. Se der para escolher o formato,
  use **vertical (9:16)**. O áudio que o Veo gera não importa; eu descarto.
- **Leonardo (Motion / Kling / Veo dentro do Leonardo):** anexe a imagem como **quadro inicial**.
  Se aparecer a opção de **quadro final (end frame)**, coloque **a mesma imagem** também como final:
  isso garante o loop perfeito. Duração de 5 segundos já basta.
- Gere 2 ou 3 versões de cada um e fique com a melhor. Comece pelo **mascote**, que aparece maior no site.

Salve os vídeos em `patrick-borges/animar/videos/` com os nomes `orbita.mp4`, `pulsar.mp4`, `sonda.mp4`
e `mascote.mp4` (se vier outro formato, tudo bem, só mantenha o nome).

---

## Bloco de estilo (já incluído em cada prompt)

> Static locked-off camera, no camera movement, no zoom, no pan. The background stays a perfectly flat,
> solid dark navy color (#0E1720) for the whole video: no stars, no particles, no light changes, no
> fog, no floor, no shadows on the background. The character keeps exactly the same design, colors,
> proportions and materials as the reference image: matte off-white space suit, dark glossy visor with
> two glowing amber oval eyes and nothing else inside the visor. The full body stays inside the frame and
> centered. Smooth, gentle, premium 3D animation, like a Pixar-quality idle loop. The last frame returns
> to the exact same pose as the first frame so the video loops seamlessly. No text, no logos, no new
> objects, no extra characters.

---

## 1. Mascote (comece por este)

Imagem: `animar/mascote.png`

```
A cute stylized astronaut floating in zero gravity, idle loop. He drifts gently up and down a little,
with a slow, soft rotation of a few degrees left and right, as if weightless. His raised hand gives one
friendly, relaxed wave and then returns to the starting position. His legs sway slightly from the
floating motion. The two glowing amber eyes inside the dark visor blink once, smoothly. The small light
on his chest panel pulses softly.

Static locked-off camera, no camera movement, no zoom, no pan. The background stays a perfectly flat,
solid dark navy color (#0E1720) for the whole video: no stars, no particles, no light changes, no fog,
no floor, no shadows on the background. The character keeps exactly the same design, colors,
proportions and materials as the reference image: matte off-white space suit, dark glossy visor with two
glowing amber oval eyes and nothing else inside the visor. No tether, no cable, no rope attached to him.
The full body stays inside the frame and centered. Smooth, gentle, premium 3D animation, like a
Pixar-quality idle loop. The last frame returns to the exact same pose as the first frame so the video
loops seamlessly. No text, no logos, no new objects, no extra characters.
```

## 2. ÓRBITA (atendimento no WhatsApp)

Imagem: `animar/orbita.jpg`

```
A cute stylized astronaut standing still, idle loop. He waves his raised hand in a friendly way, two
gentle waves, then holds the hand back in the starting position. His head tilts very slightly, as if
listening. The three small amber dots inside the floating speech bubble next to him light up one after
the other, like someone typing a message, and the speech bubble bobs very slightly in place. The glowing
amber eyes blink once. His feet stay planted in the same spot.

Static locked-off camera, no camera movement, no zoom, no pan. The background stays a perfectly flat,
solid dark navy color (#0E1720) for the whole video: no stars, no particles, no light changes, no fog,
no floor, no shadows on the background. The character keeps exactly the same design, colors,
proportions and materials as the reference image: matte off-white space suit, dark glossy visor with two
glowing amber oval eyes and nothing else inside the visor. The full body and the speech bubble stay
inside the frame. Smooth, gentle, premium 3D animation, like a Pixar-quality idle loop. The last frame
returns to the exact same pose as the first frame so the video loops seamlessly. No text, no logos, no
new objects, no extra characters.
```

## 3. PULSAR (agendamento)

Imagem: `animar/pulsar.jpg`

```
A cute stylized astronaut standing still and holding a round wall clock with both hands, idle loop. The
thin amber second hand of the clock sweeps smoothly around the clock face, and the black minute hand
moves forward a little. The astronaut bobs gently up and down in rhythm, like a calm heartbeat, and
tilts his head slightly toward the clock and back. The small calendar on his sleeve stays still. The
blue light on his chest panel pulses softly and the glowing amber eyes blink once. His feet stay planted
in the same spot.

Static locked-off camera, no camera movement, no zoom, no pan. The background stays a perfectly flat,
solid dark navy color (#0E1720) for the whole video: no stars, no particles, no light changes, no fog,
no floor, no shadows on the background. The character keeps exactly the same design, colors,
proportions and materials as the reference image: matte off-white space suit, dark glossy visor with two
glowing amber oval eyes and nothing else inside the visor. The full body stays inside the frame and
centered. Smooth, gentle, premium 3D animation, like a Pixar-quality idle loop. The last frame returns
to the exact same pose as the first frame so the video loops seamlessly. No text, no logos, no new
objects, no extra characters.
```

## 4. SONDA (relatórios e planilhas)

Imagem: `animar/sonda.jpg`

```
A cute stylized astronaut standing still and holding a tablet that shows a bar chart, idle loop. With
his free hand he taps the tablet screen once, and the green and amber bars of the chart grow taller one
after the other while the arrow line rises, then everything settles back. The small green light at the
top of his antenna blinks slowly. He turns his head slightly toward the tablet and back, and the glowing
amber eyes blink once. His feet stay planted in the same spot.

Static locked-off camera, no camera movement, no zoom, no pan. The background stays a perfectly flat,
solid dark navy color (#0E1720) for the whole video: no stars, no particles, no light changes, no fog,
no floor, no shadows on the background. The character keeps exactly the same design, colors,
proportions and materials as the reference image: matte off-white space suit, dark glossy visor with two
glowing amber oval eyes and nothing else inside the visor. The full body and the tablet stay inside the
frame. Smooth, gentle, premium 3D animation, like a Pixar-quality idle loop. The last frame returns to
the exact same pose as the first frame so the video loops seamlessly. No text, no logos, no new objects,
no extra characters.
```

---

## Se sair errado

- **A câmera mexeu ou aproximou:** acrescente no começo do prompt: `The camera is fixed on a tripod and
  never moves.` No Leonardo, procure a opção de câmera "static" ou "fixed".
- **Apareceram estrelas, brilho ou chão:** reforce `pure flat solid background, studio backdrop, nothing in
  the background`.
- **O loop dá um pulo no fim:** use a mesma imagem como quadro inicial e final (Leonardo/Kling). Se não der,
  me manda assim mesmo: eu consigo esconder a emenda com uma transição suave.
- **O rosto mudou, apareceu um rosto dentro do visor ou o traje mudou de cor:** gere de novo; não dá para
  consertar depois.
- **O mascote voltou com o cabo:** reforce `no tether, no cable, no rope`.

## O que eu faço quando os vídeos chegarem

1. Corto o trecho do loop e confiro a emenda.
2. Tiro o fundo azul-marinho, como fiz nas imagens, e exporto em WebM com transparência (VP9). No Safari
   do iPhone, que não mostra esse formato, fica a imagem parada de hoje.
3. Reduzo o tamanho para ficar leve (meta: até ~600 KB por boneco) e o vídeo só toca quando aparece na tela.
4. Quem desliga as animações no aparelho continua vendo a imagem parada.
