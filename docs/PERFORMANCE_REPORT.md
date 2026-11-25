# Validação e desempenho

A aplicação foi executada com o build estático de produção do Next.js. A validação usa Chromium via Playwright em desktop de 1440 × 900 e mobile emulado de 390 × 844. O teste percorre os capítulos, verifica WebGL, alterna mapas, camadas e plantas, ativa hotspots e explora a galeria. Os testes de regressão também cobrem rolagem reversa, navegação por teclado, links diretos, movimento reduzido e conteúdo sem JavaScript.

A01 segue com preload responsivo. O acervo dos capítulos usa lazy loading e os módulos de cena são divididos em arquivos carregados sob demanda. O desempenho observado localmente descreve o ambiente de laboratório.

## Resultados

Build, TypeScript, ESLint e 14 testes Playwright aprovados. O navegador confirmou canvas ativo nas duas cenas, a vista explodida, o fallback sem WebGL e as interações dos capítulos.

| Abertura local | Desktop | Mobile emulado |
| --- | ---: | ---: |
| LCP | 160 ms | 108 ms |
| CLS | 0,0021 | 0 |
| JavaScript transferido | 152 kB | 152 kB |
| Imagem A01 transferida | 253 kB | 99 kB |
| Canvas ativo no hero | 0 | 0 |

Uma amostra por viewport no Chromium headless, servido localmente, sem simulação de rede. A medição de JavaScript foi coletada na abertura, antes da visita às cenas 3D. Não há amostra de aparelho físico, de rede móvel ou de INP de campo.

- [Capturas desktop e mobile](screenshots/etapa-04/)
- [Navegação gravada em desktop](screenshots/etapa-04/navegacao-desktop.webm)
- [Navegação gravada em mobile](screenshots/etapa-04/navegacao-mobile.webm)

## Limites

O RVT continua como fonte arquitetônica para a futura exportação do modelo. O mapa avança por documentos de escalas diferentes, sem interpolação geográfica. A trilha dos chalés acompanha a rolagem vertical em desktops altos e usa rolagem horizontal nativa nas telas menores. Os percentuais permanecem legíveis como texto, e a animação quantitativa é aplicada ao arco de permeabilidade.


## Etapa 05

Build, TypeScript, ESLint e 14 testes Playwright passaram. A execução cobriu controle de cena 3D, movimento reduzido, zoom e retorno de foco da prancha, navegação por capítulos, rolagem reversa, WebGL indisponível e conteúdo sem JavaScript. Os 26 JPEGs, três PDFs e o RVT foram conferidos por SHA-256.

O Chromium foi executado com desktop 1440 × 900, mobile emulado 390 × 844 e mobile com cache desativado, download de 1,6 Mb/s, latência de 150 ms e limitação de CPU em 4×. A medição da cena normal é de uma reabertura após a gravação. No cenário limitado, é a primeira montagem após a abertura. A duração registra a visibilidade inicial do canvas. Os valores descrevem o laboratório local, sem dados de campo, GPU de aparelho físico ou INP.

- [Capturas e gravações](screenshots/etapa-05/)
- [Medições brutas](screenshots/etapa-05/medicoes.json)
- [Otimização WebGL](WEBGL_OPTIMIZATION.md)

| Amostra | Desktop | Mobile emulado | Mobile com limitação |
| --- | ---: | ---: | ---: |
| LCP | 124 ms | 108 ms | 720 ms |
| CLS | < 0,001 | 0 | 0 |
| JavaScript inicial transferido | 198 kB | 198 kB | 198 kB |
| Imagem A01 transferida | 253 kB | 99 kB | 99 kB |
| Canvas ativo no hero | 0 | 0 | 0 |
| Tempo até o canvas geológico visível | 34 ms | 30 ms | 4.635 ms |
| Chamadas de desenho em 750 ms de repouso | 0 | 0 | 0 |

A transferência inicial de JavaScript foi de aproximadamente 152 kB na etapa 04 e 198 kB nesta amostra. A primeira montagem da cena na rede limitada continua sendo o principal custo observado. Os dois SVGs de implantação economizam cerca de 2,52 MB no total frente às versões web da etapa anterior.

## Etapa 06

Comparação no mesmo Chromium headless, com mobile emulado de 390 × 844, cache desativado, download de 1,6 Mb/s, latência de 150 ms e CPU 4× mais lenta. Cada linha é uma amostra. O cenário de antecipação deixa o visitante 2,7 s na região próxima à geologia antes de entrar no canvas.

| Condição | LCP do hero | JavaScript inicial | Tempo até canvas geológico visível |
| --- | ---: | ---: | ---: |
| Etapa 05, acesso direto | 720 ms | 198.260 bytes | 4.635 ms |
| Etapa 06, acesso direto | 724 ms | 200.333 bytes | 4.668 ms |
| Etapa 06, com antecipação | 716 ms | 200.333 bytes | 113 ms após entrar na cena |

O acesso direto manteve a ordem de grandeza da etapa anterior. A antecipação adianta a transferência, em vez de reduzir o tempo total de download. O hero continuou com zero canvas ativo e o teste registrou zero chamadas de desenho durante 750 ms de repouso. Os valores não representam desempenho em produção ou em GPU física.

- [Medições brutas](screenshots/etapa-06/medicoes.json)
- [Capturas e gravações](screenshots/etapa-06/)
- [Guia de exportação e contexto do RVT](REVIT_EXPORT_GUIDE.md)

## Etapa 07

Consulte o [relatório do redesign espacial](STAGE_07_VISUAL_REDESIGN.md) para a evolução da exposição, a validação e os registros comparativos.

O teste mobile limitado da etapa 07 mediu 800 ms de LCP, 2.264 ms para entrada sem aquecimento e 102 ms com antecipação. A transferência inicial foi de 201.698 B de JavaScript, com o canvas fora da abertura. A instrumentação e o comparativo completo estão na seção de desempenho do relatório da etapa.

## Etapa 08

Consulte o [relatório da exploração arquitetônica](STAGE_08_ARCHITECTURAL_EXPERIENCE.md) para o estado atual, o diagnóstico BIM e a validação.

## Etapa 09

Consulte o [redesign cinematográfico](STAGE_09_CINEMATIC_REDESIGN.md) para o filme em sete atos, a consulta arquitetônica e a validação.
