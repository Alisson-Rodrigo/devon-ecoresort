# Storyboard arquitetônico 3D

As posições devem ser preenchidas após inspecionar a exportação. Os intervalos abaixo são proporções narrativas de rolagem, sem coordenadas simuladas do projeto.

| Progresso | Momento | Câmera, camadas e interação |
| --- | --- | --- |
| 0,00–0,16 | Revelação da topografia | Abrir oblíquo alto, com alvo no terreno. `layers: []` mantém os setores ocultos. Apresentar orientação e escala somente após verificar os eixos exportados. |
| 0,16–0,32 | Surgimento das edificações | Aproximar para uma vista oblíqua e ativar os setores aprovados no primeiro nível. Manter os volumes em suas cotas e posições. |
| 0,32–0,49 | Identificação dos setores | Manter enquadramento legível e habilitar hotspots. Permitir consulta por botão, tela sensível ao toque ou teclado. |
| 0,49–0,71 | Percurso pela implantação | Interpolar posição e alvo entre vistas conferidas do acesso e do núcleo comum, com margem para fachadas e relevo. A rolagem acompanha a progressão nos dois sentidos. |
| 0,71–0,88 | Chalés e espaços coletivos | Selecionar setores individualmente, solicitar detalhe e aproximar por estações de câmera. Confirmar a correspondência de cada tipologia acessível antes de habilitá-la. |
| 0,88–1,00 | Passagem às renderizações | Alinhar o último enquadramento com um render oficial quando possível. O botão configurado por `renderAnchor` conduz ao capítulo correspondente. |

O [visualizador](../components/architecture/viewer-canvas.tsx) combina estado de seleção, luz conceitual diurna/noturna, visibilidade e poses provenientes do manifesto. A vista explodida é opcional por setor e usa offsets fornecidos. A rotação manual suspende o movimento de câmera em curso. Em movimento reduzido, o acompanhamento por rolagem é desativado e as vistas explícitas permanecem disponíveis. A implantação 2D é a referência acessível e visual quando o modelo estiver ausente ou indisponível.
