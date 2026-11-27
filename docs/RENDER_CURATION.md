# Curadoria de renderizações

Revisão visual das 26 imagens de origem, das perspectivas de chalés e da fotografia da Cidade Encantada. A reconstrução prioriza a fotografia arquitetônica, o fluxo natural e a leitura sem animações. [Catálogo dos originais](ASSET_CATALOG.md)

| Seleção | Motivo e aplicação |
| --- | --- |
| A01 | Caminho, lago, vegetação e pórtico formam planos distintos. A versão mobile já reenquadra o pórtico. |
| Cidade Encantada | Fotografia de Rocha (2026). Na raiz, acompanha o texto sobre o território. A sala geológica permanece na consulta acadêmica. |
| A03 e A06 | A vista elevada mostra a praça e as coberturas. A03 é o quadro expansível da arquitetura; A06 participa da transição dia/noite. |
| Presidencial, Premium, Familiar e Padrão | Perspectivas volumétricas oficiais dos slides 37, 38, 40 e 41. As perspectivas e plantas ficam na consulta acadêmica, fora da galeria da landing page. As seis plantas e as variantes acessíveis ficam na consulta. |
| A21, A13, A17 e A10 | Sequência horizontal da landing page: piscina, spa, sala de massagem e terraço coberto com balcão. A10 recebe uma legenda descritiva, sem associação não confirmada a restaurante. A15 acompanha a materialidade, como detalhe da fachada de pedra e vidro. |
| A02 | O enquadramento frontal evidencia cobertura, madeira e pilares inclinados. A legenda evita atribuir programa ainda por confirmar. |
| A07 e A05 | A07 mostra o pórtico iluminado. A05 fecha com o reflexo do conjunto no lago. A06/A07 dividem um quadro delimitado; A05 encerra a sequência. Os derivados mobile existentes preservam enquadramentos específicos. |

A04 e A18 são alternativas de praça e fachadas. A08 se aproxima de A01. A09, A10, A11, A12, A14, A16, A19, A20, A22, A24, A25 e A26 documentam outras vistas e detalhes. A23 repete A22 byte a byte. Os originais seguem no acervo. Plantas, mapas e indicadores foram mantidos em **Conheça o projeto**. A sauna continua identificada em planta, sem atribuição de um render específico.

O [painel histórico de composição](screenshots/etapa-09/conceito-composicao.jpg) documenta a versão anterior. Os registros atuais ficam em `output/playwright/devon-rebuild`, incluindo capturas completas, quatro transições em cinco posições e comparativos. Os quadros aplicados ao site são os arquivos oficiais revisados.

## Derivado da abertura

A01 recebeu uma codificação AVIF em `public/renders/optimized/`, gerada diretamente do JPEG oficial por `scripts/prepare-hero.mjs`. O recorte mobile conserva os 640 × 685 px e o centro x=665 do script original. A versão mobile ocupa 45.446 B, ante 98.678 B do WebP existente. O `picture` mantém WebP como alternativa. Originais e derivados anteriores permanecem intactos. O manifesto registra parâmetros e SHA-256 da fonte.
