import { ExhibitHeading } from '../exhibit-heading';
const metrics = [
  ['69.697,50','m² de terreno'],['5.267,90','m² de área construída'],['79,88%','área permeável'],['8,31%','taxa de ocupação'],
  ['~30 m','desnível'],['25','chalés independentes'],['4','tipologias'],['3','unidades acessíveis'],
];

export default function Content() {
  return <>
    <ExhibitHeading index={5} heading="Os números do terreno." intro="O memorial descreve cotas aproximadas entre +310 e +340 m, em direção ao Riacho das Tabocas. A distribuição dos blocos acompanha esse desnível. Os índices abaixo são valores da proposta acadêmica."/>
    <div className="metrics-spread">
        <div className="permeability"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="88"/><circle className="measure" cx="100" cy="100" r="88" pathLength="100" strokeDasharray="79.88 100"/></svg><strong>79,88%</strong><span>área permeável</span></div>
        <dl className="metrics">{metrics.filter((_,i)=>i!==2).map(([value,label])=><div key={label}><dd>{value}</dd><dt>{label}</dt></div>)}</dl>
      </div>
      <p className="source-note">Quadro geral de áreas e memorial do TCC · pp. 106, 107, 115 e 129.</p>
  </>;
}
