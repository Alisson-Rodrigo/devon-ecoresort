# Sistema de transições

FilmMotion inicializa GSAP e ScrollTrigger por importação dinâmica. A posição real da página é a fonte de progresso. As timelines têm scrub, compartilham o referencial de rolagem e são desfeitas quando o contexto de mídia deixa de se aplicar. A janela se mantém sticky durante a mudança das imagens, enquanto a seção continua no fluxo. A barra do cabeçalho usa o progresso total.

| Limiar | Como as cenas compartilham a tela |
| --- | --- |
| Chegada → Origem | O caminho avança em escala sob a marca recortada. Uma máscara abaulada em arenito sobe com a data monumental. |
| Origem → Arquitetura | A fotografia oficial emerge do canvas geológico e permanece como primeiro quadro do ato seguinte. Um recorte elíptico introduz A03. |
| Arquitetura → Habitar | A perspectiva presidencial desliza por uma janela lateral e volta como primeiro quadro da galeria. |
| Habitar → Sentir | O eixo horizontal chega ao chalé padrão e a margem se expande para abrir A15. |
| Sentir → Matéria | O detalhe do spa divide a tela com a sala de massagem. A02 entra por recorte vertical e permanece no início do ato dos materiais. |
| Matéria → Contemplação | O pórtico cresce a partir do rodapé em máscara elíptica, sobre a última vista de madeira. A06 reaparece no início do último ato. |
| Dia → Noite | Cortina vertical entre A06 e A07 e abertura elíptica de A05. A mudança de ponto de vista é editorial. |

As máscaras e o movimento de câmera aparente operam sobre quadros fornecidos. O detalhe tem movimento independente. A galeria altera a posição real de uma área rolável na horizontal, que também aceita teclado e gesto. As amostras ilustrativas giram com a rolagem enquanto visíveis no filme, e a troca manual continua associada às aplicações. Geologia e materiais usam o renderer existente sob demanda. A maquete arquitetônica segue a validação de manifesto do arquivo técnico.

O filme mantém movimento em celular vertical, com menor ampliação, distâncias seletivamente menores, galeria com a próxima vista parcialmente visível e mídia de chegada enquadrada para retrato. Movimento reduzido, viewport abaixo de 620 px e JavaScript indisponível apresentam as imagens em fluxo, com galeria horizontal nativa. O preload explícito se concentra no A01. Os demais quadros preservam carregamento nativo tardio e são posicionados juntos quando pertencem à mesma janela.
