'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { chaletFinalImages, chaletFinalTypes } from '../../../lib/exhibit';
import { Reveal } from './reveal';

export function FormeChalets({ staticContent = false }: { staticContent?: boolean }) {
  const [selectedImages, setSelectedImages] = useState<Record<string, number>>({});

  function selectImage(typeId: string, index: number) {
    setSelectedImages((current) => ({ ...current, [typeId]: index }));
  }

  function moveImage(typeId: string, currentIndex: number, imageCount: number, direction: number) {
    selectImage(typeId, (currentIndex + direction + imageCount) % imageCount);
  }

  return (
    <div className="forme-chalet-catalog" aria-label="Quatro tipologias de chalés">
      {chaletFinalTypes.map((type, typeIndex) => {
        const images = chaletFinalImages[type.id];
        const activeIndex = selectedImages[type.id] ?? 0;
        const activeImage = images[activeIndex] ?? images[0];

        return (
          <Reveal
            key={type.id}
            staticContent={staticContent}
            className="forme-chalet-panel"
          >
            <article className="forme-chalet-card">
              <figure key={activeImage.src} className="forme-chalet-visual">
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 800px) 90vw, 43vw"
                  loading="lazy"
                />
                <div className="forme-chalet-visual-shade" />
                <figcaption className="forme-chalet-visual-meta">
                  <span>{String(typeIndex + 1).padStart(2, '0')} / 04 · CHALÉS DEVON</span>
                  <span aria-live="polite">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                  </span>
                </figcaption>
                {images.length > 1 && (
                  <div className="forme-chalet-photo-controls">
                    <button
                      type="button"
                      aria-label={`Imagem anterior — ${type.name}`}
                      onClick={() => moveImage(type.id, activeIndex, images.length, -1)}
                    >
                      <ArrowLeft size={18} />
                    </button>
                    <button
                      type="button"
                      aria-label={`Próxima imagem — ${type.name}`}
                      onClick={() => moveImage(type.id, activeIndex, images.length, 1)}
                    >
                      <ArrowRight size={18} />
                    </button>
                  </div>
                )}
              </figure>

              <div className="forme-chalet-description">
                <div>
                  <span className="forme-chalet-kicker">Tipologia {String(typeIndex + 1).padStart(2, '0')}</span>
                  <h3>{type.name}</h3>
                  <p>{type.description}</p>
                </div>
                <span className="forme-chalet-count">
                  {String(images.length).padStart(2, '0')}
                  <small>{images.length === 1 ? 'imagem' : 'imagens'}</small>
                </span>
              </div>

              {images.length > 1 && (
                <div className="forme-chalet-gallery" role="group" aria-label={`Mais imagens: ${type.name}`}>
                  <div className="forme-chalet-gallery-rail">
                    {images.map((photo, photoIndex) => (
                      <button
                        key={photo.src}
                        type="button"
                        aria-label={`Exibir ${photo.caption} — ${type.name}`}
                        aria-pressed={activeIndex === photoIndex}
                        onClick={() => selectImage(type.id, photoIndex)}
                      >
                        <span className="forme-chalet-thumbnail">
                          <Image
                            src={photo.src}
                            alt=""
                            fill
                            unoptimized
                            sizes="(max-width: 600px) 22vw, 10vw"
                            loading="lazy"
                          />
                        </span>
                        <span className="forme-chalet-thumbnail-caption">{photo.caption}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}