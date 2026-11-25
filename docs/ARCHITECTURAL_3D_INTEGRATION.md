# Integração futura do modelo arquitetônico

O RVT de recuperação em Downloads/ecoresort usa Revit 2025, tem 571.797.504 bytes e permanece como fonte original. A implantação atual usa a prancha, os fluxos e os setores oficiais. O modelo espera exportação conferida pela autoria.

## Exportação

1. Abrir uma cópia do RVT em Revit compatível no Windows. Conferir vínculos, fases, unidades e as vistas 3D com as pranchas acadêmicas.
2. Exportar o terreno e vistas por setor separadamente, em IFC ou em GLB por uma ferramenta homologada. Usar a mesma origem em toda a exportação e registrar o sistema de coordenadas. Conservar metros, eixo vertical e orientação.
3. Gerar GLB com hierarquia por setor e IDs persistentes de edifícios. Verificar os caminhos de materiais, a orientação das faces e a consistência de cortes e aberturas.
4. Preparar versões de detalhe com redução de polígonos apenas onde a leitura arquitetônica permanecer fiel. Empregar texturas KTX2 e compressão de malha quando o teste visual e de carregamento justificar.
5. Comparar terreno, cotas, posições, volumes e fachadas com a implantação e as perspectivas oficiais. Registrar o hash de cada exportação entregue.

## Integração no site

O [contrato TypeScript](../lib/architectural-model.ts) separa fonte, referência espacial, terreno, setores, edifícios, níveis de detalhe, câmeras e hotspots. O manifesto deve ser preenchido com os dados verificados da exportação. A parte visual pode carregar o terreno primeiro, solicitar a camada do setor próximo, selecionar edifícios por IDs e alternar a visibilidade por grupo. As coordenadas dos hotspots e das trajetórias devem usar a mesma referência local do GLB.

A planta interativa permanece disponível durante o carregamento e em dispositivos sem WebGL. A integração deve reutilizar as estratégias de detecção, descarte e renderização sob demanda existentes. O passo seguinte é implementar o carregador quando houver um arquivo de validação.

## Etapa 06

O contrato agora tem um validador, um gate de presença dos arquivos no build e um visualizador carregado sob demanda com Three.js, React Three Fiber e Drei. As poses, os setores e os offsets são lidos do manifesto. A instalação de um GLB oficial segue condicionada à conferência arquitetônica. Veja [contrato](GLB_ASSET_CONTRACT.md) e [checklist](3D_INTEGRATION_CHECKLIST.md).
