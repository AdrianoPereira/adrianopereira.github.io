/**
 * Ícones dos serviços usados nos links do topo.
 * GitHub, LinkedIn e ORCID: Font Awesome Free (CC BY 4.0). Lattes: Academicons (SIL OFL 1.1).
 * E-mail: desenho próprio.
 */
import { faGithub, faLinkedin, faOrcid } from '@fortawesome/free-brands-svg-icons';
import lattesSvg from 'academicons/svg/lattes.svg?raw';

export interface BrandIcon {
  viewBox: string;
  d: string;
}

const fromFa = (def: { icon: [number, number, unknown, unknown, string | string[]] }): BrandIcon => {
  const [width, height, , , path] = def.icon;
  return { viewBox: `0 0 ${width} ${height}`, d: Array.isArray(path) ? path.join(' ') : path };
};

const fromSvg = (svg: string): BrandIcon => ({
  viewBox: /viewBox="([^"]+)"/.exec(svg)?.[1] ?? '0 0 512 512',
  d: /\sd="([^"]+)"/.exec(svg)?.[1] ?? '',
});

export const brands: Record<string, BrandIcon> = {
  email: {
    viewBox: '0 0 512 512',
    d: 'M48 96h416a32 32 0 0 1 32 32v256a32 32 0 0 1-32 32H48a32 32 0 0 1-32-32V128a32 32 0 0 1 32-32zm20 48 188 142 188-142H68zm396 30L270 322a24 24 0 0 1-28 0L48 174v194h416V174z',
  },
  // Folha com seta para baixo (download do currículo).
  cv: {
    viewBox: '0 0 512 512',
    d: 'M128 32h176l112 112v304a32 32 0 0 1-32 32H128a32 32 0 0 1-32-32V64a32 32 0 0 1 32-32zm8 40v368h240V168h-88V72H136zm100 136h40v92h48l-68 76-68-76h48v-92z',
  },
  lattes: fromSvg(lattesSvg),
  orcid: fromFa(faOrcid),
  github: fromFa(faGithub),
  linkedin: fromFa(faLinkedin),
};
