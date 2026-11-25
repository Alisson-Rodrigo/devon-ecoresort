import Image from 'next/image';

const journey = [
  ['À sombra do pórtico','/renders/a06.webp','O pórtico marca a chegada junto à via de acesso.','Render A06'],
  ['Entre dois níveis','/exhibit/architecture/volumetria-recepcao-restaurante-02.webp','Recepção e restaurante ocupam níveis sobrepostos. A implantação articula o acolhimento e a paisagem.','Apresentação acadêmica · slide 31'],
  ['Caminhos entre as cotas','/exhibit/architecture/aerea-conjunto.webp','Os caminhos internos distribuem os acessos às unidades independentes.','Apresentação acadêmica · slide 43'],
  ['Recolher-se na paisagem','/exhibit/chalets/presidencial-volume.webp','Na faixa mais alta dos chalés, o presidencial se volta às visadas e possui área externa com piscina.','Apresentação acadêmica · slide 37'],
  ['Um horizonte aberto','/exhibit/a21.webp','O terraço das piscinas ocupa uma cota elevada e amplia as perspectivas sobre o terreno.','Render A21'],
  ['Pausa e cuidado','/exhibit/a13.webp','O spa integra o conjunto de bem-estar, que inclui salas de massagem e sauna.','Render A13'],
  ['Quando a luz muda','/renders/a05.webp','À noite, a iluminação do conjunto se reflete no lago.','Render A05'],
] as const;

export function DevonJourney() {
  return <section id="jornada" tabIndex={-1} className="devon-journey" aria-labelledby="journey-title">
    <header><h2 id="journey-title">Uma jornada pelo Devon.</h2><p>Sequência editorial de vistas do projeto acadêmico em diferentes escalas.</p></header>
    {journey.map(([title,src,description,source])=><figure className="journey-frame" key={src}>
      <div className="journey-image"><Image src={src} fill unoptimized sizes="100vw" alt={`${title} · ${source}`}/></div>
      <figcaption><span className="micro">{source}</span><h3>{title}</h3><p>{description}</p></figcaption>
    </figure>)}
  </section>;
}

export function ArchitectureConsultation({hasModel}:{hasModel:boolean}) {
  return <details id="consulta-arquitetonica" tabIndex={-1} className="architecture-consultation">
    <summary>Consulta arquitetônica</summary>
    <nav aria-label="Acervo para consulta">
      <a href="#atlas-implantacao">Implantação, setores e fluxos ↗</a>
      <a href="/exhibit/masterplan/setorizacao.svg">Prancha de setorização ↗</a>
      <a href="/exhibit/masterplan/fluxos-acessos.svg">Diagrama de circulações ↗</a>
      <a href="/exhibit/masterplan/topografia-terreno.webp">Prancha topográfica ↗</a>
      <a href="#hospedagem">Seis plantas de chalés ↗</a>
      <a href="#estudo-recepcao">Plantas e volumetria do núcleo de acolhimento ↗</a>
      <a href="#lazer">Lazer e bem-estar ↗</a>
      <a href="#galeria">Galeria de perspectivas ↗</a>
      {hasModel && <a href="#maquete">Visualizador arquitetônico ↗</a>}
    </nav>
  </details>;
}
