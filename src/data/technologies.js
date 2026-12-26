// Only the Java/Spring stack is identified as professional in the supplied profile.
export const technologies = [
  {
    id: 'backend',
    name: { pt: 'Backend', en: 'Backend' },
    groups: [
      { level: 'work', items: ['Java', 'Spring Boot'] },
      {
        level: 'extra',
        items: [
          'Spring Security',
          'Spring Data JPA',
          'Hibernate',
          'Maven',
          'REST',
          'Swagger',
          'OpenAPI',
          'Flyway',
          'JWT',
        ],
      },
    ],
  },
  {
    id: 'frontend',
    name: { pt: 'Frontend', en: 'Frontend' },
    groups: [
      {
        level: 'extra',
        items: ['React', 'JavaScript', 'TypeScript', 'Vite', 'Tailwind CSS', 'HTML', 'CSS'],
      },
    ],
  },
  {
    id: 'data',
    name: { pt: 'Banco de dados', en: 'Databases' },
    groups: [
      {
        level: 'extra',
        items: ['PostgreSQL', 'SQL', { pt: 'Modelagem relacional', en: 'Relational modeling' }],
      },
    ],
  },
  {
    id: 'infra',
    name: { pt: 'Infraestrutura', en: 'Infrastructure' },
    groups: [
      { level: 'extra', items: ['Docker', 'Docker Compose', 'Linux', 'Nginx', 'Git', 'GitHub', 'AWS'] },
    ],
  },
  {
    id: 'computing',
    name: { pt: 'Computação e experimentação', en: 'Computing and experimentation' },
    groups: [
      {
        level: 'study',
        items: [
          'C',
          'C++',
          'Python',
          'Assembly RISC-V',
          { pt: 'Arquitetura de computadores', en: 'Computer architecture' },
          { pt: 'Eletrônica digital', en: 'Digital electronics' },
          'ESP32',
          { pt: 'Processamento de sinais', en: 'Signal processing' },
        ],
      },
    ],
  },
]
