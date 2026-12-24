import { t, type Lang } from '../i18n/ui';
import { services, CALENDAR_URL } from '../data/services';
import { experiences } from '../data/experience';
import { getPortfolioProjects, getMapMarkers, type ProjectTag } from '../data/work';
import { certifications, education } from '../data/credentials';
import { brands } from '../data/brands';
import { articles } from '../data/writing';
import aws from '../assets/images/credentials/aws-ai.png';
import pmp from '../assets/images/credentials/pmp.png';
import psm from '../assets/images/credentials/psm.png';
import li from '../assets/images/credentials/linkedin-learning.png';
import iup from '../assets/images/credentials/iup.png';

// Badges are bundled, so their addresses always exist on the server.
const badge: Record<string, string> = {
  '/images/credentials/aws-ai.png': aws.src,
  '/images/credentials/pmp.png': pmp.src,
  '/images/credentials/psm.png': psm.src,
  '/images/credentials/linkedin-learning.png': li.src,
  '/images/credentials/iup.png': iup.src,
};
const tagName: Record<ProjectTag, [string, string]> = {
  strategy: ['Strategy', 'استراتيجية'],
  product: ['Product', 'منتجات'],
  architecture: ['Architecture', 'هندسة حلول'],
  cloud: ['Cloud', 'سحابة'],
  ai: ['AI', 'ذكاء اصطناعي'],
  devops: ['DevOps', 'DevOps'],
  startups: ['Startups', 'شركات ناشئة'],
  saas: ['SaaS', 'SaaS'],
  edtech: ['Education', 'تعليم'],
  agritech: ['Agriculture', 'زراعة'],
  ict4d: ['Development', 'تنمية'],
  gov: ['Government', 'حكومي'],
};
const UI = {
  en: {
    sep: ', ',
    book: 'Book a call',
    menu: 'Menu',
    theme: 'Switch between light and dark',
    other: 'عربي',
    otherHref: '/ar/',
    all: 'All',
    prev: 'Previous',
    next: 'Next',
    ventures: 'Kawkaba and Venda',
    present: 'Present',
    skip: 'Skip to content',
    more: 'More about this project',
    services: 'What I can do for you',
    facts: '15+ years, 30+ products launched and 10+ startups advised, in English and Arabic.',
    pick: 'Choose a country to see the work done there.',
    close: 'Bring me the hard part.',
    closeText: 'Tell me what you want AI to change, or where a project is stuck. The first call is 30 minutes.',
  },
  ar: {
    sep: '، ',
    book: 'احجز مكالمة',
    menu: 'القائمة',
    theme: 'التبديل بين الوضع الفاتح والداكن',
    other: 'English',
    otherHref: '/',
    all: 'الكل',
    prev: 'السابق',
    next: 'التالي',
    ventures: 'كوكبة وVenda',
    present: 'الآن',
    skip: 'انتقل إلى المحتوى',
    more: 'المزيد عن المشروع',
    services: 'ما الذي أقدّمه لك',
    facts: 'خبرة تزيد على 15 عامًا، وأكثر من 30 منتجًا أُطلق، واستشارات لأكثر من 10 شركات ناشئة، بالعربية والإنجليزية.',
    pick: 'اختر دولة لترى ما أُنجز فيها.',
    close: 'هات الجزء الصعب.',
    closeText: 'أخبرني بما تريد أن يغيّره الذكاء الاصطناعي في عملك، أو أين تعثّر مشروعك. المكالمة الأولى مدتها 30 دقيقة.',
  },
};
/** Unsplash photo at a given width, in the lightest format the browser takes. */
const photo = (src: string, w: number) =>
  src.replace(/\?w=800&h=450&fit=crop$/, `?w=${w}&h=${Math.round((w * 9) / 16)}&fit=crop&auto=format&q=65`);

/** Everything the home page shows, in one language. */
export function site(lang: Lang) {
  const i = lang === 'ar' ? 1 : 0,
    ui = UI[lang];
  const projects = getPortfolioProjects().map((p) => ({
    id: p.id,
    title: p.title[lang],
    client: p.client[lang],
    role: p.role[lang],
    text: p.description[lang],
    details: p.details?.[lang],
    tags: p.tags,
    year: p.year,
    image: photo(p.image, 800),
    srcset: p.image.includes('unsplash') ? [480, 800, 1120].map((w) => `${photo(p.image, w)} ${w}w`).join(', ') : undefined,
  }));
  const used = (
    ['ai', 'strategy', 'product', 'startups', 'architecture', 'cloud', 'devops', 'ict4d', 'edtech'] as ProjectTag[]
  ).filter((x) => projects.some((p) => p.tags.includes(x)));
  return {
    lang,
    ui,
    t: (k: string) => t(lang, k),
    CALENDAR_URL,
    projects,
    filters: used.map((x) => ({ id: x, name: tagName[x][i] })),
    services: services.map((s) => ({
      id: s.id,
      title: s.title[lang],
      sub: s.subtitle[lang],
      detail: s.detail[lang],
      list: s.subservices[lang],
      how: s.engagement[lang],
      cta: s.ctaLabel[lang],
    })),
    jobs: experiences.map((e) => {
      const [from, to] = e.period.split(' - ');
      return {
        id: e.id,
        title: e.title[lang],
        company: e.company[lang],
        url: e.url?.[lang],
        summary: e.summary?.[lang],
        period: `${from}–${to === 'Present' ? ui.present : to}`,
        founder: e.type === 'founder',
      };
    }),
    places: getMapMarkers().map((m) => ({
      id: m.location.id,
      name: m.location.country[lang],
      x: m.location.coordinates.x / 895.92,
      y: ((m.location.coordinates.y / 471.76) * 67.4 - 1) / 59,
      work: m.projects.map((p) => ({ client: p.client[lang], title: p.title[lang] })),
    })),
    certs: certifications.map((c) => ({
      name: c.name[lang],
      by: c.issuer[lang],
      year: c.year,
      url: c.url,
      img: badge[c.image] ?? c.image,
    })),
    schools: education.map((e) => ({
      name: e.degree[lang],
      by: e.institution[lang],
      field: e.field?.[lang],
      url: e.url,
      img: badge[e.image] ?? e.image,
    })),
    brands,
    articles: articles.map((a) => ({ title: a.title[lang], year: a.date.slice(0, 4), url: a.url })),
    nav: [
      ['services', 'nav.services'],
      ['work', 'nav.portfolio'],
      ['career', 'experience.title'],
      ['credentials', 'nav.credentials'],
      ['contact', 'nav.contact'],
    ].map(([id, k]) => ({ id, name: t(lang, k) })),
    links: [
      ['WhatsApp', 'https://wa.me/13024694950'],
      ['LinkedIn', 'https://linkedin.com/in/thabetamer'],
      ['GitHub', 'https://github.com/thabetamer'],
      ['X', 'https://x.com/thabetamer'],
    ] as const,
  };
}
