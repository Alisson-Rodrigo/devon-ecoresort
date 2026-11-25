import { mobileRenderQuery, renderPath, type Render } from '../../lib/narrative';

export function RenderPicture({ render, priority }: { render: Render; priority?: boolean }) {
  return (
    <picture className={`render render--${render.id}`}>
      <source media={mobileRenderQuery} srcSet={renderPath(render.id, true)} width={640} height={render.height} />
      {/* The project serves precompressed WebP files with a separately framed mobile source. */}
      <img
        src={renderPath(render.id)}
        width={1600}
        height={render.height}
        alt={render.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  );
}
