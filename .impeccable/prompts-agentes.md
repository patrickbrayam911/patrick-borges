# Prompts dos agentes ASTRO (Gemini e Leonardo AI)

Ordem de trabalho:

1. Gere primeiro a **ÓRBITA** e escolha a melhor versão.
2. Gere a PULSAR, a SONDA e o mascote **anexando a imagem da ÓRBITA como referência**, para os quatro saírem com o mesmo traço:
   - no Gemini, anexe a imagem e cole o prompt;
   - no Leonardo, use *Character Reference* ou *Style Reference* com a ÓRBITA.
3. Peça sempre em formato **quadrado (1:1)**, o maior tamanho possível.
4. Se o Leonardo oferecer **fundo transparente** (*Transparency*), ligue. Se não, deixe o fundo liso e escuro; eu recorto depois.
5. Salve os arquivos na pasta `agentes/` do projeto, com os nomes `orbita.png`, `pulsar.png`, `sonda.png` e `mascote.png`.

Cuidado com o estilo: o Mundo 3D foi achado "infantil" por causa da arte de brinquedo de massinha. Por isso, os prompts pedem um acabamento de produto premium, sem cara de brinquedo.

---

## Bloco de estilo (já incluído em cada prompt abaixo)

```
Premium stylized 3D character render, sleek and modern, NOT a toy, NOT clay, NOT plastic figurine.
Small astronaut robot-agent with friendly proportions (slightly large helmet, compact body), matte off-white
technical spacesuit with fine panel seams and subtle fabric texture, dark glossy visor showing two soft glowing
oval eyes, small dark chest control panel with tiny status lights. Cinematic studio lighting: soft key light,
warm amber rim light (#F2A65A) from behind on one side, cool blue fill. Full body, centered, 3/4 view, feet
visible, generous empty space around the character. Plain flat dark navy background (#0B1018), no stars,
no planets, no floor, no text, no logo. Clean silhouette, sharp details, high resolution, square 1:1.
```

---

## 1. ÓRBITA, atendimento no WhatsApp (cor: âmbar)

```
Premium stylized 3D character render, sleek and modern, NOT a toy, NOT clay, NOT plastic figurine.
Small astronaut robot-agent with friendly proportions (slightly large helmet, compact body), matte off-white
technical spacesuit with fine panel seams and subtle fabric texture, dark glossy visor showing two soft glowing
oval eyes, small dark chest control panel with tiny status lights. Accent color amber orange (#F2A65A): a thin
amber stripe on the belt and amber status light on the chest.
Role: customer support agent. Wears a slim headset with a small microphone arm in front of the visor.
Pose: waving hello with the right hand raised, left hand relaxed, slight forward lean, welcoming and attentive.
Floating next to the raised hand: a small rounded cream speech bubble with three amber typing dots.
Cinematic studio lighting: soft key light, warm amber rim light from behind on one side, cool blue fill.
Full body, centered, 3/4 view, feet visible, generous empty space around the character.
Plain flat dark navy background (#0B1018), no stars, no planets, no floor, no text, no logo.
Clean silhouette, sharp details, high resolution, square 1:1.
```

## 2. PULSAR, agendamento (cor: azul)

```
Same character design, same suit, same visor with two glowing oval eyes, same render style and lighting as the
reference image. Accent color soft blue (#7FB0FF): thin blue stripe on the belt and blue status light.
Role: scheduling agent. Holds with both hands, in front of the chest, a round cream wall-clock with a blue rim,
dark hour hand and an amber minute hand; a tiny calendar card with one day highlighted in blue clipped on the
suit sleeve. Pose: standing steady, proud and punctual, head slightly tilted.
Cinematic studio lighting: soft key light, warm amber rim light, cool blue fill.
Full body, centered, 3/4 view, feet visible, generous empty space around the character.
Plain flat dark navy background (#0B1018), no stars, no planets, no floor, no text, no logo.
Premium 3D render, NOT a toy, NOT clay. Clean silhouette, high resolution, square 1:1.
```

## 3. SONDA, relatórios e planilhas (cor: verde)

```
Same character design, same suit, same visor with two glowing oval eyes, same render style and lighting as the
reference image. Accent color mint green (#7FD6A8): thin green stripe on the belt and green status light.
Role: data and reports agent. A short antenna on top of the helmet with a small glowing green tip.
Holds in the left hand a dark tablet facing the viewer, showing a simple bar chart with three rising bars
(two mint green, the tallest one amber) and a thin line trend. Right hand points at the tablet.
Pose: explaining results, confident and analytical.
Cinematic studio lighting: soft key light, warm amber rim light, cool blue fill.
Full body, centered, 3/4 view, feet visible, generous empty space around the character.
Plain flat dark navy background (#0B1018), no stars, no planets, no floor, no text, no logo.
Premium 3D render, NOT a toy, NOT clay. Clean silhouette, high resolution, square 1:1.
```

## 4. Mascote flutuando (o astronauta grande ao lado do título)

```
Same character design, same suit, same visor with two glowing oval eyes, same render style and lighting as the
reference image, with a neutral warm-white accent and a small backpack life-support unit.
Pose: floating weightless in zero gravity, body slightly rotated, one arm waving, legs relaxed and bent,
a thin amber safety tether coming out of the backpack and curving out of the frame to the left.
Calm, happy, drifting. Cinematic studio lighting: soft key light, warm amber rim light, cool blue fill.
Full body, centered, generous empty space around the character.
Plain flat dark navy background (#0B1018), no stars, no planets, no text, no logo.
Premium 3D render, NOT a toy, NOT clay. Clean silhouette, high resolution, square 1:1.
```

---

## Se sair errado

- **Ficou com cara de brinquedo:** acrescente `realistic materials, product photography, Apple-style render`.
- **Os personagens saíram diferentes entre si:** gere de novo anexando a ÓRBITA e comece o prompt com `Exactly the same character as the reference image`.
- **Cortou os pés ou a mão:** acrescente `entire character fully inside the frame, zoomed out`.
- **Apareceu texto ou letras no tablet ou no relógio:** acrescente `no letters, no numbers, no text anywhere`.

## O que eu faço quando as imagens chegarem

- Recorto o fundo e otimizo em WebP.
- Troco os desenhos atuais pelas imagens.
- Mantenho a flutuação e o brilho na cor de cada agente.
- Os detalhes que mexem (os pontinhos digitando, os ponteiros do relógio e as barras subindo) posso desenhar por cima da imagem, se você quiser mantê-los.
