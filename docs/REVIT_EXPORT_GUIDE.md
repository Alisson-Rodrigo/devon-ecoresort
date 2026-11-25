# Exportação do Devon no Revit 2025

O original `TCC - ECORESORT(Recuperação).rvt` permanece em Downloads/ecoresort, com 571.797.504 bytes e SHA-256 `dfbcc60c381ddbc870f25e1b04b2ff18d3343f1bf54d73bd5a83a0bf9042e085`. O cabeçalho indica Revit 2025. No Ubuntu da etapa 06 não há runtime de Revit, IFC ou FBX exportado. A etapa preparou o fluxo local. Nenhum arquivo foi enviado a serviços externos.

## Caminho recomendado

1. Em uma estação Windows com Revit 2025 disponível, copiar o RVT e manter o original intacto. Abrir a cópia de recuperação e conferir avisos, vínculos, fases e níveis. Se o Revit solicitar auditoria ou atualização, operar somente na cópia. [Requisitos Autodesk do Revit 2025](https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/System-requirements-for-Revit-2025-products.html)
2. Preparar vistas 3D duplicadas para terreno, implantação e setores. Usar visibilidade e filtros de categorias. A caixa de corte auxilia a inspeção, mas é preciso conferir o resultado, pois o exportador IFC pode incluir elementos recortados. Exportar três pontos de controle não colineares e registrar norte, unidades e base de coordenadas. [Vistas parciais Autodesk](https://help.autodesk.com/cloudhelp/2025/ENU/Revit-DocumentPresent/files/GUID-DAD0D8BD-C17B-4FCB-9635-C53925A47AA6.htm)
3. Exportar **Arquivo → Exportar → IFC** por vista, de preferência testando IFC4 Reference View e mantendo a versão consistente. Conferir visibilidade, opções de vínculo e o log da exportação. Usar a mesma origem ou transformação em todos os lotes, inclusive terreno e vegetação. [Exportação IFC Autodesk](https://help.autodesk.com/cloudhelp/2025/ENU/Revit-DocumentPresent/files/GUID-14037C31-EBAD-41A8-9099-E6DD65BB626E.htm)
4. No Ubuntu, abrir o IFC local no Blender com [Bonsai](https://docs.bonsaibim.org/) para conferir cotas, hierarquia, materiais e visadas. O [IfcConvert](https://docs.ifcopenshell.org/ifcconvert.html) pode converter diretamente, com `IfcConvert terreno.ifc terreno-bruto.glb`. Esse GLB intermediário deve voltar à comparação visual e espacial. Quando a conversão direta perder UVs, materiais ou nomes, corrigir na sessão local do Blender sem alterar o IFC de origem.
5. No Blender, exportar glTF 2.0 em GLB, por seleção. Conferir que a transformação global para Y para cima e metros foi aplicada uma vez. Preservar a origem comum nos arquivos de cada setor. Atribuir nomes estáveis a nós e verificar IDs após qualquer agrupamento. [Exportador glTF do Blender](https://docs.blender.org/manual/en/latest/addons/import_export/scene_gltf2.html)

### Alternativas e compressão

- **FBX** é uma alternativa de intercâmbio visual, exportada de uma vista 3D do Revit. Pode ajudar quando a prioridade são acabamentos e UVs. Validar unidades, eixo vertical, pivôs e IDs no Blender e preservar o IFC como referência semântica. [Exportação FBX Autodesk](https://help.autodesk.com/cloudhelp/2025/ENU/RevitLT-DocumentPresent/files/GUID-C8038EFE-FB14-4591-85A1-8407B2BDDD0A.htm)
- **Meshopt** é a primeira opção de teste. **Draco** é aceitável se a redução compensar seu tempo de decodificação. Escolher um perfil por exportação. O CLI é opcional e serve para ler GLB/GLTF já exportados. [glTF Transform](https://gltf-transform.dev/cli)
- **Texturas** podem usar WebP, PNG e JPEG conforme transparência, compatibilidade e legibilidade. KTX2 depende de integrar e validar o transcodificador no visualizador. Evitar processar conjuntamente os modelos e mudar a origem por arquivo.

Com o CLI oficial disponível, os comandos a seguir geram derivados locais e um relatório, preservando o GLB bruto.

```bash
gltf-transform inspect terrain-bruto.glb
gltf-transform meshopt terrain-bruto.glb terrain.glb --level medium
gltf-transform inspect terrain.glb
```

Começar pela dupla terreno + implantação geral. Depois dos testes de encaixe, exportar os setores e as tipologias conforme o [contrato](GLB_ASSET_CONTRACT.md).
