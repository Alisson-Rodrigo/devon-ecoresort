# Diagnóstico BIM · Etapa 08

| Insumo | Inventário |
| --- | --- |
| Fonte | `TCC - ECORESORT(Recuperação).rvt`, Revit 2025, 571.797.504 bytes |
| Integridade | SHA-256 `dfbcc60c381ddbc870f25e1b04b2ff18d3343f1bf54d73bd5a83a0bf9042e085`, igual ao registrado na etapa 06 |
| Geometria de intercâmbio | Nenhum IFC, FBX, OBJ, GLB ou GLTF encontrado no repositório e em Downloads |
| Ferramentas locais | Ubuntu 26.04.1. Revit, Blender, IfcConvert, IfcOpenShell, FreeCAD e Wine ausentes nas verificações de comandos e módulos |
| Acesso a Windows | Nenhuma estação Windows autorizada e acessível foi identificada nesta sessão |

O RVT foi inspecionado em leitura e permanece fora do repositório e de `public/`. A abertura direta depende de um ambiente compatível com o Revit. O IfcConvert recebe IFC, IFCZIP ou IFCXML. Blender com Bonsai trabalha a partir do IFC exportado. Nenhum conversor foi instalado e nenhum BIM foi enviado a terceiros. [Requisitos Autodesk](https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/System-requirements-for-Revit-2025-products.html) · [IfcConvert](https://docs.ifcopenshell.org/ifcconvert.html)

## Exportação local em estação Windows autorizada

1. Copie o arquivo de recuperação. No Revit 2025, abra a cópia e confira vínculos, fases, níveis, norte e avisos.
2. Duplique vistas 3D para terreno e implantação geral, seguidas pelos lotes de recepção, restaurante, lazer, spa, chalés e vegetação. Registre três pontos de controle não colineares e preserve uma origem comum.
3. Use `Arquivo → Exportar → IFC` com um perfil consistente, como IFC4 Reference View. Selecione os elementos visíveis da vista e confira cada IFC, inclusive vínculos e elementos nas bordas de corte.
4. No Ubuntu, com IfcConvert oficial disponível, gere derivados com `IfcConvert terreno.ifc terreno-bruto.glb`. Use Bonsai/Blender para conferir material, UV, escala, hierarquia e a correspondência com as pranchas. Evite recentralizar setores individualmente.
5. Exporte em glTF 2.0, metros e +Y para cima. Comece por terreno e vista geral, depois avalie os níveis de detalhe por setor. Registre proveniência, nós, origem, hotspots e poses de câmera no manifesto. Aprove com a autoria e rode um novo build.

O fluxo em [Guia Revit](REVIT_EXPORT_GUIDE.md) e [Contrato GLB/GLTF](GLB_ASSET_CONTRACT.md) segue aplicável. Nesta entrega, o GLTFLoader foi exercitado com um GLB mínimo criado em memória por um teste. O recurso sintético existe somente no teste.
