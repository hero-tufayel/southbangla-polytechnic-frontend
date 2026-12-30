/**
 * Centralized Hero photo collage slots.
 * Replace any `src` path below (for example with files placed in `public/assets/hero/`)
 * to swap the Hero collage images in one place.
 */
export interface HeroImageSlot {
  id: 'main' | 'circle' | 'bottomLeft' | 'hexagon';
  src: string;
  alt: string;
}

export const HERO_MEDIA: Record<HeroImageSlot['id'], HeroImageSlot> = {
  main: {
    id: 'main',
    src: '/src/assets/images/course_web_mern_1798476858141.jpg',
    alt: 'Students learning practical technical skills in the lab',
  },
  circle: {
    id: 'circle',
    src: '/src/assets/images/course_cyber_security_1798476857602.jpg',
    alt: 'Student team collaborating on technical projects',
  },
  bottomLeft: {
    id: 'bottomLeft',
    src: '/src/assets/images/course_graphic_design_1798476859263.jpg',
    alt: 'Design studio and campus seminar session',
  },
  hexagon: {
    id: 'hexagon',
    src: '/src/assets/images/course_networking_ccna_1798476858363.jpg',
    alt: 'Networking hardware lab and student training',
  },
};
