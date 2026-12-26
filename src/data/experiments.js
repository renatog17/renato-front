export const experiments = [
  {
    id: 'compiler',
    label: { pt: 'Compiladores', en: 'Compilers' },
    name: { pt: 'Uma linguagem de programação própria', en: 'My own programming language' },
    status: { pt: 'Planejamento', en: 'Planning' },
    description: {
      pt: 'Quero criar uma linguagem experimental com tipagem estática, inspirada em Java. Como o compilador transforma uma expressão em instruções que a máquina consegue executar?',
      en: 'I want to build an experimental statically typed language inspired by Java. How does a compiler turn an expression into instructions a machine can execute?',
    },
    topics: {
      pt: [
        'Gramáticas formais',
        'Sistemas de tipos',
        'Árvores sintáticas abstratas',
        'Construção de compiladores',
      ],
      en: ['Formal grammars', 'Type systems', 'Abstract syntax trees', 'Compiler construction'],
    },
  },
  {
    id: 'processor',
    label: { pt: 'Processador', en: 'Processor' },
    name: { pt: 'Arquitetura de um processador próprio', en: 'Designing my own processor' },
    status: { pt: 'Estudos e experimentação', en: 'Study and experimentation' },
    description: {
      pt: 'Das portas lógicas à execução de uma instrução em Assembly, quero entender o que é preciso para projetar uma arquitetura própria. O ponto de partida é uma unidade lógica e aritmética de 8 bits.',
      en: 'From logic gates to executing an assembly instruction, I want to understand what it takes to design my own architecture. The starting point is an 8-bit arithmetic logic unit.',
    },
    topics: {
      pt: [
        'Circuitos combinacionais e sequenciais',
        'Registradores',
        'Unidade de controle',
        'Conjunto de instruções',
      ],
      en: ['Combinational and sequential circuits', 'Registers', 'Control unit', 'Instruction set'],
    },
  },
  {
    id: 'waves',
    label: { pt: 'Sinais e fala', en: 'Signals and speech' },
    name: {
      pt: 'Normalização de sotaques no reconhecimento de emoções',
      en: 'Accent normalization in emotion recognition',
    },
    status: { pt: 'Proposta de pesquisa', en: 'Research proposal' },
    description: {
      pt: 'Seria possível reduzir a influência do sotaque no reconhecimento de emoções pela fala, sem precisar identificá-lo antes? Quero investigar transformações matemáticas do sinal de voz. A demonstração ilustra apenas a soma de ondas.',
      en: 'Could we reduce the influence of accents on speech emotion recognition without first identifying the accent? I want to explore mathematical transformations of speech signals. This demo only illustrates the addition of waves.',
    },
    topics: {
      pt: [
        'Transformada de Fourier',
        'Processamento digital de sinais',
        'Álgebra linear',
        'Análise espectral',
        'Inteligência artificial',
        'Reconhecimento de padrões',
      ],
      en: [
        'Fourier transform',
        'Digital signal processing',
        'Linear algebra',
        'Spectral analysis',
        'Artificial intelligence',
        'Pattern recognition',
      ],
    },
  },
  {
    id: 'ternary',
    label: { pt: 'Base ternária', en: 'Base three' },
    name: { pt: 'Computação ternária', en: 'Ternary computing' },
    status: { pt: 'Interesse de estudo', en: 'Study interest' },
    description: {
      pt: 'O que muda se um circuito puder representar três estados lógicos? Quero explorar como representar números, definir operadores e pensar em arquiteturas alternativas a partir dessa ideia.',
      en: 'What changes if a circuit can represent three logical states? I want to explore number representations, logical operators and alternative architectures built around this idea.',
    },
    topics: {
      pt: ['Representação numérica', 'Operadores lógicos', 'Arquiteturas alternativas'],
      en: ['Number representation', 'Logical operators', 'Alternative architectures'],
    },
  },
]
