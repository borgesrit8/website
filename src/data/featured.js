// Fotos que aparecem no carousel "Fotos em Destaque" da Home.
// Ordem = ordem de aparição no carousel.

import foto1 from '../assets/hero/foto1.jpg';
import foto2 from '../assets/hero/foto2.jpg';
import legendsPiloto from '../assets/hero/ld2.jpg';
import publicoWrc from '../assets/hero/wrc11.jpg';

export const featuredImages = [
  { id: 1, label: 'WRC', src: foto1, alt: 'Carro de ralis WRC em curva de terra' },
  { id: 2, label: 'Cockpit', src: foto2, alt: 'Preparação para rally' },
  { id: 3, label: 'Rally Legends Luso-Bussaco', src: legendsPiloto, alt: 'Piloto e navegador de capacete dentro do carro de ralis' },
  { id: 4, label: 'Trackside', src: publicoWrc, alt: 'Espectador de boné amarelo a filmar um carro de ralis no pó' },
] 