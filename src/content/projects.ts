import type { Locale } from './i18n';

export interface ProjectCaseStudy {
  slug: string;
  category: Record<Locale, string>;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  problem: Record<Locale, string>;
  tradeoff: Record<Locale, string>;
  outcome: Record<Locale, string>;
  stack: string[];
  liveUrl?: string;
  repoUrl: string;
  coverImage: string;
  gallery: string[];
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'tp-deso',
    category: {
      en: 'ENTERPRISE HR & EVALUATION',
      es: 'EVALUACIÓN DE CANDIDATOS'
    },
    title: {
      en: 'Candidate Evaluation System (TP-DESO)',
      es: 'Sistema de Evaluación de Candidatos (TP-DESO)'
    },
    summary: {
      en: 'Full-stack candidate assessment platform built for UTN Software Development using Next.js 15, React 19, Spring Boot 4 (Java 21), JWT auth, and PostgreSQL 17, featuring timed questionnaires, merit-order reports, Excel export, and optional Gemini AI question generation.',
      es: 'Plataforma full-stack de evaluación de candidatos para Desarrollo de Software (UTN) con Next.js 15, React 19, Spring Boot 4 (Java 21), auth JWT y PostgreSQL 17, con cuestionarios cronometrados, orden de mérito, exportación a Excel y generación opcional de preguntas con Gemini AI.'
    },
    problem: {
      en: 'Recruitment evaluations require coordinating consultants, weighted competency/factor questionnaires, timed candidate access keys, and merit-order reporting without exposing scoring rules or breaking database consistency.',
      es: 'Los procesos de evaluación requieren coordinar consultores, cuestionarios ponderados por competencia y factor, claves temporales para candidatos y reportes de orden de mérito sin exponer reglas de puntaje ni romper la consistencia relacional.'
    },
    tradeoff: {
      en: 'Structured the Java 21 / Spring Boot 4 backend around explicit DAO interfaces, Facade (GestorEvaluaciones), Builder (Cuestionario.Builder), and State (EstadoCuestionarioState) patterns backed by a DDL-first PostgreSQL 17 schema (ddl-auto=validate) and 18 test suites (126 runs, >80% JaCoCo service coverage). Tradeoff: stricter upfront schema/contract discipline in exchange for predictable enterprise maintainability.',
      es: 'Se estructuró el backend en Java 21 / Spring Boot 4 con interfaces DAO explícitas y patrones Facade (GestorEvaluaciones), Builder (Cuestionario.Builder) y State (EstadoCuestionarioState) sobre PostgreSQL 17 con DDL explícito (ddl-auto=validate) y 18 suites de prueba (126 ejecuciones, >80% de cobertura JaCoCo). Tradeoff: mayor disciplina inicial de esquema y contratos a cambio de mantenibilidad predecible.'
    },
    outcome: {
      en: 'Complete end-to-end flows implemented across Next.js 15 and Spring Boot 4 for consultant auth, question/competency management, candidate evaluations, timed questionnaires, Excel exports (Apache POI), and merit-order rankings, documented with DER/UML diagrams in JulianBallardini/TP-DESO.',
      es: 'Flujos completos entre Next.js 15 y Spring Boot 4 para autenticación, gestión de competencias/preguntas, evaluaciones, cuestionarios cronometrados, exportación Excel (Apache POI) y orden de mérito, documentados con diagramas DER/UML en JulianBallardini/TP-DESO.'
    },
    stack: [
      'Next.js 15',
      'React 19',
      'Spring Boot 4',
      'Java 21',
      'PostgreSQL 17',
      'JWT',
      'Docker',
      'Gemini AI'
    ],
    repoUrl: 'https://github.com/JulianBallardini/TP-DESO',
    coverImage: '/assets/tp-deso-1.png',
    gallery: [
      '/assets/tp-deso-1.png',
      '/assets/tp-deso-2.png',
      '/assets/tp-deso-3.png',
      '/assets/tp-deso-4.png',
      '/assets/tp-deso-5.png',
      '/assets/tp-deso-6.png',
      '/assets/tp-deso-7.png',
      '/assets/tp-deso-8.png',
      '/assets/tp-deso-9.png',
      '/assets/tp-deso-10.png',
      '/assets/tp-deso-11.png',
      '/assets/tp-deso-12.png',
      '/assets/tp-deso-13.png',
      '/assets/tp-deso-14.png',
      '/assets/tp-deso-15.png',
      '/assets/tp-deso-16.png'
    ]
  },
  {
    slug: 'users-management',
    category: {
      en: 'FULLSTACK RBAC PLATFORM',
      es: 'PLATAFORMA FULLSTACK RBAC'
    },
    title: {
      en: 'Users Management Platform',
      es: 'Plataforma de Gestión de Usuarios'
    },
    summary: {
      en: 'Multi-service user & role administration system featuring JWT authentication, RBAC permissions, MySQL persistence, and live WebSocket updates on AWS.',
      es: 'Sistema multi-servicio de administración de usuarios y roles con autenticación JWT, permisos RBAC, persistencia MySQL y WebSockets en vivo sobre AWS.'
    },
    problem: {
      en: 'Administrative dashboards frequently entangle relational database writes, JWT validation, and long-lived real-time connections inside a single monolithic runtime. When concurrent role edits happen, either API threads stall or open tabs drift out of sync.',
      es: 'Los paneles administrativos suelen mezclar escrituras relacionales, validación JWT y conexiones de tiempo real en un único monolito. Ante ediciones concurrentes de roles, los hilos del API se bloquean o las pestañas quedan desincronizadas.'
    },
    tradeoff: {
      en: 'Split responsibilities across two focused backend services: Spring Boot + MySQL owns transactional CRUD and JWT issuance, while a lightweight Node.js WebSocket server broadcasts live permission invalidations. Tradeoff: two backend processes to deploy on AWS in exchange for clean transactional boundaries.',
      es: 'Separar responsabilidades en dos servicios dedicados: Spring Boot + MySQL concentra el CRUD transaccional y la emisión JWT, mientras un servidor liviano en Node.js transmite invalidaciones por WebSockets. Tradeoff: dos procesos backend en AWS a cambio de límites transaccionales limpios.'
    },
    outcome: {
      en: 'Role assignments, account state changes, and session revocations propagate immediately across active Angular clients in production on AWS, with complete source code published in JulianBallardini/User-App.',
      es: 'Las asignaciones de roles, cambios de estado y revocaciones de sesión se propagan al instante entre clientes Angular activos en AWS, con código completo publicado en JulianBallardini/User-App.'
    },
    stack: ['Angular', 'Spring Boot', 'Node.js', 'MySQL', 'JWT', 'WebSockets', 'AWS'],
    repoUrl: 'https://github.com/JulianBallardini/User-App',
    coverImage: '/assets/users-app-1.png',
    gallery: [
      '/assets/users-app-1.png',
      '/assets/users-app-2.png',
      '/assets/users-app-3.png',
      '/assets/users-app-4.png',
      '/assets/users-app-5.png',
      '/assets/users-app-6.png'
    ]
  },
  {
    slug: 'rincon-parfums',
    category: {
      en: 'STATIC COMMERCE BUILDER',
      es: 'GENERADOR DE TIENDA ESTÁTICA'
    },
    title: {
      en: 'Rincón Parfums Generator',
      es: 'Generador Rincón Parfums'
    },
    summary: {
      en: 'Static e-commerce storefront generator with an integrated visual editor, automatic local saving, and zero-backend deployment to Cloudflare Pages.',
      es: 'Generador de tienda estática con editor visual integrado, guardado automático local y despliegue sin backend hacia Cloudflare Pages.'
    },
    problem: {
      en: 'Small specialty catalogs often get pushed into heavy CMS or paid SaaS storefronts that require database maintenance and slow down mobile browsing just to update product prices and imagery.',
      es: 'Catálogos pequeños suelen depender de CMS pesados o plataformas SaaS costosas que exigen mantener bases de datos y ralentizan la carga móvil solo para actualizar precios e imágenes.'
    },
    tradeoff: {
      en: 'Built a client-side visual editor with automatic local state saving that compiles storefront data into pure static output published to Cloudflare Pages. Tradeoff: no dynamic multi-user cart backend, offset by zero server runtime cost and instant global edge delivery.',
      es: 'Se construyó un editor visual con autoguardado local que compila el catálogo en salida puramente estática publicada en Cloudflare Pages. Tradeoff: sin backend transaccional multiusuario, compensado por costo cero de servidor y entrega edge instantánea.'
    },
    outcome: {
      en: 'Live production storefront running at rinconparfums.com.ar with streamlined catalog editing and sub-second static asset delivery.',
      es: 'Tienda real en producción funcionando en rinconparfums.com.ar con edición ágil de catálogo y carga estática por debajo del segundo.'
    },
    stack: ['TypeScript', 'Visual Editor', 'Static Site Gen', 'Cloudflare Pages'],
    liveUrl: 'https://rinconparfums.com.ar',
    repoUrl: 'https://github.com/JulianBallardini/Rincon-Parfums',
    coverImage: '/assets/rinconparfums-1.png',
    gallery: [
      '/assets/rinconparfums-1.png',
      '/assets/rinconparfums-2.png',
      '/assets/rinconparfums-3.png',
      '/assets/rinconparfums-4.png',
      '/assets/rinconparfums-5.png',
      '/assets/rinconparfums-6.png'
    ]
  },
  {
    slug: 'invitab',
    category: {
      en: 'OFFLINE WORKFLOW SUITE',
      es: 'SUITE OFFLINE DE EVENTOS'
    },
    title: {
      en: 'InviTab',
      es: 'InviTab'
    },
    summary: {
      en: 'Offline-ready event and guest seating manager engineered with instant localStorage persistence and portable JSON & PDF export workflows.',
      es: 'Organizador de eventos e invitados offline-first con persistencia instantánea en localStorage y exportación portátil en JSON y PDF.'
    },
    problem: {
      en: 'Event organizers frequently manage guest lists and table layouts from venues with unreliable connectivity and do not want to create accounts or depend on remote servers just to print a seating chart.',
      es: 'Quienes organizan eventos suelen gestionar listas y mesas en salones con mala conectividad y no quieren crear cuentas ni depender de servidores remotos para imprimir un plano de mesas.'
    },
    tradeoff: {
      en: 'Chose a zero-backend SPA backed by deterministic localStorage persistence paired with one-click JSON backup/restore and printable PDF export. Tradeoff: single-device local storage by default, giving users instant offline speed and full data portability.',
      es: 'Se eligió una SPA sin backend respaldada por persistencia determinística en localStorage junto con respaldo/restauración JSON en un clic y exportación PDF imprimible. Tradeoff: almacenamiento local por dispositivo a cambio de velocidad offline y portabilidad total.'
    },
    outcome: {
      en: 'Deployed publicly on Netlify at invitab.netlify.app with complete source code in JulianBallardini/InviTab.',
      es: 'Desplegado públicamente en Netlify en invitab.netlify.app con código abierto en JulianBallardini/InviTab.'
    },
    stack: ['SPA', 'TypeScript', 'localStorage', 'JSON / PDF Export', 'Netlify'],
    liveUrl: 'https://invitab.netlify.app/',
    repoUrl: 'https://github.com/JulianBallardini/InviTab',
    coverImage: '/assets/invitab-1.png',
    gallery: [
      '/assets/invitab-1.png',
      '/assets/invitab-2.png',
      '/assets/invitab-3.png',
      '/assets/invitab-4.png',
      '/assets/invitab-5.png'
    ]
  }
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
