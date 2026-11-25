export const atlas = [
  {id:'geologia',title:'Origem geológica'}, {id:'capadocia',title:'Capadócia Nordestina'},
  {id:'localizacao',title:'Localização e território'}, {id:'conceito',title:'Conceito arquitetônico'},
  {id:'implantacao',title:'Implantação e setorização'}, {id:'indicadores',title:'O território em números'},
  {id:'hospedagem',title:'Hospedagem e tipologias'}, {id:'gastronomia',title:'Gastronomia e recepção'},
  {id:'lazer',title:'Lazer e bem-estar'}, {id:'materiais',title:'Materialidade'},
  {id:'sustentabilidade',title:'Sustentabilidade'}, {id:'galeria',title:'Galeria arquitetônica'},
] as const;

export const maps = [
  ['Brasil','mapa-brasil','Do Brasil ao Piauí, no Nordeste.'],
  ['Piauí e Picos','mapa-piaui','O município integra a região de Picos, polo regional de serviços e conexões.'],
  ['São José do Piauí','mapa-municipio','O terreno fica na zona rural de São José do Piauí.'],
  ['Capadócia Nordestina','mapa-acesso-regional','A chegada passa pela PI-245 e segue por estrada rural. O terreno fica a aproximadamente 2 km da Capadócia, segundo o TCC.'],
  ['Terreno','mapa-terreno','O diagnóstico posiciona o terreno em 6°54′05,3″ S, 41°25′05,0″ O.'],
];

export const sectors = [
  ['Guarita','Controle e orientação na chegada pela via local.',45.8,28],
  ['Recepção e restaurante','Núcleo de acolhimento e alimentação em níveis sobrepostos.',55,41],
  ['Lazer','Piscinas, espaços recreativos e bem-estar na parte alta.',63,62],
  ['Hospedagem','Chalés independentes, distribuídos em cotas sucessivas.',82,64],
  ['Serviço','Setor de apoio com lavanderia, oficina e dependências de funcionários.',53,24],
  ['Horta e compostagem','Aproveitamento de resíduos orgânicos e cultivo previstos no programa.',49,22],
  ['Reservatórios','Armazenamento de água associado a diferentes grupos de edificações.',73,85],
  ['Efluentes','Área de tratamento de efluentes prevista na cota mais baixa.',96,8],
] as const;

export const chalets = [
  ['Presidencial','presidencial','A suíte principal, com closet e área externa com piscina, ocupa a faixa mais alta da implantação e privilegia as visadas.'],
  ['Premium','premium','A planta articula suíte, closet, banheiro e varanda. A implantação acompanha a faixa de cotas abaixo dos presidenciais.'],
  ['Premium acessível','premium-acessivel','A planta específica permite examinar a distribuição e o percurso de acesso. A perspectiva é compartilhada com a família Premium.'],
  ['Familiar','familiar','Duas suítes ladeiam o espaço interno de convivência, voltado para o terraço com piscina.'],
  ['Padrão','padrao','A planta concentra suíte, closet e banheiro e abre para a varanda. Na implantação, essa família ocupa as cotas mais baixas.'],
  ['Padrão acessível','padrao-acessivel','A planta específica diferencia o percurso e a disposição do banheiro. A perspectiva é compartilhada com a família Padrão.'],
];

export const finishes = [
  {name:'Pedra natural',color:'#ad8b65',pattern:'stone',asset:'pedra-moledo',description:'A Pedra Moledo aparece na especificação das fachadas. A textura mineral ajuda a aproximar a escala do edifício da paisagem.'},
  {name:'Madeira',color:'#92613e',pattern:'wood',asset:'forro-amadeirado',description:'O memorial descreve madeira nas coberturas e especifica forro vinílico amadeirado nos pontos indicados em planta.'},
  {name:'Cerâmica vermelha',color:'#a45337',pattern:'clay',asset:'tijolinho-ceramico',description:'O tijolinho cerâmico aparece nas fachadas e a telha colonial caracteriza as coberturas inclinadas.'},
  {name:'Vidro',color:'#7f9d96',pattern:'glass',description:'Os panos de vidro conectam visualmente interiores e paisagem, em contraste com as superfícies minerais e amadeiradas.'},
  {name:'Cobogó',color:'#ba8963',pattern:'screen',description:'O memorial descreve painéis de cobogó como parte da composição das fachadas, com efeitos de luz e sombra.'},
] as const;
