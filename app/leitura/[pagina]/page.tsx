import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HomePage, ProjectPage } from '../../../components/devon-pages';

export async function generateMetadata({ params }: { params: Promise<{ pagina: string }> }): Promise<Metadata> {
  const { pagina } = await params;
  return { title: pagina === 'projeto' ? 'Consulta arquitetônica | Devon Ecoresort' : 'Roteiro da exposição | Devon Ecoresort' };
}

export function generateStaticParams() {
  return [{ pagina: 'filme' }, { pagina: 'projeto' }];
}

export default async function Leitura({ params }: { params: Promise<{ pagina: string }> }) {
  const { pagina } = await params;
  if (pagina === 'filme') return <HomePage staticContent/>;
  if (pagina === 'projeto') return <ProjectPage staticContent/>;
  notFound();
}
