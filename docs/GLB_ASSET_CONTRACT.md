# Contrato dos arquivos arquitetônicos

A aplicação lê `public/models/manifest.json` durante o build estático. O manifesto deve seguir o [tipo e validador](../lib/architectural-model.ts), usar `version: 1` e ser marcado `approved: true` somente após conferência da autoria. `source` registra nome do RVT, hash SHA-256 e identificador das vistas exportadas. O build verifica a presença das URLs locais declaradas. Quando o manifesto está ausente, a implantação 2D é a experiência pública.

| Arquivo previsto | Função |
| --- | --- |
| `terrain.glb` | Terreno independente, requerido. |
| `masterplan.glb` | Visão geral leve das edificações, opcional. O visualizador alterna a vista geral e os setores detalhados. |
| `reception.glb`, `restaurant.glb` | Recepção e restaurante, separados nos níveis oficiais. |
| `leisure.glb`, `spa.glb` | Lazer e bem-estar, com nós de edifícios identificáveis. |
| `chalet-presidential.glb`, `chalet-premium.glb`, `chalet-family.glb`, `chalet-standard.glb` | Geometrias correspondentes às tipologias confirmadas. As instâncias devem manter posição e orientação de implantação. |
| `chalet-premium-accessible.glb`, `chalet-standard-accessible.glb` | Opcionais e condicionados à geometria específica da variante. |
| `vegetation.glb` | Vegetação independente. Excluir os exemplares já incluídos nos demais arquivos. |

O carregador aceita GLB e GLTF. GLB autocontido é preferível. As URLs precisam começar em `/models/`, usar ASCII minúsculo e hífen, e ter extensão `.glb` ou `.gltf`. Dependências relativas de GLTF devem ficar sob `/models/`. O lote pode usar subpastas versionadas.

## Referência e identificação

- Usar glTF 2.0, sistema destro, +Y para cima e metros. Registrar `coordinates.sourceCrs` com o referencial efetivamente adotado e `sourceOrigin` com o ponto de origem no sistema de fonte. Câmeras, hotspots e deslocamentos usam coordenadas locais glTF. [Especificação Khronos](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
- Definir uma única transformação de coordenadas projetadas para o sistema local. Conferir encaixe com três pontos de controle, nível de acesso e orientação do norte. O visualizador preserva as transformações exportadas. Recentralizar setores independentemente rompe a correspondência espacial.
- `id` é estável por camada. Os nós raiz dos edifícios devem ter nomes idênticos a `sector.buildings`. Manter mapa externo com ID do Revit ou IFC, rótulo e nome do nó. Deduplicação e simplificação não podem eliminar a hierarquia selecionável.
- `viewpoints` ordena o progresso de 0 a 1, com posições e alvos conferidos. `layers` controla a revelação de setores e pode ser uma lista vazia para mostrar o terreno. `renderAnchor` abre o capítulo de render autorizado. `explodedOffset` é um deslocamento de apresentação opcional e a posição de referência continua a do GLB.
- Priorizar PBR metal/roughness. Base color em sRGB. Normais, rugosidade e oclusão como dados lineares. Embutir texturas e testar vidro, transparências, sombreamento e juntas.

## Orçamento inicial proposto

| Entrega | Meta inicial |
| --- | --- |
| Primeira vista | Terreno + visão geral até 4 MB compactados e até 180 mil triângulos visíveis. |
| Setor de primeiro carregamento | Até 2 MB por arquivo e 75 mil triângulos. |
| Variante de detalhe | Usar somente quando posicionamento, largura disponível e seleção justificarem. Texturas até 2.048 px por lado; 1.024 px no primeiro nível. |
| Vegetação | Lote independente, LOD leve, instâncias compatíveis e sem duplicação. |

As metas são ponto de partida. Medir distribuição de malhas, materiais, memória e decodificação no dispositivo alvo. O primeiro `levels[].minScreenSize` é 0 e os limiares sobem estritamente. A implementação monta o nível básico, solicita nível maior para setor selecionado conforme largura do canvas e mantém o primeiro nível enquanto o detalhe carrega. Meshopt é suportado. Draco depende de arquivos homologados locais e de `dracoDecoder: "/models/decoders/draco/"`. A distribuição atual não inclui um decodificador KTX2.
