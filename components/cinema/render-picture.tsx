import { mobileRenderQuery, renderPath, type Render } from '../../lib/narrative';
import { ScrollImage } from '../scroll-image';

export function RenderPicture({ render, priority, cue }: { render: Render; priority?: boolean; cue?: 'scene' }) {
  if (!priority) return <ScrollImage src={renderPath(render.id)} alt={render.alt} picture={{
    className: `render render--${render.id}`,
    media: mobileRenderQuery,
    mobileSrc: renderPath(render.id, true),
    width: 1600,
    mobileWidth: 640,
    height: render.height,
    cue,
  }}/>;

  return (
    <picture className={`render render--${render.id}`}>
      <source media={mobileRenderQuery} srcSet={renderPath(render.id, true)} width={640} height={render.height} />
      {/* The project serves precompressed WebP files with a separately framed mobile source. */}
      <img
        src={renderPath(render.id)}
        width={1600}
        height={render.height}
        alt={render.alt}
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />
    </picture>
  );
}
