import Image from 'next/image';
import localFont from 'next/font/local';
import Link from 'next/link';
import { experiencePhotos } from '../../lib/home';
import { HomeNavigation } from './navigation';
import { PhotoGallery } from './photo-gallery';
import { HomeMotion } from './motion';

const displayFont = localFont({ src: '../../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2', variable: '--font-home-display', display: 'swap', weight: '300 700', fallback: ['Georgia'] });
const textFont = localFont({ src: '../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2', variable: '--font-home-sans', display: 'swap', weight: '200 800', fallback: ['Arial'] });

export function HomePhoto({ src, alt, mobile, priority = false, className = '', avif }: { src: string; alt: string; mobile?: string; priority?: boolean; className?: string; avif?: { desktop: string; mobile: string } }) {
  return <picture className={`dh-photo ${className}`}>
    {avif && <source type="image/avif" media="(max-width: 767px)" srcSet={avif.mobile}/>}
    {avif && <source type="image/avif" media="(min-width: 768px)" srcSet={avif.desktop}/>}
    {mobile && <source media="(max-width: 767px)" srcSet={mobile}/>}
    {/* Existing, curated WebP derivatives are served directly, without a second conversion. */}
    <Image src={src} alt={alt} fill unoptimized sizes="100vw" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'low'}/>
  </picture>;
}

export function DevonHome({ reading = false }: { reading?: boolean }) {
  const project = reading ? '/leitura/projeto' : '/projeto';
  return <div className={`devon-home ${displayFont.variable} ${textFont.variable}`} data-reading={reading || undefined}>
    <link rel="preload" as="image" type="image/avif" href="/renders/optimized/a01-mobile.avif" media="(max-width: 767px)" fetchPriority="high"/>
    <link rel="preload" as="image" type="image/avif" href="/renders/optimized/a01.avif" media="(min-width: 768px)" fetchPriority="high"/>
    <noscript><style>{'.devon-home .dh-header button,.devon-home .dh-gallery-controls{display:none}.dh-day-night{aspect-ratio:auto}.dh-day-night>.dh-photo,.dh-night-layer{position:relative;aspect-ratio:1.95}'}</style></noscript>
    <HomeNavigation project={project}/>
    <main id="experiencia" aria-label="Experiência Devon">
      <section id="chegada" className="dh-arrival" aria-labelledby="dh-title" tabIndex={-1}>
        <div className="dh-arrival-frame">
          <HomePhoto src="/renders/a01.webp" mobile="/renders/a01-mobile.webp" alt="Caminho junto ao lago, vegetação e pórtico de madeira do Devon Ecoresort" priority avif={{desktop: '/renders/optimized/a01.avif', mobile: '/renders/optimized/a01-mobile.avif'}}/>
          <div className="dh-arrival-copy">
            <p>São José do Piauí, Brasil</p>
            <h1 id="dh-title">380 milhões de anos <br/>em paisagem.</h1>
          </div>
        </div>
        <div className="dh-arrival-base"><span>Devon Ecoresort · Projeto acadêmico de arquitetura</span><a href="#origem">Explorar a paisagem <span aria-hidden="true">↓</span></a></div>
      </section>

      <section id="origem" className="dh-origin dh-section" aria-labelledby="dh-origin-title" tabIndex={-1}>
        <figure className="dh-origin-photo">
          <HomePhoto src="/exhibit/geology/figura-03-cidade-encantada.webp" alt="Formações rochosas da Cidade Encantada, na Capadócia Nordestina"/>
          <figcaption>Cidade Encantada. Fotografia de Rocha, 2026.</figcaption>
        </figure>
        <div className="dh-origin-copy">
          <p className="dh-label">A essência</p>
          <h2 id="dh-origin-title">Antes da arquitetura,<br/>a paisagem.</h2>
          <p>O nome Devon remete ao Devoniano. Na Capadócia Nordestina, as formações rochosas dão escala ao tempo que inspira o projeto.</p>
          <p>Em São José do Piauí, uma proposta de arquitetura para preservar, hospedar e valorizar o território.</p>
          <Link prefetch={false} className="dh-link" href={`${project}#capadocia`}>Conhecer o território</Link>
        </div>
      </section>

      <section id="territorio" className="dh-architecture dh-section" aria-labelledby="dh-architecture-title" tabIndex={-1}>
        <header className="dh-heading">
          <div><p className="dh-label">A arquitetura</p><h2 id="dh-architecture-title">Pertencer ao lugar.</h2></div>
          <p>A implantação acompanha as cotas do terreno. Coberturas, caminhos e espaços de encontro constroem uma relação com a paisagem.</p>
        </header>
        <figure className="dh-expand" data-transition="expansion">
          <HomePhoto src="/renders/a03.webp" mobile="/renders/a03-mobile.webp" alt="Vista aérea da praça, coberturas cerâmicas e cobertura vegetada do projeto"/>
          <figcaption>O conjunto visto de cima. Renderização A03.</figcaption>
        </figure>
        <div id="hospedagem" className="dh-architecture-note">
          <p>Habitar entre natureza e silêncio.</p>
          <span>25 chalés. Quatro tipologias.<br/>Uma implantação que acompanha o relevo.</span>
          <Link prefetch={false} className="dh-link" href={`${project}#hospedagem`}>Explorar os chalés e as plantas</Link>
        </div>
      </section>

      <section id="sentir" className="dh-experience dh-section" aria-labelledby="dh-experience-title" tabIndex={-1}>
        <header className="dh-heading">
          <div><p className="dh-label">A experiência</p><h2 id="dh-experience-title">O tempo desacelera.</h2></div>
          <p>Da amplitude do terraço ao recolhimento do spa. Diferentes escalas de encontro, descanso e contemplação na proposta arquitetônica.</p>
        </header>
        <PhotoGallery photos={experiencePhotos}/>
      </section>

      <section id="materiais" className="dh-material dh-section" aria-labelledby="dh-material-title" tabIndex={-1}>
        <div className="dh-material-copy">
          <p className="dh-label">Matéria e natureza</p><h2 id="dh-material-title">A paisagem<br/>também é matéria.</h2>
          <p>Pedra, madeira e cerâmica aproximam a arquitetura dos tons do lugar. Ventilação cruzada, cobertura vegetada e implantação escalonada integram as estratégias do projeto.</p>
          <Link prefetch={false} className="dh-link" href={`${project}#sustentabilidade`}>Ler as estratégias ambientais</Link>
        </div>
        <figure className="dh-material-main" data-transition="material"><HomePhoto src="/exhibit/a02.webp" alt="Pilares inclinados e cobertura de madeira do pórtico"/><figcaption>Madeira, estrutura e sombra. Renderização A02.</figcaption></figure>
        <figure className="dh-material-detail"><HomePhoto src="/exhibit/a15.webp" alt="Fachada de pedra e vidro com escada curva"/><figcaption>Pedra e transparência. Renderização A15.</figcaption></figure>
      </section>

      <section id="contemplacao" className="dh-contemplation dh-section" aria-labelledby="dh-contemplation-title" tabIndex={-1}>
        <header className="dh-heading"><div><p className="dh-label">Contemplação</p><h2 id="dh-contemplation-title">A luz muda.<br/>O lugar permanece.</h2></div><p>Do pórtico ao reflexo no lago, uma última passagem pela arquitetura.</p></header>
        <figure className="dh-day-night" data-transition="night">
          <HomePhoto src="/renders/a06.webp" mobile="/renders/a06-mobile.webp" alt="Pórtico de madeira durante o dia"/>
          <div className="dh-night-layer"><HomePhoto src="/renders/a07.webp" mobile="/renders/a07-mobile.webp" alt="Mesmo pórtico sob iluminação noturna"/></div>
          <figcaption>Pórtico, dia e noite. Renderizações A06 e A07.</figcaption>
        </figure>
        <figure className="dh-lake"><HomePhoto src="/renders/a05.webp" mobile="/renders/a05-mobile.webp" alt="Lago e arquitetura iluminada à noite"/><figcaption>Devon Ecoresort. Uma arquitetura em paisagem.</figcaption></figure>
      </section>
    </main>
    {!reading && <HomeMotion/>}
    <footer id="creditos" className="dh-credits" tabIndex={-1} aria-labelledby="dh-credits-title">
      <div className="dh-credits-intro"><p className="dh-label">Autoria</p><h2 id="dh-credits-title">Uma proposta<br/>para este lugar.</h2><p>Projeto acadêmico de Arquitetura e Urbanismo.<br/>São José do Piauí, Brasil. 2026.2.</p><Link prefetch={false} className="dh-project-cta" href={`${project}#consulta-arquitetonica`}>Conheça o projeto completo</Link></div>
      <dl><div><dt>Autoria</dt><dd>Jamille Leal Brito Rocha</dd></div><div><dt>Orientação</dt><dd>Verika Michelle de Pádua Rios Magalhães</dd></div><div><dt>Instituição</dt><dd>Centro Universitário Santo Agostinho — UNIFSA</dd></div></dl>
      <div className="dh-colophon"><Image src="/brand/devon-ivory.svg" alt="Devon Ecoresort" width={618} height={190} unoptimized/><span>Proposta acadêmica. Empreendimento não construído.</span><a className="dh-link" href="#chegada">Voltar ao início</a></div>
    </footer>
  </div>;
}
