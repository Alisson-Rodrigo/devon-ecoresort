# Devon Ecoresort · Etapa 08

[Abrir a experiência local](http://127.0.0.1:3000)

A exposição acadêmica conserva os 15 capítulos, os três interlúdios e a identidade da etapa anterior. A implantação ganhou uma leitura cinematográfica em seis momentos e um percurso manual para consulta. O visitante pode abrir as seis pranchas do atlas, explorar oito setores, ampliar a prancha integral e alternar entre planta e perspectiva nos setores documentados.

## Recursos e limites

- **Implantação em seis movimentos.** Topografia, implantação, fluxos, setores, vista aérea e escala humana são percorridos por rolagem reversível ou pelos controles. As máscaras e aproximações operam sobre planos gráficos 2.5D.
- **Consulta arquitetônica.** Acesso a desenhos, tipologias e galeria pelo menu. A ampliação no setor mantém as proporções do documento. Os desenhos de bases diferentes são exibidos de forma independente.
- **Tipologias.** Comparação de duas entre seis plantas, vista volumétrica correspondente e capacidade por família confirmada no memorial. As variantes acessíveis exibem suas plantas específicas e indicam as vistas compartilhadas.
- **Jornada.** Sete vistas oficiais, da chegada à paisagem noturna, com enquadramentos informados pelas fontes e animação vinculada à rolagem onde suportada.
- **Geologia e bioclimática.** A fase Tempo profundo exibe o número integralmente. O painel explicativo recebeu fundo de leitura. A vegetação, a proteção solar e os fluxos de ventilação são tratados qualitativamente com base no memorial.
- **Geometria oficial.** O RVT está íntegro. Ainda não há exportação oficial para o visualizador arquitetônico. A cena geológica e a biblioteca de materiais continuam conceituais. O teste de GLB sintético usa um arquivo construído em memória, isolado da aplicação.

## Registros

| Experiência | Desktop | Mobile |
| --- | --- | --- |
| Menu agrupado | [Captura](screenshots/etapa-08/desktop-menu.jpg) | [Captura](screenshots/etapa-08/mobile-menu.jpg) |
| Geologia · Tempo profundo | [Captura](screenshots/etapa-08/desktop-geologia-tempo.jpg) | [Captura](screenshots/etapa-08/mobile-geologia-tempo.jpg) |
| Implantação · Caminhos | [Captura](screenshots/etapa-08/desktop-implantacao-caminhos.jpg) | [Captura](screenshots/etapa-08/mobile-implantacao-caminhos.jpg) |
| Setor · Planta | [Captura](screenshots/etapa-08/desktop-setor-planta.jpg) | [Captura](screenshots/etapa-08/mobile-setor-planta.jpg) |
| Chalé · Planta | [Captura](screenshots/etapa-08/desktop-chale-planta.jpg) | [Captura](screenshots/etapa-08/mobile-chale-planta.jpg) |
| Chalé · Perspectiva | [Captura](screenshots/etapa-08/desktop-chale-perspectiva.jpg) | [Captura](screenshots/etapa-08/mobile-chale-perspectiva.jpg) |
| Comparação das tipologias | [Captura](screenshots/etapa-08/desktop-comparacao.jpg) | [Captura](screenshots/etapa-08/mobile-comparacao.jpg) |
| Consulta arquitetônica | [Captura](screenshots/etapa-08/desktop-consulta.jpg) | [Captura](screenshots/etapa-08/mobile-consulta.jpg) |
| Estratégias ambientais | [Captura](screenshots/etapa-08/desktop-sustentabilidade.jpg) | [Captura](screenshots/etapa-08/mobile-sustentabilidade.jpg) |
| Jornada · Piscinas | [Captura](screenshots/etapa-08/desktop-jornada-5.jpg) | [Captura](screenshots/etapa-08/mobile-jornada-5.jpg) |

[Rolagem contínua sem menu](screenshots/etapa-08/rolagem-desktop.webm) · [Demonstração de interações](screenshots/etapa-08/interacoes-desktop.webm) · [Roteiro de gravação](../scripts/review-stage08.mjs)

A inspeção da primeira rodada levou a ajustar a legenda geológica sobre a rocha e a fixar a prancha junto à consulta de setores em telas largas. A revisão usou Chromium, viewport desktop de 1440 × 900 e mobile emulado de 390 × 844.

## Verificação

Build, TypeScript e ESLint aprovados. A suíte Playwright executou 32 casos em desktop e mobile. Foram preservados os 26 anteriores, com uma seleção de botão tornada exata pela adição de um rótulo semelhante. Os novos casos cobrem menu, setor, planta, comparação de tipologias, percurso reversível de implantação e GLTFLoader isolado. A inspeção do Git confirmou a integridade dos JPEGs, derivados e recursos públicos. O RVT e os três PDFs locais coincidem com os hashes da etapa anterior.

## Desempenho

| Perfil mobile limitado | Etapa 07 | Etapa 08 |
| --- | ---: | ---: |
| LCP na abertura | 800 ms | 836 ms |
| Primeiro canvas visível ao entrar na geologia sem antecipação | 2.264 ms | 2.253 ms |
| Primeiro canvas após antecipação | 102 ms | 114 ms |
| JavaScript inicial | 201.698 B | 203.619 B |
| Imagem da abertura | 98.978 B | 98.978 B |
| CLS na entrada | 0 | 0 |

O protocolo repete a etapa 07 com cache desativado, latência de 150 ms, download de 200.000 B/s, upload de 93.750 B/s, CPU 4× e 2,7 s de permanência perto da geologia no perfil antecipado. O LCP aumentou 36 ms na amostra e o bundle inicial cresceu 1.921 B. Nenhum canvas está montado na abertura. As medições são de laboratório e não isolam causas para mudanças pequenas de tempo. O total público em disco é aproximadamente 9,7 MiB. As novas experiências reutilizam os arquivos já existentes. Os diagramas SVG de fluxos e setores têm aproximadamente 328 e 348 KiB em disco e são solicitados quando usados. [Medições da etapa 07](screenshots/etapa-07/medicoes.json) · [Medições da etapa 08](screenshots/etapa-08/medicoes.json)

## Pendências

A maquete, a vista explodida arquitetônica e os movimentos de câmera sobre terreno e edifícios dependem da exportação, aprovação e conferência de posições e escala. Falta validação em dispositivos físicos e projetores. As plantas são apresentadas integralmente, com capacidades documentadas por família. Não foi feita vetorização de ambientes nem leitura automatizada das áreas individuais.

[Diagnóstico BIM](BIM_CONVERSION_DIAGNOSTIC.md) · [Exploração](ARCHITECTURAL_EXPLORATION.md) · [Transições](ARCHITECTURAL_TRANSITIONS.md) · [Jornada](DEVON_CINEMATIC_JOURNEY.md)
