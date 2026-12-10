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

export const chaletFinalImages = {
  presidencial: [
    { src: '/exhibit/chalets/final/presidencial-01-chale.webp', alt: 'Chalé presidencial entre jardins exuberantes', caption: 'Fachada entre jardins' },
    { src: '/exhibit/chalets/final/presidencial-02-quarto.webp', alt: 'Quarto presidencial com madeira e luz quente', caption: 'Quarto' },
    { src: '/exhibit/chalets/final/presidencial-03-banheiro.webp', alt: 'Banheiro spa com vapor e madeira clara', caption: 'Banheiro spa' },
    { src: '/exhibit/chalets/final/presidencial-04-suite.webp', alt: 'Suíte presidencial com teto abobadado', caption: 'Suíte' },
    { src: '/exhibit/chalets/final/presidencial-05-sala.webp', alt: 'Sala contemporânea com vista para cânions', caption: 'Sala de estar' },
    { src: '/exhibit/chalets/final/presidencial-06-terraco.webp', alt: 'Terraço presidencial com piscina turquesa', caption: 'Terraço e piscina' },
    { src: '/exhibit/chalets/final/presidencial-07-vila.webp', alt: 'Vila tropical com piscina e jardim', caption: 'Piscina e jardim' },
  ],
  premium: [
    { src: '/exhibit/chalets/final/premium-01-casa.webp', alt: 'Casa tropical moderna entre árvores, tipologia Premium', caption: 'Vista externa' },
    { src: '/exhibit/chalets/final/premium-02-suite.webp', alt: 'Suíte rústica com vista para a Capadócia Nordestina', caption: 'Suíte' },
  ],
  familiar: [
    { src: '/exhibit/chalets/final/familiar-01-villa.webp', alt: 'Chalé Familiar com piscina e deck de madeira', caption: 'Piscina e deck' },
  ],
  padrao: [
    { src: '/exhibit/chalets/final/padrao-01-bangalo.webp', alt: 'Bangalô Padrão ao entardecer, cercado por verde', caption: 'Fachada ao entardecer' },
  ],
} as const;

export const chaletFinalTypes = [
  {
    id: 'familiar',
    name: 'Chalé Familiar',
    description: 'Duas suítes ladeiam o espaço de convivência, voltado para um terraço com piscina.',
  },
  {
    id: 'padrao',
    name: 'Chalé Padrão',
    description: 'Suíte, closet e banheiro se abrem para a varanda, na faixa mais baixa da implantação.',
  },
  {
    id: 'premium',
    name: 'Chalé Premium',
    description: 'Suíte, closet, banheiro e varanda se articulam na faixa de cotas abaixo dos chalés presidenciais.',
  },
  {
    id: 'presidencial',
    name: 'Chalé Presidencial',
    description: 'A suíte principal, com closet e área externa com piscina, ocupa a cota mais alta e privilegia as visadas.',
  },
] as const;

export const finishes = [
  {name:'Pedra natural',color:'#ad8b65',pattern:'stone',asset:'pedra-moledo',description:'A Pedra Moledo aparece na especificação das fachadas. A textura mineral ajuda a aproximar a escala do edifício da paisagem.'},
  {name:'Madeira',color:'#92613e',pattern:'wood',asset:'forro-amadeirado',description:'O memorial descreve madeira nas coberturas e especifica forro vinílico amadeirado nos pontos indicados em planta.'},
  {name:'Cerâmica vermelha',color:'#a45337',pattern:'clay',asset:'tijolinho-ceramico',description:'O tijolinho cerâmico aparece nas fachadas e a telha colonial caracteriza as coberturas inclinadas.'},
  {name:'Vidro',color:'#7f9d96',pattern:'glass',description:'Os panos de vidro conectam visualmente interiores e paisagem, em contraste com as superfícies minerais e amadeiradas.'},
  {name:'Cobogó',color:'#ba8963',pattern:'screen',description:'O memorial descreve painéis de cobogó como parte da composição das fachadas, com efeitos de luz e sombra.'},
] as const;
