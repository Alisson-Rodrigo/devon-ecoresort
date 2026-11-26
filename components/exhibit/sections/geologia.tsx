import { Model } from '../model';

export default function Content() {
  return <>
    <div className="geology-room" data-geology-room>
        <header className="geology-intro">
          <p className="micro chapter-tag"><span>03</span>Origem geológica</p>
          <h2 id="geologia-heading">O tempo, <br/>em camadas.</h2>
          <p>O nome Devon remete ao período Devoniano, associado no TCC à deposição dos sedimentos da Formação Cabeças. A assinatura de 380 milhões de anos em paisagem dá escala a essa relação entre tempo e território.</p>
        </header>
        <Model kind="geology"/>
        <div className="geology-text"><span className="micro">Estratos sedimentares</span><p>As sete camadas ilustram a sobreposição de sedimentos. Observe as bordas quando os estratos se separam. A composição e a escala são conceituais.</p></div>
      </div>
  </>;
}
