// Set status to 'development', 'prototype' or 'planned' after confirmation.
export const projects = [
  {
    id: 'cardappio',
    name: { pt: 'Cardappio', en: 'Cardappio' },
    description: {
      pt: 'Um ERP para a gestão de bares e restaurantes.',
      en: 'An ERP system for managing bars and restaurants.',
    },
    objective: {
      pt: 'Conectar o pedido feito na mesa à gestão do estabelecimento, do cardápio digital ao controle de estoque.',
      en: 'Connect orders placed at the table to restaurant operations, from the digital menu to inventory control.',
    },
    features: {
      pt: [
        'Cardápio digital',
        'QR Code por mesa',
        'Gerenciamento de pedidos',
        'Controle de estoque',
        'Gestão de clientes',
        'Gerenciamento de estabelecimentos',
      ],
      en: [
        'Digital menu',
        'Table-specific QR codes',
        'Order management',
        'Inventory control',
        'Customer management',
        'Venue management',
      ],
    },
    technologies: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Tailwind CSS', 'Docker'],
    status: null,
  },
  {
    id: 'mei',
    name: { pt: 'Gestão Simples MEI', en: 'Gestão Simples MEI' },
    description: {
      pt: 'Gestão simplificada para microempreendedores individuais.',
      en: 'Simpler business management for Brazilian sole proprietors.',
    },
    objective: {
      pt: 'Facilitar a rotina administrativa de quem trabalha por conta própria como MEI, reunindo as tarefas de gestão em um só lugar.',
      en: 'Make everyday administration easier for people registered as individual microentrepreneurs in Brazil by keeping business tasks in one place.',
    },
    technologies: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL'],
    status: null,
  },
  {
    id: 'afeto',
    name: { pt: 'Ministério do Afeto', en: 'Ministério do Afeto' },
    description: {
      pt: 'Uma plataforma social independente que mistura humor e estética institucional.',
      en: 'An independent social platform that pairs humor with institutional design.',
    },
    objective: {
      pt: 'Explorar o contraste entre a formalidade visual das instituições governamentais e o jeito espontâneo de demonstrar afeto.',
      en: 'Explore the contrast between the formal visual language of government institutions and spontaneous expressions of affection.',
    },
    technologies: [],
    status: null,
  },
  {
    id: 'bingo',
    name: { pt: 'Sistema de bingo digital', en: 'Digital bingo system' },
    description: {
      pt: 'Partidas de bingo com cartelas digitais acessíveis por QR Code.',
      en: 'Bingo games with digital cards accessible via QR codes.',
    },
    objective: {
      pt: 'Permitir que um grupo jogue bingo na mesma rede local, com cada pessoa acessando sua cartela no próprio dispositivo.',
      en: 'Let groups play bingo on a local network, with each player opening a bingo card on their own device.',
    },
    technologies: ['QR Code', { pt: 'Rede local', en: 'Local network' }],
    status: null,
  },
]
