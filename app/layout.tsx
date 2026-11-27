import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/cormorant-garamond';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import '@fontsource-variable/manrope';
import './globals.css';
import './art-direction.css';
import './spatial-design.css';
import './architectural-experience.css';
import './scroll-reveal.css';
import './devon-editorial.css';
import '../components/forme/styles/theme.css';
import '../components/forme/styles/devon.css';

export const viewport: Viewport = { viewportFit: 'cover' };

export const metadata: Metadata = {
  icons: { icon: '/brand/devon-earth.svg' },
  title: 'Devon Ecoresort | Projeto acadêmico de arquitetura',
  description: 'Apresentação do projeto arquitetônico acadêmico Devon Ecoresort, em São José do Piauí, por Jamille Leal Brito Rocha.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>
    <noscript><style>{'.scroll-image:not([src]), .render:has(> .scroll-image:not([src])), section:has(.progressive-slot), footer:has(.progressive-slot){display:none}.day-night-gallery > noscript{display:contents}'}</style></noscript>
    {children}
  </body></html>;
}
