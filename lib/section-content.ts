import type { ComponentType } from 'react';
import type { ArchitecturalModel } from './architectural-model';

export type SectionProps = { architecturalModel?: ArchitecturalModel | null; staticContent?: boolean };
type SectionEntry = {
  load: () => Promise<{ default: ComponentType<SectionProps> }>;
  reserve: readonly [desktop: number, mobile: number];
  aliases?: readonly string[];
};

// Alturas em svh medidas antes da divisão dos capítulos, para reservar o percurso.
export const sections = {
  'film-origem': { load: () => import('../components/cinema/acts/origem'), reserve: [185, 177], aliases: ['geologia'] },
  'film-territorio': { load: () => import('../components/cinema/acts/territorio'), reserve: [205, 192] },
  'film-hospedagem': { load: () => import('../components/cinema/acts/hospedagem'), reserve: [233, 206] },
  'film-sentir': { load: () => import('../components/cinema/acts/sentir'), reserve: [235, 215] },
  'film-materiais': { load: () => import('../components/cinema/acts/materiais'), reserve: [302, 321] },
  'film-contemplacao': { load: () => import('../components/cinema/acts/contemplacao'), reserve: [205, 192] },
  'film-creditos': { load: () => import('../components/cinema/acts/creditos'), reserve: [28, 54] },
  origem: { load: () => import('../components/exhibit/sections/origem'), reserve: [69, 69] },
  geologia: { load: () => import('../components/exhibit/sections/geologia'), reserve: [250, 250] },
  capadocia: { load: () => import('../components/exhibit/sections/capadocia'), reserve: [132, 159] },
  localizacao: { load: () => import('../components/exhibit/sections/localizacao'), reserve: [144, 131] },
  territorio: { load: () => import('../components/exhibit/sections/territorio'), reserve: [125, 111] },
  conceito: { load: () => import('../components/exhibit/sections/conceito'), reserve: [123, 149] },
  implantacao: { load: () => import('../components/exhibit/sections/implantacao'), reserve: [470, 487], aliases: ['consulta-arquitetonica', 'atlas-implantacao', 'maquete'] },
  indicadores: { load: () => import('../components/exhibit/sections/indicadores'), reserve: [105, 123] },
  hospedagem: { load: () => import('../components/exhibit/sections/hospedagem'), reserve: [293, 134] },
  gastronomia: { load: () => import('../components/exhibit/sections/gastronomia'), reserve: [156, 154], aliases: ['estudo-recepcao'] },
  lazer: { load: () => import('../components/exhibit/sections/lazer'), reserve: [213, 174] },
  materiais: { load: () => import('../components/exhibit/sections/materiais'), reserve: [138, 175] },
  sustentabilidade: { load: () => import('../components/exhibit/sections/sustentabilidade'), reserve: [157, 164] },
  galeria: { load: () => import('../components/exhibit/sections/galeria'), reserve: [287, 261] },
  jornada: { load: () => import('../components/exhibit/sections/jornada'), reserve: [630, 563] },
  transformacao: { load: () => import('../components/exhibit/sections/transformacao'), reserve: [195, 165] },
  contemplacao: { load: () => import('../components/exhibit/sections/contemplacao'), reserve: [125, 111] },
  creditos: { load: () => import('../components/exhibit/sections/creditos'), reserve: [91, 110] },
} satisfies Record<string, SectionEntry>;

export type SectionName = keyof typeof sections;

export function getSection(name: SectionName): SectionEntry {
  return sections[name];
}
