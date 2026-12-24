export type CourseStatus = 'approved' | 'in-progress' | 'pending';

export interface Course {
  name: string;
  status: CourseStatus;
}

export interface AcademicYear {
  year: number;
  courses: Course[];
}

export const ACADEMIC_YEARS: AcademicYear[] = [
  {
    year: 1,
    courses: [
      { name: 'Matemática Discreta', status: 'approved' },
      { name: 'Sistemas y Organizaciones', status: 'approved' },
      { name: 'Algoritmos y Estructuras de Datos', status: 'approved' },
      { name: 'Análisis Matemático 1', status: 'approved' },
      { name: 'Arquitectura de las Computadoras', status: 'approved' },
      { name: 'Física 1', status: 'approved' },
      { name: 'Álgebra y Geometría Analítica', status: 'approved' }
    ]
  },
  {
    year: 2,
    courses: [
      { name: 'Inglés 1', status: 'approved' },
      { name: 'Física II', status: 'approved' },
      { name: 'Ingeniería y Sociedad', status: 'approved' },
      { name: 'Sintaxis y Semántica de los Lenguajes', status: 'approved' },
      { name: 'Paradigmas de Programación', status: 'approved' },
      { name: 'Sistemas Operativos', status: 'approved' },
      { name: 'Análisis de Sistemas de Información', status: 'approved' },
      { name: 'Análisis Matemático II', status: 'approved' }
    ]
  },
  {
    year: 3,
    courses: [
      { name: 'Inglés 2', status: 'in-progress' },
      { name: 'Probabilidad y Estadística', status: 'in-progress' },
      { name: 'Bases de Datos', status: 'approved' },
      { name: 'Desarrollo de Software', status: 'approved' },
      { name: 'Comunicación de Datos', status: 'pending' },
      { name: 'Economía', status: 'approved' },
      { name: 'Análisis Numérico', status: 'pending' },
      { name: 'Diseño de Sistemas de Información', status: 'approved' }
    ]
  },
  {
    year: 4,
    courses: [
      { name: 'Legislación', status: 'pending' },
      { name: 'Ingeniería y Calidad de Software', status: 'pending' },
      { name: 'Redes de Datos', status: 'pending' },
      { name: 'Investigación Operativa', status: 'pending' },
      { name: 'Simulación', status: 'pending' },
      { name: 'Tecnologías para la Automatización', status: 'pending' },
      { name: 'Administración de Sistemas de Información', status: 'pending' }
    ]
  },
  {
    year: 5,
    courses: [
      { name: 'Inteligencia Artificial', status: 'pending' },
      { name: 'Ciencia de Datos', status: 'pending' },
      { name: 'Sistemas de Gestión', status: 'pending' },
      { name: 'Gestión Gerencial', status: 'pending' },
      { name: 'Seguridad en los Sistemas de Información', status: 'pending' },
      { name: 'Proyecto Final', status: 'pending' }
    ]
  }
];

export const TOTAL_COURSES = ACADEMIC_YEARS.reduce((sum, y) => sum + y.courses.length, 0);

export const APPROVED_COURSES = ACADEMIC_YEARS.reduce(
  (sum, y) => sum + y.courses.filter((c) => c.status === 'approved').length,
  0
);

export const IN_PROGRESS_COURSES = ACADEMIC_YEARS.reduce(
  (sum, y) => sum + y.courses.filter((c) => c.status === 'in-progress').length,
  0
);

export const PROGRESS_PERCENTAGE = Math.round(
  ((APPROVED_COURSES + IN_PROGRESS_COURSES) / TOTAL_COURSES) * 100
);

export const APPROVED_PERCENTAGE = Math.round((APPROVED_COURSES / TOTAL_COURSES) * 100);

export const IN_PROGRESS_PERCENTAGE = Math.round((IN_PROGRESS_COURSES / TOTAL_COURSES) * 100);

export const ACADEMIC_GPA = {
  withoutFails: 7.26,
  withFails: 6.32,
  scale: 10
} as const;
