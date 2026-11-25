# Experiências WebGL

A Origem Geológica usa sete malhas extrudadas com contornos irregulares, microvariação de altura, texturas de grão procedurais e iluminação direcional quente. A posição na janela controla aproximação e rotação. Girar e Separar camadas permitem inspecionar a amostra com teclado e toque. O objeto é identificado como representação conceitual de arenito.

A Materialidade apresenta pedra, madeira, cerâmica, vidro e cobogó. O seletor altera malha, cor, relevo e rugosidade. A seção usa amostras ilustrativas e, quando selecionadas, reproduções do catálogo do memorial identificadas separadamente. O vidro é translúcido e o cobogó tem aberturas geométricas.

As cenas carregam o módulo WebGL sob demanda. O canvas é montado quando visível e removido fora da área observada. A resolução de renderização tem DPR máximo de 1,4. As malhas e texturas criadas pela aplicação são liberadas ao desmontar. Quando WebGL 2 falha, a área exibe uma alternativa gráfica e o conteúdo editorial permanece disponível. A preferência de movimento reduzido desativa a reação de câmera à rolagem e ao cursor. Os controles explícitos continuam disponíveis.

## Modelo arquitetônico

O RVT recebido usa o formato Revit 2025, build 20251111_1515 (x64). Tem 571.797.504 bytes e fica em Downloads/ecoresort. SHA-256: `dfbcc60c381ddbc870f25e1b04b2ff18d3343f1bf54d73bd5a83a0bf9042e085`.

O Ubuntu permite inspecionar o cabeçalho, mas não há runtime nativo do Revit ou um tradutor RVT local configurado. A versão de recuperação deve ser aberta e validada no Revit 2025 ou posterior em Windows. Para integrar um 3D arquitetônico, exportar uma vista 3D revisada para IFC, conferir vínculos, orientação, unidades e origens, e converter o recorte para GLB com materiais e níveis verificados. A implantação atual explora os desenhos vetoriais e raster oficiais.

- [Requisitos do Revit 2025](https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/System-requirements-for-Revit-2025-products.html)
- [Manual de exportação IFC](https://static.au-uw2-prd.autodesk.com/Class_Handout_BES500080_Revit_IFC_Manual_v2.pdf)

Foram avaliados o [ODA BimRv](https://www.opendesign.com/products/bimrv), que depende de SDK licenciado e instalado, e [Autodesk Platform Services](https://aps.autodesk.com/en/docs/model-derivative/v2/overview), que usa tradução externa. Nenhum dos dois estava configurado como conversor local. O RVT não foi enviado para conversão externa.

## Etapa 05

Na etapa 05, os estratos passaram a usar malhas indexadas com relevo e mapas procedurais separados. A biblioteca ganhou pedestal, iluminação e painel de aplicação arquitetônica. Os contextos renderizam sob demanda. Veja [otimização WebGL](WEBGL_OPTIMIZATION.md).

## Etapa 06

O visualizador arquitetônico fica separado das duas experiências conceituais. A geologia antecipa o módulo quando o visitante se aproxima ou escolhe o capítulo no menu. A cena ainda é montada apenas na área observada. As métricas distinguem uma abertura direta de uma chegada com antecipação.
