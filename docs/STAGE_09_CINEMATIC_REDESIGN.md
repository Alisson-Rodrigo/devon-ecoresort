# Devon Ecoresort · Etapa 09

[Abrir o filme](http://127.0.0.1:3000) · [Conheça o projeto](http://127.0.0.1:3000/projeto#consulta-arquitetonica)

A raiz agora apresenta sete atos contínuos. As renderizações finais ocupam o centro da composição, com geologia, materiais e perspectivas de chalés nas passagens que precisam dessas escalas. A referência local da versão anterior é a tag etapa-08-base-etapa-09, no commit 327cc17.

| Etapa 08 | Etapa 09 |
| --- | --- |
| Quinze capítulos, três interlúdios e jornada editorial na mesma rota. | A chegada, A origem, Arquitetura e paisagem, Habitar, Sentir, Matéria e natureza e Contemplação. |
| Plantas, mapas, números, implantação e renders com espaço próprio no percurso principal. | Atlas, dados, mapas, plantas, comparadores, memorial, galeria e modo acadêmico ficam em Conheça o projeto. As âncoras técnicas antigas encaminham para a rota de consulta com JavaScript. |
| A rolagem contínua alternava entre capítulos independentes. | Máscaras sobre a composição anterior, continuidade de imagens no limiar, galeria com rolagem horizontal, texto sincronizado e mudança dia/noite por recortes. |

## Extensão do percurso

| Perfil | Consulta completa, referência da Etapa 08 | Filme | Redução |
| --- | ---: | ---: | ---: |
| Desktop, 1.440 × 900 | 34.791 px | 13.957 px | 59,9% |
| Mobile, 390 × 844 | 30.772 px | 12.784 px | 58,5% |

A altura é do documento renderizado com movimento. A rota de consulta preserva a composição anterior com uma faixa de retorno ao filme. [Medição desktop](screenshots/etapa-09/dimensoes-desktop.json) · [Medição mobile](screenshots/etapa-09/dimensoes-mobile.json)

## Direção e revisão

A consulta a [Lusion](https://lusion.co/), [Apple](https://www.apple.com/) e [Landing Love](https://www.landing.love/effect/3d-webgl/) orientou o estudo de quadros de grande escala e navegação discreta. Igloo, Active Theory, Lumen e Awwwards foram consultados conforme a disponibilidade da extração. Este estudo não reproduz o layout ou os assets de terceiros.

O [painel de composição](screenshots/etapa-09/conceito-composicao.jpg) é um estudo de ritmo com campos reservados para mídia. A revisão comparou posição da marca, assinatura e CTA, contraste do cabeçalho, relação entre número e rocha, galeria sobre fundo de arenito, quadro de detalhe e passagem ao noturno. A marca e as renderizações reais substituem os campos esquemáticos. A abertura mantém marca no terço inferior, assinatura, localização acadêmica e convite de exploração. A revisão no navegador integrado conferiu a abertura, o menu, a revelação de A21 e o acesso à consulta. O Chromium automatizado cobriu desktop 1440 × 900 e mobile 390 × 844.

## Registros

- Antes · [Rolagem contínua da Etapa 08](screenshots/etapa-08/rolagem-desktop.webm) · [Comparativo de quadros](screenshots/etapa-09/comparativo-etapas.jpg)
- Depois · [Rolagem e reversão desktop](screenshots/etapa-09/navegacao-desktop.webm) · [Rolagem e reversão mobile](screenshots/etapa-09/navegacao-mobile.webm)
- Detalhes em movimento · [Seis passagens e dia/noite](screenshots/etapa-09/transicoes-desktop.webm)
- Quadros intermediários · [Desktop](screenshots/etapa-09/quadros-desktop.jpg) · [Mobile](screenshots/etapa-09/quadros-mobile.jpg) · [Roteiro de gravação](../scripts/review-stage09.mjs)

Os registros contínuos avançam da primeira viewport aos créditos e voltam em velocidade maior, sem atalhos. Na montagem de transições, cada trecho avança pela rolagem. Entre trechos há saltos para a próxima passagem examinada. O primeiro ciclo de revisão removeu uma borda de arenito que aparecia na abertura em repouso, colocou um quadro fotográfico sob a máscara da passagem final e corrigiu a altura da geologia imposta por uma regra anterior. A revisão das gravações acrescentou antecipação local aos quadros da galeria e manteve a alternativa da rocha até o primeiro quadro WebGL.

## Verificação

Build, TypeScript, ESLint e Playwright aprovados. As 40 verificações Playwright aprovadas incluem os 32 casos anteriores na rota de consulta e oito novas execuções que cobrem sete atos, consulta, entrada direta no modo acadêmico, máscaras, galeria reversível, movimento reduzido e alternativas sem WebGL e sem JavaScript em desktop e mobile. A suíte existente cobre WebGL, ausência de WebGL, ausência de JavaScript, teclas e foco. O Git confirmou os recursos versionados intactos. Os hashes dos três PDFs e do RVT coincidem com os da Etapa 08.

## Desempenho

| Mobile limitado | Etapa 08 | Etapa 09 |
| --- | ---: | ---: |
| LCP da abertura | 836 ms | 784 ms |
| Primeiro canvas geológico sem antecipação | 2.253 ms | 2.242 ms |
| Primeiro canvas geológico após antecipação | 114 ms | 847 ms |
| JavaScript inicial | 203.619 B | 198.464 B |
| Imagem da abertura | 98.978 B | 98.978 B |
| CLS | 0 | 0,0056 |

O Chromium rodou com cache desativado, latência de 150 ms, download de 200.000 B/s e CPU 4× mais lenta. O perfil antecipado aguarda 2,7 s fora da sala. Na Etapa 09, a posição desse ponto foi limitada a no mínimo 120 px para que a geologia mais próxima da abertura atingisse o gatilho de antecipação. O tempo antecipado aumentou nesta amostra, apesar da melhora no LCP e da transferência inicial menor. O ensaio não isolou a causa. A alternativa gráfica permanece visível até a renderização. [Medições da etapa 08](screenshots/etapa-08/medicoes.json) · [Medições da etapa 09](screenshots/etapa-09/medicoes.json)

## Limites

A arquitetura em 3D depende da exportação oficial. Nesta entrega, as transições de arquitetura são efeitos fotográficos 2.5D sem reconstrução de superfícies ou simulação BIM. As perspectivas de chalés vêm da apresentação acadêmica. A validação mobile foi emulada, e a revisão em aparelhos físicos e projetores continua pendente.

[Storyboard](CINEMATIC_STORYBOARD.md) · [Transições](TRANSITION_SYSTEM.md) · [Curadoria](RENDER_CURATION.md) · [Diagnóstico BIM](BIM_CONVERSION_DIAGNOSTIC.md)
