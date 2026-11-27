/* Adapted from FORME by Somnath Khadanga (MIT). See licenses/FORME-MIT.txt. */
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Plus } from 'lucide-react';
import { ArchitectureExperience } from './components/architecture-experience';
import { Reveal } from './components/reveal';
import { ProjectDetails } from './components/project-details';
import { FormePhoto } from './components/photo';
import { FormeNavigation } from './components/navigation';
import { FormeGallery } from './components/gallery';

export function FormeHome({reading=false}:{reading?:boolean}) {
  const project=reading?'/leitura/projeto':'/projeto';
  return <div className="theme-forme" data-reading={reading||undefined}>
    <link rel="preload" as="image" type="image/avif" href="/renders/optimized/a01-mobile.avif" media="(max-width: 700px)" fetchPriority="high"/>
    <link rel="preload" as="image" type="image/avif" href="/renders/optimized/a01.avif" media="(min-width: 701px)" fetchPriority="high"/>
    <noscript><style>{'.theme-forme [data-forme-reveal]{opacity:1!important;transform:none!important}.theme-forme .forme-experience{height:auto}.theme-forme .forme-experience-sticky{position:relative;height:auto;min-height:0}.theme-forme .forme-experience-heading,.theme-forme .forme-scene,.theme-forme .forme-scene-caption{position:relative;inset:auto}.theme-forme .forme-spatial-photo{position:relative;opacity:1;visibility:visible;aspect-ratio:1.5}.theme-forme .forme-view-picker,.theme-forme .forme-menu-trigger,.theme-forme .forme-gallery-controls,.theme-forme .forme-project-button{display:none}.theme-forme .forme-experience-heading{padding:3rem 7%}.theme-forme .forme-scene-caption{padding:1rem 7%}'}</style></noscript>
    <a className="forme-skip" href="#forme-main">Ir para o conteúdo</a>
    <FormeNavigation project={project}/>
    <main id="forme-main">
      <section className="forme-hero" id="chegada" aria-labelledby="forme-title">
        <FormePhoto src="/renders/a01.webp" mobile="/renders/a01-mobile.webp" alt="Caminho junto ao lago, vegetação e pórtico de madeira do Devon Ecoresort" className="forme-hero-image" priority/>
        <div className="forme-hero-shade"/>
        <div className="forme-hero-top"><span>Projeto acadêmico de arquitetura</span><span>São José do Piauí, Brasil</span></div>
        <div className="forme-hero-copy">
          <Reveal staticContent={reading}><h1 id="forme-title">Um lugar <br/>para <em>sentir.</em></h1></Reveal>
          <p>380 milhões de anos em paisagem.</p>
        </div>
        <a className="forme-explore-link" href="#origem"><span>Explorar</span><ArrowDown size={19}/></a>
        <div className="forme-hero-bottom"><a href="#territorio"><span>Arquitetura, matéria e paisagem</span><strong>Devon Ecoresort <ArrowUpRight size={19}/></strong></a><span>Preservar. Hospedar. Valorizar.</span></div>
      </section>
      <section className="forme-intro" id="origem" aria-labelledby="forme-origin-title" tabIndex={-1}>
        <div className="forme-section-label"><span className="forme-eyebrow">01 / A essência</span><Plus size={18}/></div>
        <Reveal staticContent={reading}><h2 id="forme-origin-title">Antes da arquitetura,<br/><em>a paisagem.</em></h2></Reveal>
        <div className="forme-intro-bottom"><span className="forme-coordinate">Capadócia Nordestina<br/>São José do Piauí, Brasil</span><p>Devon remete ao Devoniano. As formações rochosas dão escala ao tempo que inspira o projeto: uma proposta para preservar, hospedar e valorizar o território.</p></div>
      </section>
      <ArchitectureExperience staticContent={reading}/>
      <section className="forme-project" id="hospedagem" aria-labelledby="forme-project-title" tabIndex={-1}>
        <div className="forme-section-label"><span className="forme-eyebrow">03 / Habitar</span><span className="forme-eyebrow">Arquitetura em paisagem</span></div>
        <Reveal staticContent={reading} className="forme-project-title"><h2 id="forme-project-title">Entre natureza<br/>e <em>silêncio.</em></h2><p>Uma implantação que acompanha<br/>as cotas do terreno.</p></Reveal>
        <div className="forme-project-photo"><FormePhoto src="/exhibit/a15.webp" alt="Fachada envidraçada com pedra, escada curva e mobiliário externo"/><span>Pedra, vidro e paisagem · A15</span></div>
        <div className="forme-project-info">
          <div><h3>Uma relação com o lugar.</h3><p>Os chalés acompanham o relevo. Caminhos, coberturas e espaços de encontro aproximam a arquitetura da paisagem. A consulta completa reúne as perspectivas oficiais e as plantas de cada tipologia.</p></div>
          <dl><div><dt>Hospedagem</dt><dd>25 chalés, quatro tipologias</dd></div><div><dt>Acessibilidade</dt><dd>Três unidades acessíveis</dd></div><div><dt>Natureza</dt><dd>Projeto acadêmico</dd></div></dl>
          <ProjectDetails project={project}/><Link prefetch={false} className="forme-project-button" href={`${project}#hospedagem`}>Chalés e plantas <ArrowUpRight size={18}/></Link>
        </div>
      </section>
      <section className="forme-material-story" id="sentir" aria-labelledby="forme-senses-title" tabIndex={-1}>
        <div className="forme-material-photo"><FormePhoto src="/exhibit/a13.webp" alt="Entrada do spa com sinalização, pedra e madeira"/></div>
        <div className="forme-material-story-copy"><span className="forme-eyebrow">04 / Lazer e bem-estar</span>
          <Reveal staticContent={reading}><h2 id="forme-senses-title">O tempo<br/><em>desacelera.</em></h2><p>Piscinas, terraços, restaurante e espaços de bem-estar compõem a proposta. Da amplitude da paisagem ao recolhimento do spa, a arquitetura muda de escala.</p></Reveal>
          <Link prefetch={false} href={`${project}#lazer`}>Conhecer os espaços <ArrowUpRight size={17}/></Link>
        </div>
      </section>
      <section className="forme-gallery-section" id="galeria-renders" aria-labelledby="forme-gallery-title" tabIndex={-1}>
        <div className="forme-section-label"><span className="forme-eyebrow">05 / Um percurso pelo projeto</span><Plus size={18}/></div>
        <Reveal staticContent={reading} className="forme-project-title"><h2 id="forme-gallery-title">Luz, matéria<br/>e <em>permanência.</em></h2><p>Renderizações oficiais.<br/>Diferentes formas de estar.</p></Reveal>
        <FormeGallery/>
      </section>
      <section className="forme-contact" id="contemplacao" aria-labelledby="forme-close-title" tabIndex={-1}>
        <FormePhoto src="/renders/a05.webp" mobile="/renders/a05-mobile.webp" alt="Lago e arquitetura iluminada à noite"/>
        <div className="forme-contact-shade"/>
        <div className="forme-contact-copy"><span className="forme-eyebrow">O lugar permanece</span><Reveal staticContent={reading}><h2 id="forme-close-title">Uma arquitetura.<br/><em>Uma paisagem.</em></h2></Reveal><Link prefetch={false} href={`${project}#consulta-arquitetonica`}>Conheça o projeto completo <ArrowUpRight size={24}/></Link><p>Proposta acadêmica. Empreendimento não construído.</p></div>
      </section>
    </main>
    <footer className="forme-footer" id="creditos" tabIndex={-1} aria-label="Autoria e créditos">
      <div><a href={project}>O projeto completo</a><span>São José do Piauí, Brasil</span><a href="#chegada">Voltar ao início ↑</a></div>
      <Image className="forme-footer-wordmark" src="/brand/devon-ivory.svg" alt="Devon Ecoresort" width={618} height={190} unoptimized/>
      <dl className="forme-credits"><div><dt>Autoria</dt><dd>Jamille Leal Brito Rocha</dd></div><div><dt>Orientação</dt><dd>Verika Michelle de Pádua Rios Magalhães</dd></div><div><dt>Arquitetura e Urbanismo · 2026.2</dt><dd>Centro Universitário Santo Agostinho — UNIFSA</dd></div></dl>
      <div className="forme-license-line"><span>Projeto acadêmico de arquitetura</span><a href="/licenses/FORME-MIT.txt">Base FORME · Somnath Khadanga · MIT</a></div>
    </footer>
  </div>;
}
