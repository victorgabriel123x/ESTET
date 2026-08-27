# Seiva — Clínica de Estética Avançada

Projeto **03** do portfólio. Landing page estática, independente dos demais projetos.

| | |
|---|---|
| **Segmento** | Estética / clínica de beleza avançada |
| **Empresa (fictícia)** | Seiva — clínica de estética avançada |
| **Localização** | Av. Ana Jansen, 400 — Ponta d'Areia, São Luís/MA |
| **Instagram (fictício)** | [@seiva.slz](https://instagram.com/seiva.slz) |
| **WhatsApp** | (98) 98477-2771 |

## Conceito

A clínica vende **constância**, não procedimento avulso: avaliação de 50 minutos, protocolo escrito,
sessões marcadas de uma vez e revisão fotográfica a cada quatro semanas. O discurso assume os prazos
biológicos (28 dias de renovação celular, 6 a 10 semanas para colágeno) em vez de prometer resultado
imediato — um posicionamento honesto que serve de diferencial competitivo.

## Paleta

As fotografias da pasta são dominadas por travertino, gesso queimado, madeira clara, oliveiras e
detalhes de latão. A interpretação manteve o calor e reduziu a saturação, com o latão isolado como
única cor de destaque.

| Token | Valor | Papel |
|---|---|---|
| `--color-background` | `#FAF6EF` | marfim / fundo principal |
| `--color-surface` | `#F2EAE0` | areia clara |
| `--color-surface-2` | `#EDE3D5` | travertino |
| `--color-primary` | `#3A2E26` | café — texto e rodapé |
| `--color-accent` | `#A87D4B` | latão — CTAs, estados ativos, marcadores |
| `--color-secondary` | `#8B9179` | oliva pálida |
| `--color-taupe` | `#B9A084` | rótulos e numeração |
| `--color-border` | `#E0D3C2` | filetes |

## Tipografia

- **Playfair Display** — serif editorial para títulos, nomes de protocolo e citações; o itálico
  marca as frases-conceito.
- **Jost** — sans geométrica de traço fino para texto corrido, rótulos e botões.

## Direção visual

Tudo tem raio. O arco da fachada fotografada virou a gramática do site: máscara do hero, container
do mapa, moldura da imagem dos protocolos e das galerias. Contraste baixo, muito respiro, nenhuma
sombra dura — o peso visual vem só da tipografia.

Token do arco:
`--arch: 50% 50% 20px 20px / 42% 42% 3% 3%`

## Recursos especiais

- **Hero em arco**: o nome da marca é partido em duas metades que abraçam o arco fotográfico central,
  revelado por `clip-path` de baixo para cima.
- Navegação em **pílula flutuante** central, com marcador de seção ativa e sheet arredondado no mobile.
- **Protocolos em acordeão** com a fotografia da sala correspondente trocando em sincronia (desktop).
- **Jornada**: linha SVG desenhada conforme o scroll, com marcadores que acendem em latão.
- Rodapé com o **mapa embutido dentro de um arco**, integrado à composição em vez de anexado no fim.

## Animações

| Recurso | Implementação |
|---|---|
| Abertura do hero | `clip-path` + `transform` disparados pela classe `is-ready` |
| Reveal das imagens | Intersection Observer + `clip-path: inset()` |
| Acordeão | animação de `height` calculada em JS, com retorno a `auto` no `transitionend` |
| Troca da fotografia dos protocolos | classe `is-active` com `opacity` e `scale` |
| Linha da jornada | `getTotalLength()` + `stroke-dashoffset` proporcional ao scroll |
| Pulso do botão de WhatsApp | `@keyframes` de baixa intensidade |

Este é o **único projeto do portfólio sem nenhuma biblioteca externa** — só JavaScript vanilla.
Sem JS, os cinco protocolos ficam abertos e legíveis; nada de conteúdo depende de script.

## Imagens

Fotografias fornecidas na pasta do segmento (`E1.png` … `E10.png`), preservadas sem alteração.
Em `assets/img/` estão as versões JPEG progressivas derivadas delas (1400px e 760px), usadas via `srcset`.

## Estrutura

```
ESTETICA/
├── index.html
├── css/style.css
├── js/main.js
├── assets/
│   ├── favicon.svg
│   └── img/            (versões otimizadas de E1–E10)
├── E1.png … E10.png    (originais preservados)
└── README.md
```

---

Projeto **conceitual de portfólio**. Marca, endereço, profissionais, protocolos e depoimentos são
fictícios. Nenhum número de registro em conselho profissional é utilizado.
