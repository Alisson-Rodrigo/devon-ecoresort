import { Model } from '../../exhibit/model';

export default function Content() {
  return <>
    <div id="geologia" className="exhibit geology-exhibit" tabIndex={-1} aria-labelledby="film-origin-title">
        <div className="geology-room" data-geology-room>
          <header className="geology-intro">
            <h2 id="film-origin-title">O tempo,<br/> em camadas.</h2>
            <p>Devon remete ao Devoniano. Na Capadócia Nordestina, as formações rochosas dão escala ao tempo que inspira o projeto.</p>
          </header>
          <Model kind="geology"/>
          <div className="geology-text"><p>Sete estratos ilustram a sobreposição de sedimentos.</p></div>
        </div>
      </div>
  </>;
}
