# Roteiro de desenvolvimento

| Etapa | Trabalho | Critério de saída |
| --- | --- | --- |
| 01. Auditoria | Inventariar, revisar imagens, avaliar stack e propor direção. | Os cinco documentos estão entregues e os originais preservados. |
| 02. Definição criativa | Definir imagem de abertura, arco narrativo e intensidade do movimento. Confirmar a identificação dos ambientes e os créditos. | Direção criativa definida antes de implementar a interface. |
| 03. Base e prova de conceito | Criar a base Next.js com TypeScript e Tailwind. Fixar versões e lockfile com pnpm. Gerar derivados das imagens selecionadas em pasta própria. Prototipar o hero e uma passagem dia/noite com GSAP/ScrollTrigger. | Build reproduzível, abertura legível em desktop e celular, transição sem distorção espacial. |
| 04. Conteúdo e interação | Montar os capítulos com imagens confirmadas, legendas e navegação. Incorporar plantas e tipologias conforme a chegada de material oficial. Testar Lenis ou canvas somente quando a direção aprovada exigir. | Conteúdo navegável por toque e teclado, com variantes estáticas e identificação acadêmica visível. |
| 05. Validação | Conferir os enquadramentos com a equipe de arquitetura. Medir desempenho em celular e desktop, verificar contraste, foco, movimento reduzido e leitura com JavaScript desativado. | Créditos e legendas conferidos. Versão pronta para apresentação acadêmica. |

Para avaliar a abertura, usar como metas propostas LCP até 2,5 s, CLS até 0,1 e INP até 200 ms. Em laboratório, registrar dispositivo, rede e condições de cache para repetir as medições. Verificar a fluidez separadamente em um celular real e preservar enquadramento e legibilidade quando as animações estiverem desativadas.

## Estado após a etapa 02

O briefing aprovou a direção geral e autorizou a implementação da base e da narrativa inicial. A entrega cobre os cinco momentos e os créditos acadêmicos. A etapa seguinte pode desenvolver os capítulos de lazer e bem-estar a partir dos renders confirmados. Implantação completa, tipologias e comparações com plantas dependem de material oficial. As decisões sobre WebGL e Lenis podem ser revisitadas diante de uma cena concreta e de resultados em dispositivos reais.

## Atualização da etapa 03

- Entregues inventário complementar, marca oficial, extração de assets, storyboard A–G e [diagnóstico 3D](3D_FEASIBILITY.md).
- Próximo incremento proposto: Origem e Localização, usando fotografias autorais e mapas com suas escalas legíveis.
- Incremento seguinte: Implantação e Chalés, começando pelas vistas originais e pelas seis plantas. Solicitar pranchas técnicas, volumes específicos das variantes acessíveis e dados separados antes de avançar com sobreposições precisas.

## Etapa 04

A etapa 04 entrega a exposição expandida, a implantação interativa e duas cenas conceituais. A integração arquitetônica depende de uma exportação confirmada do RVT. Após validar a geometria exportada, medir o carregamento sob rede móvel e verificar a fluidez em aparelhos físicos.

## Etapa 05

Após o refinamento da etapa 05, falta validar a exportação arquitetônica e medir o comportamento em dispositivos físicos. A entrega aceita GLB ou GLTF com terreno, setores, IDs, origens e níveis de detalhe separados. Veja o [contrato de integração](ARCHITECTURAL_3D_INTEGRATION.md).

## Etapa 06

A próxima entrega material é a dupla terreno + implantação geral exportada do Revit e conferida junto às pranchas. As seis poses, a posição dos hotspots e os três pontos de controle devem ser definidos a partir da exportação. Veja [guia](REVIT_EXPORT_GUIDE.md) e [storyboard](ARCHITECTURAL_CAMERA_STORYBOARD.md).

## Etapa 07

Consulte o [relatório do redesign espacial](STAGE_07_VISUAL_REDESIGN.md) para a evolução da exposição, a validação e os registros comparativos.

## Etapa 08

Consulte o [relatório da exploração arquitetônica](STAGE_08_ARCHITECTURAL_EXPERIENCE.md) para o estado atual, o diagnóstico BIM e a validação.

## Etapa 09

Consulte o [redesign cinematográfico](STAGE_09_CINEMATIC_REDESIGN.md) para o filme em sete atos, a consulta arquitetônica e a validação.
