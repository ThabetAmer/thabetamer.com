export interface Service {
  id: string;
  icon: string; // Lucide icon name in Icon.astro
  title: {
    en: string;
    ar: string;
  };
  subtitle: {
    en: string;
    ar: string;
  };
  detail: {
    en: string;
    ar: string;
  };
  subservices: {
    en: string[];
    ar: string[];
  };
  engagement: {
    en: string;
    ar: string;
  };
  ctaLabel: {
    en: string;
    ar: string;
  };
}

// Calendar booking link. All service CTAs point here.
export const CALENDAR_URL = 'https://calendly.com/thabetamer-pt2t/30min';

export const services: Service[] = [
  {
    id: 'ai-enablement',
    icon: 'brain',
    title: {
      en: 'AI Strategy & Adoption',
      ar: 'استراتيجية الذكاء الاصطناعي وتطبيقه'
    },
    subtitle: {
      en: 'Where AI pays off, and how to get there',
      ar: 'أين يفيدك الذكاء الاصطناعي، وكيف تصل إليه'
    },
    detail: {
      en: 'Choose the use cases worth funding, set the roadmap and the guardrails, then take AI into production with your team. (AWS-certified.)',
      ar: 'اختيار حالات الاستخدام التي تستحق الاستثمار، ووضع خارطة الطريق والضوابط، ثم نقل الذكاء الاصطناعي إلى الإنتاج مع فريقك. (معتمد من AWS.)'
    },
    subservices: {
      en: [
        'Use-case discovery & prioritization',
        'AI roadmap & build-or-buy decisions',
        'AI guardrails & governance',
        'LLM integration & RAG systems',
        'AI agents & agentic workflows',
        'Prompt engineering & evaluation',
        'AI tooling & workflow adoption',
        'Team upskilling & enablement'
      ],
      ar: [
        'اكتشاف حالات الاستخدام وترتيب أولوياتها',
        'خارطة الطريق وقرار البناء أو الشراء',
        'ضوابط وحوكمة الذكاء الاصطناعي',
        'دمج نماذج اللغة وأنظمة RAG',
        'وكلاء الذكاء الاصطناعي وسير العمل الوكيلي',
        'هندسة وتقييم الموجهات',
        'تبنّي أدوات وسير عمل الذكاء الاصطناعي',
        'تأهيل الفريق ورفع المهارات'
      ]
    },
    engagement: {
      en: 'Project · Retainer',
      ar: 'مشروع · احتفاظ'
    },
    ctaLabel: {
      en: 'Book a call',
      ar: 'احجز مكالمة'
    }
  },
  {
    id: 'fractional-leadership',
    icon: 'rocket',
    title: {
      en: 'Technology Strategy & Fractional CTO',
      ar: 'الاستراتيجية التقنية والمدير التقني بدوام جزئي'
    },
    subtitle: {
      en: 'Senior leadership without a full-time hire',
      ar: 'قيادة عليا دون توظيف دائم'
    },
    detail: {
      en: 'Senior technology leadership, part-time: strategy, roadmap and team, as your CTO, Head of Engineering or Technical PM.',
      ar: 'قيادة تقنية عليا بدوام جزئي: الاستراتيجية وخارطة الطريق والفريق، بدور مدير تقني أو رئيس هندسة أو مدير مشاريع تقنية.'
    },
    subservices: {
      en: [
        'Technical strategy & roadmaps',
        'Interim CTO / Head of Engineering',
        'Team scaling & org design',
        'Vendor & contract negotiation',
        'Architecture & stack decisions',
        'Hiring & technical interviewing'
      ],
      ar: [
        'الاستراتيجية التقنية وخرائط الطريق',
        'مدير تقني / رئيس هندسة مؤقت',
        'توسيع الفرق وتصميم الهيكل',
        'التفاوض مع الموردين والعقود',
        'قرارات البنية والحزمة التقنية',
        'التوظيف والمقابلات التقنية'
      ]
    },
    engagement: {
      en: 'Retainer · Fractional',
      ar: 'احتفاظ · جزئي'
    },
    ctaLabel: {
      en: 'Book a call',
      ar: 'احجز مكالمة'
    }
  },
  {
    id: 'advisor-board',
    icon: 'compass',
    title: {
      en: 'Board, Investor & Diligence Advisory',
      ar: 'استشارات مجالس الإدارة والمستثمرين'
    },
    subtitle: {
      en: 'A technical view before you commit',
      ar: 'رأي تقني قبل أن تلتزم'
    },
    detail: {
      en: 'Guidance on technology and AI for investors, accelerators, and boards.',
      ar: 'إرشاد في التقنية والذكاء الاصطناعي للمستثمرين والمسرّعات ومجالس الإدارة.'
    },
    subservices: {
      en: [
        'Technical due diligence',
        'Board & investor advisory',
        'Architecture review & audits',
        'Accelerator mentorship',
        'Technology & AI risk assessment',
        'Scale & security readiness'
      ],
      ar: [
        'العناية التقنية الواجبة',
        'استشارات مجالس الإدارة والمستثمرين',
        'مراجعة وتدقيق البنية',
        'إرشاد المسرّعات',
        'تقييم مخاطر التقنية والذكاء الاصطناعي',
        'جاهزية التوسع والأمان'
      ]
    },
    engagement: {
      en: 'Retainer · Day-rate',
      ar: 'احتفاظ · باليوم'
    },
    ctaLabel: {
      en: 'Book a call',
      ar: 'احجز مكالمة'
    }
  },
  {
    id: 'startup-advisory',
    icon: 'target',
    title: {
      en: 'Startup & Product Strategy',
      ar: 'استراتيجية الشركات الناشئة والمنتجات'
    },
    subtitle: {
      en: 'From idea to fundable product',
      ar: 'من الفكرة إلى منتج قابل للتمويل'
    },
    detail: {
      en: 'Turn an idea into a fundable, launch-ready product.',
      ar: 'تحويل الفكرة إلى منتج قابل للتمويل وجاهز للإطلاق.'
    },
    subservices: {
      en: [
        'MVP scoping & product definition',
        'Business modeling & unit economics',
        'Go-to-market strategy',
        'Fundraising & pitch readiness',
        'Technical due diligence',
        'Roadmap & prioritization'
      ],
      ar: [
        'تحديد المنتج الأولي (MVP)',
        'نمذجة الأعمال واقتصاديات الوحدة',
        'استراتيجية الدخول إلى السوق',
        'الجاهزية لجمع التمويل والعروض',
        'العناية التقنية الواجبة',
        'خرائط المنتج وترتيب الأولويات'
      ]
    },
    engagement: {
      en: 'Retainer · Day-rate',
      ar: 'احتفاظ · باليوم'
    },
    ctaLabel: {
      en: 'Book a call',
      ar: 'احجز مكالمة'
    }
  },
  {
    id: 'training-workshops',
    icon: 'users',
    title: {
      en: 'Training & Workshops',
      ar: 'التدريب وورش العمل'
    },
    subtitle: {
      en: 'Practical AI and leadership, in English or Arabic',
      ar: 'ذكاء اصطناعي تطبيقي وقيادة، بالعربية أو الإنجليزية'
    },
    detail: {
      en: 'Hands-on, practitioner-led workshops for engineers and leaders, delivered in English or Arabic.',
      ar: 'ورش عمل عملية بقيادة ممارس للمهندسين والقادة، بالعربية أو الإنجليزية.'
    },
    subservices: {
      en: [
        'AI-assisted delivery & agentic workflows',
        'Building with LLMs: RAG, evals & guardrails',
        'Cloud architecture and scalability',
        'DevOps in practice',
        'Agile, Scrum & OKRs for scaling teams',
        'Product discovery to MVP-to-market',
        'Engineering leadership & team topologies',
        'System design and structure'
      ],
      ar: [
        'التسليم المعزّز بالذكاء الاصطناعي وسير العمل الوكيلي',
        'البناء بنماذج اللغة: RAG والتقييم والضوابط',
        'هندسة السحابة وقابلية التوسع',
        'DevOps عمليًا',
        'الأجايل وScrum وOKRs لفرق التوسع',
        'من اكتشاف المنتج إلى الإطلاق (MVP)',
        'القيادة الهندسية وطوبولوجيا الفرق',
        'تصميم وبنية الأنظمة'
      ]
    },
    engagement: {
      en: 'Training cohort',
      ar: 'دورة تدريبية'
    },
    ctaLabel: {
      en: 'Request a proposal',
      ar: 'اطلب عرضاً'
    }
  },
  {
    id: 'cloud-devops',
    icon: 'cloud',
    title: {
      en: 'Cloud & DevOps Architecture',
      ar: 'هندسة السحابة و DevOps'
    },
    subtitle: {
      en: 'The foundation your products and AI run on',
      ar: 'الأساس الذي تعمل عليه منتجاتك وأنظمة الذكاء الاصطناعي'
    },
    detail: {
      en: 'Resilient cloud architecture and modern delivery, with measurable results.',
      ar: 'بنية سحابية مرنة وعمليات تسليم حديثة بنتائج قابلة للقياس.'
    },
    subservices: {
      en: [
        'AWS solution architecture',
        'Kubernetes & containers',
        'CI/CD pipeline design',
        'Infrastructure-as-Code (Terraform)',
        'Cloud cost optimization',
        'Observability & monitoring'
      ],
      ar: [
        'هندسة حلول AWS',
        'Kubernetes وتنسيق الحاويات',
        'تصميم خطوط CI/CD',
        'البنية التحتية ككود (Terraform)',
        'تحسين تكاليف السحابة',
        'المراقبة والرصد'
      ]
    },
    engagement: {
      en: 'Project-based',
      ar: 'حسب المشروع'
    },
    ctaLabel: {
      en: 'Request a proposal',
      ar: 'اطلب عرضاً'
    }
  },
  {
    id: 'ict4d',
    icon: 'heartbeat',
    title: {
      en: 'ICT4D / Development-Sector Tech',
      ar: 'تقنية القطاع التنموي'
    },
    subtitle: {
      en: 'Tech for development programs',
      ar: 'تقنية للبرامج التنموية'
    },
    detail: {
      en: 'Digital solutions for development programs, built to donor standards.',
      ar: 'حلول رقمية للبرامج التنموية تلبّي متطلبات المانحين.'
    },
    subservices: {
      en: [
        'Digital platforms for programs',
        'Monitoring & evaluation (M&E) systems',
        'Data collection & dashboards',
        'Capacity building & training',
        'Technical proposal support',
        'Donor-compliant solution design'
      ],
      ar: [
        'منصات رقمية للبرامج',
        'أنظمة الرصد والتقييم (M&E)',
        'جمع البيانات ولوحات المعلومات',
        'بناء القدرات والتدريب',
        'دعم المقترحات التقنية',
        'تصميم حلول متوافقة مع المانحين'
      ]
    },
    engagement: {
      en: 'Project · Advisory',
      ar: 'مشروع · استشارة'
    },
    ctaLabel: {
      en: 'Request a proposal',
      ar: 'اطلب عرضاً'
    }
  }
];
