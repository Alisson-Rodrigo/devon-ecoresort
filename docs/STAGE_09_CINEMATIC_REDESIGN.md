# Devon Ecoresort · Reconstrução do frontend

Estado atual da Etapa 09, revisto em 26/11/2026. [Experiência local](http://127.0.0.1:3000) · [Consulta acadêmica](http://127.0.0.1:3000/projeto).

## Diagnóstico comprovado

O checkpoint anterior é o commit `66d5452`. Um bundle completo de segurança foi criado em `/tmp/devon-before-rebuild.bundle`; o diretório `.git` estava protegido contra escrita, por isso não foi criada uma tag. O Git estava limpo antes do trabalho. Nenhum original ou recurso público foi reescrito.

O commit `7610774` acrescentou montagem tardia (`ProgressiveSection`), reservas de altura em `svh` e revelações por eventos sobre a estrutura cinematográfica da Etapa 09. A auditoria executou essa versão em 1440 × 900 e 320 × 568. Na entrada de `territorio` e `sentir`, os parágrafos ocupavam a viewport, mas permaneciam com `opacity: 0`, aguardando eventos de timelines. Os títulos estavam visíveis. A seção de materiais media 2.714 px em desktop, combinando biblioteca e passagem final. A raiz dependia da sincronização entre montagem, refresh, revelação de conteúdo e imagens para completar os quadros.

Isso confirma complexidade e conteúdo temporariamente invisível; não comprova todos os problemas listados no briefing. Em 320 × 568 não foi detectado overflow horizontal na amostra anterior. Não foi observado erro de hidratação na auditoria inicial. As máscaras e sobreposições anteriores eram, em parte, intencionais; não foram classificadas automaticamente como bugs.

## Direção e arquitetura adotadas

A raiz agora apresenta seis experiências e autoria: chegada, essência, arquitetura, experiência, matéria e natureza e contemplação. O conteúdo principal é renderizado no servidor, com imagens WebP existentes e lazy loading nativo. As dimensões estão em CSS e não dependem de JavaScript. Não há pinning, pin spacers, troca do scroll container, captura de wheel ou bloqueio de touch. O layout usa Grid e Flexbox, com quadros locais para mídia e título fora das imagens, exceto na abertura e no encerramento.

- `components/home/home.tsx`: composição semântica, conteúdo e imagens oficiais.
- `components/home/navigation.tsx`: navegação independente, modal nativo, Escape, foco, bloqueio de rolagem apenas enquanto o menu está aberto e contraste por região.
- `components/home/photo-gallery.tsx`: sequência horizontal nativa, scroll snap, teclado, toque, botões e estado anunciado.
- `components/home/motion.tsx`: GSAP carregado progressivamente, `matchMedia`, escopo local, sete ScrollTriggers identificados, reversão, cleanup e refresh após fontes e imagens.
- `lib/home.ts`: sequência e legendas da galeria.
- `app/devon-home.css`: tokens e regras com namespace próprio. A marca utiliza os SVGs oficiais em terra e marfim, sem redesenhar os glifos.

Os componentes exclusivos do filme antigo, suas entradas de carregamento e seu CSS foram removidos após conferência de referências. Os estilos de retorno à experiência foram preservados na área acadêmica. As plantas, tipologias, implantação, mapas, modelos conceituais, manifesto arquitetônico e modo de apresentação continuam em `/projeto`; o conteúdo acadêmico não foi condensado nessa rota. As âncoras técnicas antigas encaminham à consulta. `/leitura/filme` mantém a composição de leitura, com ambas as fotografias do pórtico.

A raiz não carrega cenas 3D. A rocha geológica e as amostras permanecem na consulta; não competem com os renders. A infraestrutura de modelos oficiais foi preservada. RVT e PDFs originais não foram encontrados neste checkout; continuam sendo insumos externos conforme o AGENTS.md. Não foi alegada uma nova conferência desses arquivos ausentes.

## Movimento e responsividade

A abertura muda o enquadramento fotográfico enquanto sai da viewport; a paisagem seguinte responde com aproximação reversível. A vista aérea expande o recorte e reduz a escala interna. A galeria revela os quadros lateralmente, com navegação manual independente da rolagem vertical. A materialidade combina recorte lateral e deslocamento da fotografia; o detalhe acompanha o ritmo em sentido vertical. A contemplação conecta os renders A06/A07 por uma revelação do noturno, restrita ao mesmo quadro. Nenhum desses efeitos altera a altura das seções.

No celular, os renders com derivados verticais usam `<picture>`. A galeria tem quadros altos e permite deslizar. Títulos, textos e créditos voltam a uma coluna; o menu tem área rolável em telas baixas. Movimento reduzido remove as timelines e apresenta dia e noite em sequência. Sem JavaScript, os botões dependentes dele ficam ocultos e os links, o conteúdo e a rolagem nativa da galeria continuam disponíveis.

## Skills e referências

Foram lidas integralmente e aplicadas `frontend-design`, `find-skills`, `skill-installer`, `sites` (fluxo local, sem publicação) e a skill oficial `playwright`, baixada pelo instalador oficial para `/tmp/devon-skills/playwright`. A descoberta conferiu os diretórios do usuário, do projeto e do ambiente e o catálogo oficial `openai/skills`. Não havia skills locais adicionais de GSAP/Next/React. Foram lidos os guias CSS e Server/Client Components incluídos na versão instalada do Next.js. Nenhuma dependência foi adicionada ao projeto. Chromium, FFmpeg e axe-core foram preparados apenas em `/tmp` para QA.

A consulta às referências distinguiu conteúdo extraído de inspeção visual:

- [Aman](https://www.aman.com/): navegação contida e tratamento editorial da hospitalidade. O navegador exibiu o cabeçalho, mas a mídia principal não completou no primeiro registro; não se atribuiu uma análise completa das transições.
- [Apple](https://www.apple.com/): revisão visual da escala do assunto e da hierarquia entre título, texto e imagem.
- [Lusion](https://lusion.co/): conteúdo e proposta de storytelling consultados; o registro inicial permaneceu no carregamento, limitando a inspeção de motion.
- [Six Senses](https://www.sixsenses.com/en/) e [Landing Love](https://www.landing.love/): consulta textual da organização do conteúdo e das categorias de experiências.
- [Igloo](https://www.igloo.inc/) e [Active Theory](https://activetheory.net/): extração sem conteúdo útil ou dependente de JavaScript. Awwwards excedeu o tempo de consulta. O endereço Lumen retornou `404: NOT_FOUND` no navegador.

As referências orientaram princípios, sem copiar layouts, conteúdo, fotografias ou efeitos. Os registros estão em `output/playwright/devon-rebuild/references`.

## Ciclos de revisão

O primeiro ciclo inspecionou todas as composições estáticas em desktop e mobile, antes do motion. A base ocupava 7.448 px e 6.542 px, respectivamente. O segundo ciclo acrescentou e inspecionou as transições, ajustou o modo sem JavaScript, corrigiu o espaço no título acessível e conferiu novamente as associações do catálogo. A seleção final usa A10 no terraço coberto; A09 documenta academia e não recebe legenda de convivência. Os arquivos originais foram preservados.


## Validação da reconstrução

- Build de produção, TypeScript e ESLint aprovados. Nenhuma dependência foi adicionada ao `package.json` ou lockfile.
- Suíte completa: **49 aprovados, 1 omitido**, com `--workers=1`, sem alterar o timeout original de 30 s. A omissão evita executar duas vezes a mesma matriz de viewports. Com dois workers, o percurso acadêmico desktop excedeu 30 s em SwiftShader; os outros 48 testes passaram. Essa limitação de concorrência permanece documentada.
- A matriz inclui 320 × 568, 360 × 800, 390 × 844, 430 × 932, 768 × 1024, 1024 × 768, 1280 × 720, 1366 × 768, 1440 × 900, 1920 × 1080, 2560 × 1440 e 844 × 390. Foram conferidos overflow, títulos, interseção entre seções, quantidade de triggers e retorno ao início.
- Transições verificadas em cinco posições e em reversão. Galeria validada por botões, teclado e gesto de toque emulado. Links diretos, reload, imagem indisponível, mudança de preferência de movimento e ausência de JavaScript/WebGL foram exercitados.
- axe-core 4.14.1: nenhuma violação nas verificações WCAG A/AA da página e do menu, em desktop e mobile. Isso não substitui auditoria manual com leitores de tela.
- O renderer acadêmico agora conclui a interpolação quando um quadro leva mais de 140 ms; antes o tempo era limitado artificialmente, acumulando redraws lentos. Na inspeção isolada anterior, os comandos Girar e Separar consumiram 11,6 s e 7,4 s. A geometria não foi alterada.
- `git diff` confirma os assets existentes e JPEGs originais intactos. Os únicos novos assets públicos são os derivados A01 em `public/renders/optimized/`, gerados do original e identificados por manifesto.

## Métricas reais e limites

Chromium local em Linux, viewport mobile 390 × 844, cache desativado, latência de 150 ms, download 200.000 B/s, upload 93.750 B/s e CPU 4×. Três navegações com AVIF deram LCP de **7.296 ms, 2.244 ms e 2.364 ms**; mediana **2.364 ms**. CLS foi **0** nas três. A primeira execução apresentou resposta do servidor em 1.011 ms e carregamento total de 10,33 s; o resultado não foi descartado. A meta de 2,5 s foi atendida na mediana, mas não de forma consistente. A amostra não comprova desempenho em produção ou em aparelhos físicos.

A versão anterior da reconstrução com WebP e fontes antecipadas mediu 2.848, 2.852 e 2.824 ms. O AVIF mobile reduz a imagem de 98.678 B para 45.446 B, sem retocar a arquitetura. O JavaScript transferido na janela de medição foi 212.275 B. INP não foi medido com amostragem adequada; não se declara a meta atingida.

A rodada final após o AVIF aprovou 11 testes da landing page, omitindo apenas a repetição da matriz.

Dados brutos: `output/playwright/devon-rebuild/metricas.json`, `acessibilidade.json`, `suite-completa.json` e `suite-landing-final.json`. As rodadas anteriores permanecem identificadas. As capturas completas, os quadros intermediários, comparativos, vídeos contínuos e interações estão na mesma pasta. O roteiro reproduzível é `scripts/review-rebuild.mjs`; a medição usa `scripts/measure-rebuild.mjs` e axe-core instalado fora do projeto em `/tmp/devon-a11y`.

A aplicação fica disponível em **http://127.0.0.1:3000**, com consulta em **/projeto**. Não houve publicação, commit ou push. Continuam pendentes validação em celulares físicos, leitores de tela e projetores, estabilização do teste acadêmico concorrente com renderer de software e INP em condições representativas. Os PDFs e RVT originais não estão neste checkout.

## Histórico da entrega anterior

O registro abaixo descreve a versão anterior à reconstrução e deve ser lido como histórico.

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
