export type Locale = 'en' | 'es';

export function isValidLocale(value: string): value is Locale {
  return value === 'en' || value === 'es';
}

export const SITE_META = {
  name: 'Luca Julián Ballardini',
  monogram: 'LJ.BALLARDINI',
  domain: 'https://julian.ballardini.com.ar',
  email: 'ballardini.lucajulian@gmail.com',
  github: 'https://github.com/JulianBallardini',
  linkedin: 'https://www.linkedin.com/in/luca-juli%C3%A1n-ballardini-175688211/',
  instagram: 'https://www.instagram.com/juli_ballardini/',
  cajaIngenierosUrl: 'https://www.cajaingenieria.org',
  cvUrl: {
    en: '/assets/Luca_Ballardini_Fullstack_Developer_CV(EN).pdf',
    es: '/assets/Luca_Ballardini_Fullstack_Developer_CV(ES).pdf'
  }
} as const;

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
    academic: string;
    projects: string;
    experience: string;
    contact: string;
    resumePdf: string;
    switchLabel: string;
  };
  hero: {
    availability: string;
    greeting: string;
    rotatingTitles: [string, string, string];
    tagline: string;
    lead: string;
    projectsCta: string;
    cvCta: string;
    contactCta: string;
  };
  filmstrip: {
    kicker: string;
    heading: string;
    readCaseStudy: string;
    liveDemo: string;
    repository: string;
    prevLabel: string;
    nextLabel: string;
    prevShot: string;
    nextShot: string;
    closeLightbox: string;
  };
  timeline: {
    aboutKicker: string;
    aboutTitle: string;
    aboutBio: string;
    aboutInternship: {
      kicker: string;
      period: string;
      role: string;
      organization: string;
      department: string;
      summary: string;
      highlights: [string, string, string, string];
    };
    servicesTitle: string;
    services: string[];
    academicKicker: string;
    academicTitle: string;
    academicInstitution: string;
    academicLocation: string;
    academicApproved: string;
    academicInProgress: string;
    academicPending: string;
    academicYearPrefix: string;
    academicAllYears: string;
    academicProgressLabel: string;
    academicGpaLabel: string;
    caseKicker: string;
    caseTitle: string;
    problemLabel: string;
    tradeoffLabel: string;
    outcomeLabel: string;
    caseCta: string;
    skillsKicker: string;
    skillsTitle: string;
    skillCategories: Array<{ name: string; skills: string[] }>;
    contactTitle: string;
    contactText: string;
    emailButton: string;
    cvButton: string;
  };
  casePage: {
    backToPortfolio: string;
    kicker: string;
    problemTitle: string;
    tradeoffTitle: string;
    outcomeTitle: string;
    galleryTitle: string;
    stackTitle: string;
    liveButton: string;
    repoButton: string;
    nextCaseLabel: string;
  };
  footer: {
    copyright: string;
  };
}

export const DICTIONARIES: Record<Locale, Dictionary> = {
  en: {
    meta: {
      title: 'Luca Julián Ballardini — Full Stack Developer (2027)',
      description:
        'Systems Engineering student at UTN Santa Fe building fullstack web applications across React, Next.js, Angular, Spring Boot, and Node.js.'
    },
    nav: {
      about: 'About',
      academic: 'Degree',
      projects: 'Projects',
      experience: 'Skills',
      contact: 'Contact',
      resumePdf: 'Download CV',
      switchLabel: 'ES'
    },
    hero: {
      availability: 'Open to work',
      greeting: "Hi, I'm",
      rotatingTitles: ['Full Stack Developer', 'Modern Web Applications', 'Building elegant solutions'],
      tagline: 'Building elegant solutions',
      lead: 'Systems Engineering student at UTN Santa Fe in Argentina, shipping real fullstack products across React, Next.js, Angular, Spring Boot, and Node.js.',
      projectsCta: 'View Projects',
      cvCta: 'Download CV',
      contactCta: 'Contact'
    },
    filmstrip: {
      kicker: 'PROJECTS · LIVE EVIDENCE',
      heading: 'Projects',
      readCaseStudy: 'Read Case Study',
      liveDemo: 'Demo',
      repository: 'GitHub',
      prevLabel: 'Previous project',
      nextLabel: 'Next project',
      prevShot: 'Previous screenshot',
      nextShot: 'Next screenshot',
      closeLightbox: 'Close preview'
    },
    timeline: {
      aboutKicker: '01 · ABOUT ME',
      aboutTitle: 'About Me',
      aboutBio:
        "I'm a Systems Engineering student at the UTN Santa Fe Regional Faculty in Argentina. As an enthusiast, I create web projects to practice the knowledge I've gained in my degree.",
      aboutInternship: {
        kicker: 'CURRENT EXPERIENCE',
        period: 'Present',
        role: 'IT Intern',
        organization: 'Caja de Ingenieros de Santa Fe',
        department: 'Information Technology Area',
        summary:
          'Part of the Information Technology Area, building solutions and automations to modernize internal workflows and streamline day-to-day operations.',
        highlights: [
          'Building AI-powered applications and technical solutions tailored to real operational needs.',
          'Designing process automations to reduce manual work and accelerate internal workflows.',
          'Integrating systems and structuring institutional data processing.',
          'Analyzing and solving real-world problems with growing autonomy alongside the Technology team.'
        ]
      },
      servicesTitle: 'What I can help with',
      services: [
        'Frontend development with React, Next.js, and Angular',
        'Fullstack web applications (Next.js / Angular + Spring Boot / Node.js)',
        'AI-powered application development',
        'Workflow automation and system integration',
        'REST API design and relational database modeling (PostgreSQL / MySQL)',
        'Authentication systems (JWT, role-based access control)',
        'Real-time applications using WebSockets',
        'Docker containerization and AWS / cloud deployment'
      ],
      academicKicker: '02 · ACADEMIC DEGREE',
      academicTitle: 'Academic Degree',
      academicInstitution: 'Information Systems Engineering — UTN FRSF',
      academicLocation: 'Santa Fe, Argentina (UTC-3)',
      academicApproved: 'approved',
      academicInProgress: 'in progress',
      academicPending: 'pending',
      academicYearPrefix: 'Year',
      academicAllYears: 'All Years',
      academicProgressLabel: 'Degree progress',
      academicGpaLabel: 'GPA',
      caseKicker: '03 · FEATURED CASE STUDY',
      caseTitle: 'Candidate Evaluation System (TP-DESO) — Enterprise Patterns & DDL-First PostgreSQL',
      problemLabel: 'THE PROBLEM',
      tradeoffLabel: 'ARCHITECTURE TRADEOFF',
      outcomeLabel: 'VERIFIED OUTCOME',
      caseCta: 'Explore full case study & screenshots',
      skillsKicker: '04 · SKILLS',
      skillsTitle: 'Skills',
      skillCategories: [
        {
          name: 'Frontend',
          skills: ['React', 'Next.js', 'Angular', 'JavaScript', 'TypeScript', 'HTML/CSS', 'Redux.js']
        },
        {
          name: 'Backend',
          skills: ['Node.js', 'Java', 'Spring Boot', 'REST API', 'JUnit / JaCoCo']
        },
        {
          name: 'Database',
          skills: ['PostgreSQL', 'MySQL']
        },
        {
          name: 'DevOps & Tools',
          skills: ['Docker', 'Git', 'AWS', 'Linux', 'Nginx']
        },
        {
          name: 'AI, Automation & Other',
          skills: ['n8n', 'Claude', 'OpenCode', 'Antigravity', 'Gemini AI', 'Prompt Engineering', 'English - B1']
        }
      ],
      contactTitle: 'Contact',
      contactText: 'Interested in working together? Contact me to discuss projects or opportunities.',
      emailButton: 'Contact',
      cvButton: 'Download CV'
    },
    casePage: {
      backToPortfolio: 'Back to portfolio',
      kicker: 'CASE STUDY',
      problemTitle: 'The Problem',
      tradeoffTitle: 'Architecture Decision & Tradeoff',
      outcomeTitle: 'Verified Outcome',
      galleryTitle: 'Interface Screenshots',
      stackTitle: 'Technologies Used',
      liveButton: 'Open Live Deployment',
      repoButton: 'Inspect GitHub Repository',
      nextCaseLabel: 'More Case Studies'
    },
    footer: {
      copyright: 'All rights reserved.'
    }
  },
  es: {
    meta: {
      title: 'Luca Julián Ballardini — Desarrollador Full Stack (2027)',
      description:
        'Estudiante de Ingeniería en Sistemas (UTN Santa Fe) construyendo aplicaciones web fullstack en React, Next.js, Angular, Spring Boot y Node.js.'
    },
    nav: {
      about: 'Sobre mí',
      academic: 'Carrera',
      projects: 'Proyectos',
      experience: 'Conocimientos',
      contact: 'Contacto',
      resumePdf: 'Descargar CV',
      switchLabel: 'EN'
    },
    hero: {
      availability: 'Disponible para nuevas propuestas',
      greeting: 'Hola, soy',
      rotatingTitles: [
        'Desarrollador Full Stack',
        'Aplicaciones web modernas',
        'Construyendo soluciones óptimas'
      ],
      tagline: 'Construyendo soluciones óptimas',
      lead: 'Estudiante de Ingeniería en Sistemas de Información en UTN Santa Fe, Argentina, desarrollando productos fullstack reales en React, Next.js, Angular, Spring Boot y Node.js.',
      projectsCta: 'Ver proyectos',
      cvCta: 'Descargar CV',
      contactCta: 'Contacto'
    },
    filmstrip: {
      kicker: 'PROYECTOS · EVIDENCIA EN VIVO',
      heading: 'Proyectos',
      readCaseStudy: 'Ver Caso Técnico',
      liveDemo: 'Demo',
      repository: 'GitHub',
      prevLabel: 'Proyecto anterior',
      nextLabel: 'Siguiente proyecto',
      prevShot: 'Captura anterior',
      nextShot: 'Siguiente captura',
      closeLightbox: 'Cerrar vista previa'
    },
    timeline: {
      aboutKicker: '01 · SOBRE MÍ',
      aboutTitle: 'Sobre mí',
      aboutBio:
        'Soy estudiante de Ingeniería en Sistemas de Información en la UTN Facultad Regional Santa Fe, Argentina. Como apasionado de la programación, hago proyectos web para practicar los conocimientos aprendidos en la carrera.',
      aboutInternship: {
        kicker: 'EXPERIENCIA ACTUAL',
        period: 'Actualidad',
        role: 'Pasante en Tecnologías de la Información',
        organization: 'Caja de Ingenieros de Santa Fe',
        department: 'Área de Tecnologías de la Información',
        summary:
          'Integro el Área de Tecnologías de la Información, diseñando soluciones y automatizaciones para modernizar procesos y agilizar la operación diaria de la institución.',
        highlights: [
          'Desarrollo de aplicaciones y soluciones impulsadas por Inteligencia Artificial orientadas a necesidades reales del área.',
          'Automatización de procesos internos para reducir tareas manuales y agilizar flujos de trabajo.',
          'Integración entre sistemas y tratamiento estructurado de información institucional.',
          'Análisis y resolución de problemas reales con autonomía progresiva junto al equipo de Tecnología.'
        ]
      },
      servicesTitle: 'Qué puedo hacer',
      services: [
        'Desarrollo frontend con React, Next.js y Angular',
        'Aplicaciones web fullstack (Next.js / Angular + Spring Boot / Node.js)',
        'Desarrollo de aplicaciones impulsadas por Inteligencia Artificial',
        'Automatización de procesos e integración entre sistemas',
        'Diseño de APIs REST y modelado relacional (PostgreSQL / MySQL)',
        'Sistemas de autenticación y roles (JWT / RBAC)',
        'Funcionalidades en tiempo real con WebSockets',
        'Containerización con Docker y despliegue en AWS / nube'
      ],
      academicKicker: '02 · CARRERA ACADÉMICA',
      academicTitle: 'Carrera Académica',
      academicInstitution: 'Ingeniería en Sistemas de Información — UTN FRSF',
      academicLocation: 'Santa Fe, Argentina (UTC-3)',
      academicApproved: 'aprobadas',
      academicInProgress: 'en curso',
      academicPending: 'pendientes',
      academicYearPrefix: 'Año',
      academicAllYears: 'Todos los años',
      academicProgressLabel: 'Avance de carrera',
      academicGpaLabel: 'Promedio',
      caseKicker: '03 · CASO TÉCNICO DESTACADO',
      caseTitle: 'Sistema de Evaluación de Candidatos (TP-DESO) — Patrones Enterprise y PostgreSQL DDL-First',
      problemLabel: 'EL PROBLEMA',
      tradeoffLabel: 'DECISIÓN DE ARQUITECTURA',
      outcomeLabel: 'RESULTADO VERIFICADO',
      caseCta: 'Explorar caso técnico y capturas',
      skillsKicker: '04 · CONOCIMIENTOS',
      skillsTitle: 'Conocimientos',
      skillCategories: [
        {
          name: 'Frontend',
          skills: ['React', 'Next.js', 'Angular', 'JavaScript', 'TypeScript', 'HTML/CSS', 'Redux.js']
        },
        {
          name: 'Backend',
          skills: ['Node.js', 'Java', 'Spring Boot', 'REST API', 'JUnit / JaCoCo']
        },
        {
          name: 'Database',
          skills: ['PostgreSQL', 'MySQL']
        },
        {
          name: 'DevOps & Tools',
          skills: ['Docker', 'Git', 'AWS', 'Linux', 'Nginx']
        },
        {
          name: 'IA, Automatización y Otros',
          skills: ['n8n', 'Claude', 'OpenCode', 'Antigravity', 'Gemini AI', 'Prompt Engineering', 'Inglés - B1']
        }
      ],
      contactTitle: 'Contacto',
      contactText: '¿Interesado en trabajar juntos? Contáctame para discutir proyectos o oportunidades.',
      emailButton: 'Contactar',
      cvButton: 'Descargar CV'
    },
    casePage: {
      backToPortfolio: 'Volver al portfolio',
      kicker: 'CASO TÉCNICO',
      problemTitle: 'El Problema',
      tradeoffTitle: 'Decisión de Arquitectura y Tradeoff',
      outcomeTitle: 'Resultado Verificado',
      galleryTitle: 'Capturas de Interfaz',
      stackTitle: 'Tecnologías Utilizadas',
      liveButton: 'Abrir Demo en Vivo',
      repoButton: 'Ver Repositorio en GitHub',
      nextCaseLabel: 'Más Casos Técnicos'
    },
    footer: {
      copyright: 'Todos los derechos reservados.'
    }
  }
};
