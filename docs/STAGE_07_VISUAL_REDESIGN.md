# Devon Ecoresort · Etapa 07

[Abrir a exposição local](http://127.0.0.1:3000)

O redesign mantém os 15 capítulos acadêmicos e os três interlúdios, com a identidade oficial e a arquitetura documentada no acervo de Jamille Leal Brito Rocha.

## Diagnóstico e intervenções

| Avaliação da etapa 06 | Redesign |
| --- | --- |
| Títulos podiam ficar sob o cabeçalho depois de mudanças de posição. O progresso inferior ocupava parte da área de leitura, sobretudo no celular. | Espaço superior reservado para âncoras, barra de progresso integrada ao topo e geologia com área própria para comandos. A apresentação mantém os atalhos e pode ocultar as barras de navegação. |
| A abertura escurecia parte do lago e da vegetação. | Gradiente localizado no terço inferior e aproximação fotográfica discreta sobre o render A01. |
| O volume geológico aparecia em um visor escuro, com separação por comando. | Sala em arenito com sete fases dirigidas pela rolagem. Câmera, estratos, número monumental e fotografia dividem a cena. |
| Implantação com navegação funcional, mas a prancha e as descrições competiam por espaço. | Prancha maior, conector para o setor ativo, imagens correspondentes e atalhos para conteúdos detalhados. A prancha completa continua ampliável. |
| Estudo de materiais escuro, com troca imediata de volumes. | Fundo de exposição claro, enquadramentos por material e saída/entrada espacial das cinco amostras. |
| Estratégias ambientais apresentadas como seleção de imagens e texto. | Diagramas animados distinguem passagens da chuva, conforto passivo, compostagem, geração solar e tratamento de efluentes previstos no memorial. |

A auditoria navegou pelos capítulos da etapa 06 e revisou registros das etapas 04 a 06. A revisão da primeira implementação encontrou sobreposição entre a rocha e a legenda. O segundo ciclo ajustou distância de câmera, largura do canvas, área do texto e contraste de navegação. A captura da última fase levou a um ajuste na proporção da fotografia para que a máscara pudesse preencher toda a largura da sala. A revisão também substituiu a primeira linha de sustentabilidade por diagramas identificados. Os capítulos arquitetônicos receberam intervenções pontuais para manter plantas, perspectivas e informações acadêmicas já documentadas.

## Referências de direção

- Lusion e Bruno Simon orientaram a separação entre interface HTML e cena 3D e a prioridade dada à manipulação do espaço. [Lusion](https://lusion.co/) · [Bruno Simon](https://bruno-simon.com/)
- Apple e Aman informaram a escala da imagem, a hierarquia tipográfica e o ritmo editorial. [Apple](https://www.apple.com/) · [Aman](https://www.aman.com/)
- A coleção Landing Love serviu de panorama de interação com WebGL. Lumen e Awwwards não renderizaram de forma útil na consulta. Active Theory e Igloo disponibilizaram pouca informação na extração. [Landing Love](https://www.landing.love/effect/3d-webgl/)

## Revisão visual

- Desktop, antes e depois. [Chegada até indicadores](screenshots/etapa-07/comparativo-desktop-1.jpg) · [Hospedagem até apresentação](screenshots/etapa-07/comparativo-desktop-2.jpg)
- Mobile, antes e depois. [Chegada até indicadores](screenshots/etapa-07/comparativo-mobile-1.jpg) · [Hospedagem até apresentação](screenshots/etapa-07/comparativo-mobile-2.jpg)
- Geologia desktop. [Descoberta](screenshots/etapa-07/desktop-geologia-descoberta.jpg) · [Aproximação](screenshots/etapa-07/desktop-geologia-aproximacao.jpg) · [Tempo profundo](screenshots/etapa-07/desktop-geologia-tempo.jpg) · [Separação](screenshots/etapa-07/desktop-geologia-separacao.jpg) · [Exploração](screenshots/etapa-07/desktop-geologia-exploracao.jpg) · [Reunião](screenshots/etapa-07/desktop-geologia-reuniao.jpg) · [Paisagem](screenshots/etapa-07/desktop-geologia-paisagem.jpg)
- Geologia mobile. [Descoberta](screenshots/etapa-07/mobile-geologia-descoberta.jpg) · [Aproximação](screenshots/etapa-07/mobile-geologia-aproximacao.jpg) · [Tempo profundo](screenshots/etapa-07/mobile-geologia-tempo.jpg) · [Separação](screenshots/etapa-07/mobile-geologia-separacao.jpg) · [Exploração](screenshots/etapa-07/mobile-geologia-exploracao.jpg) · [Reunião](screenshots/etapa-07/mobile-geologia-reuniao.jpg) · [Paisagem](screenshots/etapa-07/mobile-geologia-paisagem.jpg) · [Orientação horizontal](screenshots/etapa-07/mobile-paisagem-geologia.jpg)
- Percurso completo da abertura à apresentação. [Gravação desktop](screenshots/etapa-07/navegacao-desktop.webm) · [Gravação mobile](screenshots/etapa-07/navegacao-mobile.webm)

Os pares usam os mesmos perfis, capítulos e interações de captura. A posição no quadro muda com a reserva do cabeçalho e com a composição espacial. A captura denominada “pórtico dia” registra um ponto da transição anterior ao noturno no roteiro original. As gravações registram percursos navegados no Chromium.

## Validação

- Build de produção, TypeScript e ESLint aprovados.
- 26 execuções Playwright aprovadas em Chromium desktop e mobile. As 22 existentes foram preservadas e quatro execuções novas cobrem âncoras, sobreposição no topo e reversão da sequência geológica.
- A suíte cobre menu e retorno de foco, hotspots, zoom da prancha, plantas, modo de apresentação, navegação por teclado, movimento reduzido, WebGL, ausência de WebGL, ausência de JavaScript e manifesto arquitetônico.
- Orientação horizontal verificada em viewport emulada de 750 × 342, com título abaixo do cabeçalho, ausência de rolagem horizontal e controle manual acessível.
- Conferência SHA-256 de 30 originais concluída. Inclui 26 imagens, três PDFs e o RVT. Nenhuma dependência foi instalada nesta etapa.

## Desempenho

| Medição mobile limitada | Etapa 06 | Etapa 07 |
| --- | ---: | ---: |
| LCP da abertura | 724 ms | 800 ms |
| Primeiro canvas visível ao entrar na geologia sem aquecimento | 4.668 ms | 2.264 ms |
| Primeiro canvas visível após antecipação | 113 ms | 102 ms |
| JavaScript transferido no início | 200.333 B | 201.698 B |
| Imagem da abertura | 98.978 B | 98.978 B |
| CLS | 0 | 0 |
| Chamadas de desenho adicionais na janela ociosa de 750 ms | 0 | 0 |

A medição reproduz o perfil anterior com cache desativado, latência de 150 ms, download de 200.000 B/s, upload de 93.750 B/s e CPU 4× mais lenta. O perfil antecipado permanece 2,7 s nas proximidades da geologia antes da entrada. O tempo mede visibilidade do elemento canvas, um indicador de acesso à cena. [Dados da etapa 06](screenshots/etapa-06/medicoes.json) · [Dados da etapa 07](screenshots/etapa-07/medicoes.json)

A primeira medição do redesign identificou transferência de cerca de 248 kB do renderer na abertura. A antecipação por proximidade agora exige que a visita tenha avançado pelo menos 96 px, preservando a preparação por intenção no menu. Na execução final, o custo inicial retornou a 201,7 kB e o hero permaneceu sem canvas. O LCP final ficou 76 ms acima da execução de referência e o JavaScript inicial aumentou 1.365 B. São medições locais pontuais. O teste não isolou a causa da variação do LCP.

## Limitações

O acervo disponível contém o RVT original. A integração arquitetônica em GLB/GLTF depende de um arquivo exportado, validado e listado no manifesto aprovado. A navegação pública usa as pranchas e perspectivas oficiais enquanto essa exportação estiver pendente.

A condução automática da geologia depende da altura disponível e da preferência de movimento. Em telas baixas e no modo de apresentação, a cena fica em fluxo e usa controles manuais. A medição usa Chromium emulado, com GPU do ambiente de teste. A validação em celulares físicos e projetores permanece pendente.

[Composição espacial](SPATIAL_DESIGN_SYSTEM.md) · [Transições cinematográficas](CINEMATIC_TRANSITIONS.md) · [Direção responsiva](RESPONSIVE_ART_DIRECTION.md)
