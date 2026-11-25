import { AcademicCredits } from '../components/academic-credits';
import { DevonFilm } from '../components/cinema/devon-film';
import { FilmNavigation } from '../components/cinema/film-navigation';
import { mobileRenderQuery, renderPath, renders } from '../lib/narrative';

export default function Home() {
  return <>
    <link rel="preload" as="image" media={mobileRenderQuery} href={renderPath(renders.arrival.id,true)}/>
    <link rel="preload" as="image" media="(min-width: 768px)" href={renderPath(renders.arrival.id)}/>
    <noscript><style>{'.film-header button {display:none}'}</style></noscript>
    <FilmNavigation/>
    <DevonFilm/>
    <AcademicCredits compact/>
  </>;
}
