export interface Experience {
  id: string;
  title: {
    en: string;
    ar: string;
  };
  company: {
    en: string;
    ar: string;
  };
  period: string;
  url?: {
    en: string;
    ar: string;
  };
  summary?: {
    en: string;
    ar: string;
  };
  type: 'leadership' | 'technical' | 'hybrid' | 'founder';
  highlight?: boolean;
}

export const experiences: Experience[] = [
  {
    id: 'kawkaba',
    title: {
      en: 'Founder',
      ar: 'مؤسس'
    },
    company: {
      en: 'Kawkaba',
      ar: 'كوكبة'
    },
    url: {
      en: 'https://kawkaba.co',
      ar: 'https://kawkaba.co/ar/'
    },
    summary: {
      en: 'Software, AI and venture company in Palestine',
      ar: 'شركة برمجيات وذكاء اصطناعي ومشاريع ريادية في فلسطين'
    },
    period: '2026 - Present',
    type: 'founder',
    highlight: true
  },
  {
    id: 'venda',
    title: {
      en: 'Co-founder & Chief Product & Technology Officer (CPTO)',
      ar: 'شريك مؤسس ورئيس المنتجات والتقنية (CPTO)'
    },
    company: {
      en: 'Venda',
      ar: 'Venda'
    },
    url: {
      en: 'https://venda.dental',
      ar: 'https://venda.dental'
    },
    summary: {
      en: 'A Kawkaba venture: dental marketplace and professional community',
      ar: 'من مشاريع كوكبة: سوق إلكتروني ومجتمع مهني لأطباء الأسنان'
    },
    period: '2025 - Present',
    type: 'founder',
    highlight: true
  },
  {
    id: 'cto',
    title: {
      en: 'CTO, Tech Manager, Tech Lead',
      ar: 'مدير تقني (CTO) وقائد فرق تقنية'
    },
    company: {
      en: 'Startups & innovative Mid-size',
      ar: 'شركات ناشئة ومتوسطة'
    },
    summary: {
      en: 'Technology strategy and advice for 10+ early-stage startups, from pre-seed to Series A',
      ar: 'استراتيجية تقنية واستشارات لأكثر من 10 شركات ناشئة، من مرحلة ما قبل التأسيس إلى الجولة الأولى (Series A)'
    },
    period: '2018 - Present',
    type: 'leadership',
    highlight: true
  },
  {
    id: 'project-manager',
    title: {
      en: 'Project & Product Manager',
      ar: 'مدير المشاريع والمنتجات'
    },
    company: {
      en: 'Innovative Startups',
      ar: 'الشركات الناشئة'
    },
    period: '2020 - Present',
    type: 'leadership'
  },
  {
    id: 'devops-specialist',
    title: {
      en: 'DevOps Specialist',
      ar: 'متخصص عمليات DevOps'
    },
    company: {
      en: 'Startups & Scaleups',
      ar: 'الشركات الناشئة والكبرى'
    },
    period: '2018 - 2025',
    type: 'technical'
  },
  {
    id: 'solutions-architect',
    title: {
      en: 'Solutions Architect',
      ar: 'مهندس الحلول'
    },
    company: {
      en: 'Enterprise & Gov',
      ar: 'المؤسسات والحكومة'
    },
    period: '2012 - 2022',
    type: 'technical'
  },
  {
    id: 'senior-systems-engineer',
    title: {
      en: 'Senior Systems Engineer',
      ar: 'مهندس نظام أول'
    },
    company: {
      en: 'Software Houses',
      ar: 'شركات البرمجيات'
    },
    period: '2009 - 2014',
    type: 'technical'
  }
];
