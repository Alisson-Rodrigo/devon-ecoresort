export const chapters = [
  { id: 'chegada', title: 'A chegada' },
  { id: 'origem', title: 'A origem' },
  { id: 'territorio', title: 'O território' },
  { id: 'transformacao', title: 'A transformação' },
  { id: 'contemplacao', title: 'A contemplação' },
] as const;

export const renders = {
  arrival: { id: 'a01', height: 685, alt: 'Caminho junto ao lago, com vegetação e pórtico de madeira ao fundo.' },
  territory: { id: 'a03', height: 745, alt: 'Vista aérea parcial da praça, das coberturas cerâmicas e de uma cobertura vegetada.' },
  day: { id: 'a06', height: 672, alt: 'Pórtico de madeira visto da área pavimentada durante o dia.' },
  night: { id: 'a07', height: 671, alt: 'Pórtico de madeira e pavimento sob iluminação noturna.' },
  contemplation: { id: 'a05', height: 685, alt: 'Caminho à noite e reflexos da iluminação arquitetônica no lago.' },
} as const;

export type Render = (typeof renders)[keyof typeof renders];

export const mobileRenderQuery = '(max-width: 767px)';
export const renderPath = (id: Render['id'], mobile = false) =>
  `/renders/${id}${mobile ? '-mobile' : ''}.webp`;
