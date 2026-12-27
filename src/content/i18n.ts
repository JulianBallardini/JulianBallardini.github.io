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
    scrollCue: string;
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
      title: 'Luca Julián Ballardini — Full Stack Developer · AI-Integrated Apps',
      description:
        'Systems Engineering student at UTN Santa Fe building fullstack web applications, AI integrations, and workflow automations with Next.js, React, Angular, Spring Boot, and Node.js.'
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
      rotatingTitles: ['Full Stack Developer', 'AI-Integrated Web Apps', 'Automation & Modern Software'],
      tagline: 'AI-Integrated Web Apps',
      lead: 'Systems Engineering student at UTN Santa Fe, focused on building modern fullstack applications with integrated AI and workflow automation across Next.js, React, Angular, Spring Boot, and Node.js.',
      projectsCta: 'View Projects',
      cvCta: 'Download CV',
      contactCta: 'Contact',
      scrollCue: 'Scroll'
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
        "I'm a Systems Engineering student at UTN Santa Fe in Argentina, passionate about fullstack software engineering and deeply interested in integrating Artificial Intelligence and automation into real-world web products.",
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
        'Integrating LLMs and AI capabilities into web applications',
        'Workflow automation and system integration (n8n, APIs)',
        'Fullstack web applications (Next.js / Angular + Spring Boot / Node.js)',
        'Frontend development with React, Next.js, and Angular',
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
      caseKicker: '03 · FEATURED CASE STUDY',
      caseTitle: 'Candidate Evaluation System (TP-DESO) — Next.js 15, Spring Boot 4 & Gemini AI',
      problemLabel: 'THE PROBLEM',
      tradeoffLabel: 'ARCHITECTURE TRADEOFF',
      outcomeLabel: 'VERIFIED OUTCOME',
      caseCta: 'Explore full case study & screenshots',
      skillsKicker: '04 · SKILLS',
      skillsTitle: 'Skills',
      skillCategories: [
        {
          name: 'AI & Automation',
          skills: ['n8n', 'Claude', 'OpenCode', 'Antigravity', 'Gemini AI', 'Prompt Engineering']
        },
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
          name: 'Languages',
          skills: ['Spanish - Native', 'English - B1']
        }
      ],
      contactTitle: 'Contact',
      contactText: 'Interested in building web products, AI integrations, or process automations together? Reach out to discuss projects or opportunities.',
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
      title: 'Luca Julián Ballardini — Desarrollador Full Stack · Apps con IA',
      description:
        'Estudiante de Ingeniería en Sistemas (UTN Santa Fe) enfocado en aplicaciones web fullstack, integración de IA y automatización de procesos con Next.js, React, Angular, Spring Boot y Node.js.'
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
        'Apps Web con IA Integrada',
        'Automatización y Software Moderno'
      ],
      tagline: 'Apps Web con IA Integrada',
      lead: 'Estudiante de Ingeniería en Sistemas en UTN Santa Fe, enfocado en construir aplicaciones fullstack modernas con integración de IA y automatización de procesos en Next.js, React, Angular, Spring Boot y Node.js.',
      projectsCta: 'Ver proyectos',
      cvCta: 'Descargar CV',
      contactCta: 'Contacto',
      scrollCue: 'Deslizá'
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
        'Soy estudiante de Ingeniería en Sistemas de Información en la UTN Facultad Regional Santa Fe, Argentina. Me apasiona el desarrollo fullstack y hoy enfoco mi crecimiento profesional en integrar Inteligencia Artificial y automatización en aplicaciones web reales.',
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
        'Integración de IA y LLMs en aplicaciones web modernas',
        'Automatización de flujos de trabajo e integración de sistemas (n8n, APIs)',
        'Aplicaciones web fullstack (Next.js / Angular + Spring Boot / Node.js)',
        'Desarrollo frontend con React, Next.js y Angular',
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
      caseKicker: '03 · CASO TÉCNICO DESTACADO',
      caseTitle: 'Sistema de Evaluación de Candidatos (TP-DESO) — Next.js 15, Spring Boot 4 y Gemini AI',
      problemLabel: 'EL PROBLEMA',
      tradeoffLabel: 'DECISIÓN DE ARQUITECTURA',
      outcomeLabel: 'RESULTADO VERIFICADO',
      caseCta: 'Explorar caso técnico y capturas',
      skillsKicker: '04 · CONOCIMIENTOS',
      skillsTitle: 'Conocimientos',
      skillCategories: [
        {
          name: 'IA y Automatización',
          skills: ['n8n', 'Claude', 'OpenCode', 'Antigravity', 'Gemini AI', 'Prompt Engineering']
        },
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
          name: 'Idiomas',
          skills: ['Español - Nativo', 'Inglés - B1']
        }
      ],
      contactTitle: 'Contacto',
      contactText: '¿Te interesa construir aplicaciones web, integraciones con IA o automatizaciones juntos? Escribime para charlar sobre proyectos u oportunidades.',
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
