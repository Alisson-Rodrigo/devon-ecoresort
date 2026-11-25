# Viabilidade 3D e WebGL

Na etapa 03, nenhum GLB, GLTF, FBX, OBJ, IFC, RVT, SKP, BLEND, CAD ou outro modelo utilizável foi encontrado no diretório do projeto ou entre os arquivos identificados do Devon ao lado dele. O memorial menciona o modelo no Revit. Os PDFs entregues disponibilizam representações bidimensionais do projeto. A extração preserva a resolução das imagens incorporadas e os contornos que já são vetores.

| Recurso | Implementação viável agora | Condição para avançar |
| --- | --- | --- |
| Origem e paisagem | Panorâmica curta, parallax a partir de recortes verificados e CSS ou GSAP | Evitar oclusões que exijam completar a fotografia. Manter a foto integral no modo estático. |
| Topografia e implantação | SVG, rótulos acessíveis e revelação entre quadros | Solicitar planta georreferenciada e camadas separadas para sobreposição e interação mais precisa. |
| Plantas e volumetrias | Máscaras, transições por corte, comparações lado a lado e ampliação de desenhos | Parear por ambiente e tipologia comprovados. Solicitar versões de resolução maior das pranchas executivas. |
| Materiais e sustentabilidade | Imagens, SVG e interações leves | Publicar créditos das amostras e explicitar a origem dos indicadores. |

Para uma cena arquitetônica real, solicitar RVT ou IFC oficial e autorização para usar uma exportação do recorte pretendido. Validar unidades, orientação, níveis, origem local, vínculos de cena, coordenadas e visibilidade de elementos. Exportar GLB de teste, comparar as vistas com os desenhos e avaliar malhas, materiais, texturas, tamanho e desempenho em celular. Só então escolher Three.js, React Three Fiber e Drei. A base com rolagem nativa e GSAP continua suficiente para os efeitos desta etapa.

## Etapa 04

Foi localizado um RVT Revit 2025 de recuperação com 571.797.504 bytes. A leitura local do cabeçalho foi confirmada. O Ubuntu atual não dispõe de tradução RVT instalada. O encaminhamento e as duas cenas conceituais estão em [experiências WebGL](3D_EXPERIENCES.md).
