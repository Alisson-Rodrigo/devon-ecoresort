# Checklist de integração 3D

## Disponível nesta etapa

- [x] Gate de manifesto aprovado, validação de dados e de caminhos locais no build.
- [x] Leitura GLB e GLTF, carregamento progressivo e descarte de recursos.
- [x] Camadas de terreno, visão geral, vegetação e setores, seleção por nome de nó e hotspots.
- [x] Alternância de visibilidade, iluminação, vista explodida, câmera, rotação, zoom e acompanhamento opcional por rolagem.
- [x] Fallback para a implantação 2D e tratamento de arquivos indisponíveis.
- [x] Modo de apresentação com pedido de tela cheia por ação do usuário e funcionamento em janela quando o navegador recusa.

## Após a exportação oficial

- [ ] Abrir a cópia do RVT em Revit 2025 e confirmar vínculos, fases e vistas.
- [ ] Exportar terreno e visão geral, conferir três pontos de controle e escala.
- [ ] Gerar os setores, as tipologias confirmadas e suas versões de detalhe.
- [ ] Conferir IDs de edifícios, UVs, materiais, fronteiras e nomenclatura no GLB.
- [ ] Definir as seis estações da câmera, poses e hotspots usando coordenadas verificadas.
- [ ] Verificar a continuidade entre a última pose e o render escolhido.
- [ ] Gerar manifesto aprovado, conferir os hashes dos derivados e executar build e Playwright.
- [ ] Medir transferência, decodificação, fluidez e memória em aparelho físico.

## Evidência técnica

Uma cópia isolada, vinculada apenas a localhost, usou triângulos de teste sem correspondência arquitetônica. O Chromium carregou GLB e GLTF, solicitou LOD detalhado após seleção, alternou visibilidade de um nó, luz e vista explodida, mudou a estação e desmontou o canvas. Nenhum arquivo de teste foi incluído na página pública. A Fullscreen API foi verificada no Chromium e seu fallback em janela está coberto pela suíte Playwright.

Os 30 originais foram conferidos por SHA-256. Build, TypeScript, ESLint e os 22 casos Playwright passaram, incluindo desktop e mobile emulado.
