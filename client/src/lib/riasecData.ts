export interface Answer {
  id: string;
  text: string;
  scores: Record<string, number>;
}

export interface Question {
  id: string;
  text: string;
  answers: Answer[];
}

export interface RIASECType {
  code: string;
  name: string;
  description: string;
  characteristics: string[];
  workEnvironment: string;
  superpower: string;
  inspiringMessage: string;
  similarCharacters: string[];
  careers: string[];
  color: string;
  icon: string;
}

export interface PartnerCompany {
  id: string;
  name: string;
  description: string;
  logo?: string;
}

export const partnerCompanies: PartnerCompany[] = [
  {
    id: 'ead-adventista',
    name: 'EAD Adventista',
    description: 'Plataforma de educação a distância com cursos profissionalizantes'
  },
  {
    id: 'empresa-2',
    name: 'Empresa Parceira 2',
    description: 'Oportunidades de desenvolvimento profissional'
  },
  {
    id: 'empresa-3',
    name: 'Empresa Parceira 3',
    description: 'Programas de capacitação e treinamento'
  },
  {
    id: 'empresa-4',
    name: 'Empresa Parceira 4',
    description: 'Consultoria e orientação de carreira'
  }
];

export const questions: Question[] = [
  {
    id: 'q1',
    text: 'Qual atividade você mais gostaria de fazer no seu tempo livre?',
    answers: [
      {
        id: 'a1',
        text: 'Consertar ou montar algo mecânico',
        scores: { R: 3, I: 0, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a2',
        text: 'Ler sobre descobertas científicas',
        scores: { R: 0, I: 3, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a3',
        text: 'Criar arte, música ou escrever',
        scores: { R: 0, I: 0, A: 3, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a4',
        text: 'Ajudar pessoas em dificuldades',
        scores: { R: 0, I: 0, A: 0, S: 3, E: 0, C: 0 }
      },
      {
        id: 'a5',
        text: 'Iniciar um negócio próprio',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 3, C: 0 }
      },
      {
        id: 'a6',
        text: 'Organizar e planejar atividades',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 3 }
      }
    ]
  },
  {
    id: 'q2',
    text: 'Qual tipo de trabalho você acha mais satisfatório?',
    answers: [
      {
        id: 'a1',
        text: 'Trabalhar com ferramentas, máquinas ou construção',
        scores: { R: 3, I: 0, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a2',
        text: 'Resolver problemas complexos e fazer pesquisa',
        scores: { R: 0, I: 3, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a3',
        text: 'Expressar criatividade e originalidade',
        scores: { R: 0, I: 0, A: 3, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a4',
        text: 'Trabalhar diretamente com pessoas',
        scores: { R: 0, I: 0, A: 0, S: 3, E: 0, C: 0 }
      },
      {
        id: 'a5',
        text: 'Liderar projetos e tomar decisões',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 3, C: 0 }
      },
      {
        id: 'a6',
        text: 'Trabalhar com dados, números e organização',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 3 }
      }
    ]
  },
  {
    id: 'q3',
    text: 'O que mais te motiva em uma carreira?',
    answers: [
      {
        id: 'a1',
        text: 'Ver resultados práticos e tangíveis',
        scores: { R: 3, I: 0, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a2',
        text: 'Descobrir novos conhecimentos e entender como as coisas funcionam',
        scores: { R: 0, I: 3, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a3',
        text: 'Deixar minha marca e criar algo único',
        scores: { R: 0, I: 0, A: 3, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a4',
        text: 'Fazer diferença na vida das pessoas',
        scores: { R: 0, I: 0, A: 0, S: 3, E: 0, C: 0 }
      },
      {
        id: 'a5',
        text: 'Crescer, ganhar e ter sucesso',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 3, C: 0 }
      },
      {
        id: 'a6',
        text: 'Ter estabilidade e uma rotina bem organizada',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 3 }
      }
    ]
  },
  {
    id: 'q4',
    text: 'Qual ambiente de trabalho você prefere?',
    answers: [
      {
        id: 'a1',
        text: 'Ao ar livre ou em ambientes dinâmicos',
        scores: { R: 3, I: 0, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a2',
        text: 'Laboratório, biblioteca ou espaço de pesquisa',
        scores: { R: 0, I: 3, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a3',
        text: 'Estúdio, galeria ou espaço criativo',
        scores: { R: 0, I: 0, A: 3, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a4',
        text: 'Comunidade, escola ou centro de atendimento',
        scores: { R: 0, I: 0, A: 0, S: 3, E: 0, C: 0 }
      },
      {
        id: 'a5',
        text: 'Sala de reuniões, escritório executivo',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 3, C: 0 }
      },
      {
        id: 'a6',
        text: 'Escritório bem organizado com processos claros',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 3 }
      }
    ]
  },
  {
    id: 'q5',
    text: 'Como você prefere resolver problemas?',
    answers: [
      {
        id: 'a1',
        text: 'Usando habilidades práticas e manuais',
        scores: { R: 3, I: 0, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a2',
        text: 'Analisando dados e buscando soluções lógicas',
        scores: { R: 0, I: 3, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a3',
        text: 'Pensando de forma inovadora e diferente',
        scores: { R: 0, I: 0, A: 3, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a4',
        text: 'Conversando e ouvindo outras perspectivas',
        scores: { R: 0, I: 0, A: 0, S: 3, E: 0, C: 0 }
      },
      {
        id: 'a5',
        text: 'Tomando iniciativa e liderando a solução',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 3, C: 0 }
      },
      {
        id: 'a6',
        text: 'Seguindo procedimentos estabelecidos',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 3 }
      }
    ]
  },
  {
    id: 'q6',
    text: 'Qual dessas habilidades você mais valoriza em si mesmo?',
    answers: [
      {
        id: 'a1',
        text: 'Destreza manual e coordenação',
        scores: { R: 3, I: 0, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a2',
        text: 'Inteligência analítica e curiosidade',
        scores: { R: 0, I: 3, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a3',
        text: 'Imaginação e sensibilidade estética',
        scores: { R: 0, I: 0, A: 3, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a4',
        text: 'Empatia e capacidade de escuta',
        scores: { R: 0, I: 0, A: 0, S: 3, E: 0, C: 0 }
      },
      {
        id: 'a5',
        text: 'Confiança e capacidade de persuasão',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 3, C: 0 }
      },
      {
        id: 'a6',
        text: 'Atenção aos detalhes e responsabilidade',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 3 }
      }
    ]
  },
  {
    id: 'q7',
    text: 'Qual tipo de desafio profissional te atrai mais?',
    answers: [
      {
        id: 'a1',
        text: 'Consertar algo que está quebrado',
        scores: { R: 3, I: 0, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a2',
        text: 'Desvendar um mistério ou responder uma pergunta complexa',
        scores: { R: 0, I: 3, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a3',
        text: 'Criar algo completamente novo e original',
        scores: { R: 0, I: 0, A: 3, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a4',
        text: 'Ajudar alguém a superar uma dificuldade',
        scores: { R: 0, I: 0, A: 0, S: 3, E: 0, C: 0 }
      },
      {
        id: 'a5',
        text: 'Negociar e fechar um grande acordo',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 3, C: 0 }
      },
      {
        id: 'a6',
        text: 'Melhorar a eficiência de um processo',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 3 }
      }
    ]
  },
  {
    id: 'q8',
    text: 'Como você se vê em 10 anos?',
    answers: [
      {
        id: 'a1',
        text: 'Especialista em uma área técnica',
        scores: { R: 3, I: 0, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a2',
        text: 'Pesquisador ou expert em meu campo',
        scores: { R: 0, I: 3, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a3',
        text: 'Artista, designer ou criativo reconhecido',
        scores: { R: 0, I: 0, A: 3, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a4',
        text: 'Mentor ou líder que inspira pessoas',
        scores: { R: 0, I: 0, A: 0, S: 3, E: 0, C: 0 }
      },
      {
        id: 'a5',
        text: 'Empreendedor ou executivo de sucesso',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 3, C: 0 }
      },
      {
        id: 'a6',
        text: 'Gerente respeitado com carreira sólida',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 3 }
      }
    ]
  },
  {
    id: 'q9',
    text: 'O que você faria se tivesse liberdade total para escolher?',
    answers: [
      {
        id: 'a1',
        text: 'Trabalhar com projetos de construção ou engenharia',
        scores: { R: 3, I: 0, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a2',
        text: 'Dedicar-me à pesquisa ou educação',
        scores: { R: 0, I: 3, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a3',
        text: 'Criar arte, música, moda ou design',
        scores: { R: 0, I: 0, A: 3, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a4',
        text: 'Trabalhar em ONGs ou causas sociais',
        scores: { R: 0, I: 0, A: 0, S: 3, E: 0, C: 0 }
      },
      {
        id: 'a5',
        text: 'Abrir meu próprio negócio',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 3, C: 0 }
      },
      {
        id: 'a6',
        text: 'Trabalhar em uma empresa bem estruturada',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 3 }
      }
    ]
  },
  {
    id: 'q10',
    text: 'Qual frase mais descreve seus valores profissionais?',
    answers: [
      {
        id: 'a1',
        text: 'Resultado prático e impacto visível',
        scores: { R: 3, I: 0, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a2',
        text: 'Compreensão profunda e inovação',
        scores: { R: 0, I: 3, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a3',
        text: 'Autenticidade e liberdade criativa',
        scores: { R: 0, I: 0, A: 3, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a4',
        text: 'Impacto social e bem-estar coletivo',
        scores: { R: 0, I: 0, A: 0, S: 3, E: 0, C: 0 }
      },
      {
        id: 'a5',
        text: 'Sucesso, crescimento e reconhecimento',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 3, C: 0 }
      },
      {
        id: 'a6',
        text: 'Estabilidade, ordem e confiabilidade',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 3 }
      }
    ]
  },
  {
    id: 'q11',
    text: 'Qual é sua faixa etária?',
    answers: [
      {
        id: 'a1',
        text: '18-25 anos',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a2',
        text: '26-35 anos',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a3',
        text: '36-45 anos',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a4',
        text: '46+ anos',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 }
      }
    ]
  },
  {
    id: 'q12',
    text: 'Qual é seu nível de escolaridade?',
    answers: [
      {
        id: 'a1',
        text: 'Ensino Médio',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a2',
        text: 'Ensino Superior Incompleto',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a3',
        text: 'Ensino Superior Completo',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a4',
        text: 'Pós-graduação',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 }
      }
    ]
  },
  {
    id: 'q13',
    text: 'Qual é sua situação profissional atual?',
    answers: [
      {
        id: 'a1',
        text: 'Desempregado(a)',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a2',
        text: 'Empregado(a)',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a3',
        text: 'Autônomo(a)',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 }
      },
      {
        id: 'a4',
        text: 'Estudante',
        scores: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 }
      }
    ]
  }
];

// Base expandida de personagens similares
const allSimilarCharactersR = [
  'Tony Stark (engenheiro)',
  'Bob the Builder (construtor)',
  'Elon Musk (engenheiro)',
  'Nikola Tesla (inventor)',
  'Steve Wozniak (técnico)',
  'James Dyson (designer de produtos)',
  'Richard Branson (empreendedor técnico)',
  'Linus Torvalds (desenvolvedor de sistemas)',
  'Isambard Kingdom Brunel (engenheiro)',
  'Henry Ford (industrial)',
  'Thomas Edison (inventor)',
  'George Stephenson (engenheiro)'
];

const allSimilarCharactersI = [
  'Albert Einstein (físico)',
  'Marie Curie (química)',
  'Sherlock Holmes (investigador)',
  'Carl Sagan (astrônomo)',
  'Stephen Hawking (físico)',
  'Richard Feynman (físico)',
  'Neil deGrasse Tyson (astrofísico)',
  'Jane Goodall (primatologista)',
  'Isaac Newton (matemático)',
  'Charles Darwin (naturalista)',
  'Nikola Tesla (pesquisador)',
  'Richard Dawkins (biólogo)'
];

const allSimilarCharactersA = [
  'Leonardo da Vinci (polímata)',
  'Frida Kahlo (pintora)',
  'David Bowie (músico)',
  'Beyoncé (artista)',
  'Banksy (artista de rua)',
  'Marina Abramović (performance)',
  'Yoko Ono (artista experimental)',
  'Björk (compositora)',
  'Salvador Dalí (pintor)',
  'Andy Warhol (artista)',
  'Pablo Picasso (pintor)',
  'Michelangelo (escultor)'
];

const allSimilarCharactersS = [
  'Mãe Teresa (humanitária)',
  'Oprah Winfrey (comunicadora social)',
  'Fred Rogers (educador)',
  'Nelson Mandela (líder social)',
  'Malala Yousafzai (ativista)',
  'Bill Gates (filantropo)',
  'Greta Thunberg (ativista ambiental)',
  'Paulo Freire (educador)',
  'Mahatma Gandhi (líder social)',
  'Martin Luther King Jr. (ativista)',
  'Dalai Lama (líder espiritual)',
  'Desmond Tutu (arcebispo)'
];

const allSimilarCharactersE = [
  'Steve Jobs (visionário)',
  'Oprah Winfrey (empreendedora)',
  'Richard Branson (empresário)',
  'Satya Nadella (CEO)',
  'Sheryl Sandberg (executiva)',
  'Jack Ma (empreendedor)',
  'Indra Nooyi (líder corporativa)',
  'Arianna Huffington (empreendedora)',
  'Jeff Bezos (empreendedor)',
  'Elon Musk (visionário)',
  'Warren Buffett (investidor)',
  'Bill Gates (empresário)'
];

const allSimilarCharactersC = [
  'Hermione Granger (organizada)',
  'Marie Kondo (organizadora)',
  'Warren Buffett (investidor)',
  'Satya Nadella (gestor)',
  'Sheryl Sandberg (executiva de operações)',
  'Tim Cook (operações)',
  'Indra Nooyi (gestora)',
  'Marissa Mayer (executiva de dados)',
  'David Koch (analista)',
  'Meg Whitman (executiva)',
  'Anne Mulcahy (executiva)',
  'Carly Fiorina (executiva)'
];

export function getRandomCharacters(characters: string[], count: number = 3): string[] {
  const shuffled = [...characters].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export const riasecTypes: Record<string, RIASECType> = {
  R: {
    code: 'R',
    name: 'Realista',
    description: 'Você é prático, técnico e orientado para resultados. Prefere trabalhar com objetos, ferramentas e máquinas. Tem habilidades manuais desenvolvidas e gosta de ver o resultado concreto de seu trabalho.',
    characteristics: [
      'Prático e objetivo',
      'Habilidades técnicas e manuais',
      'Orientado para resultados',
      'Preferência por trabalho concreto',
      'Capacidade de resolver problemas práticos',
      'Independência e autossuficiência'
    ],
    workEnvironment: 'Ambientes dinâmicos, ao ar livre ou em oficinas. Trabalho com ferramentas, máquinas e projetos tangíveis.',
    superpower: '🔧 Construtor de Soluções - Você transforma ideias em realidade através de habilidades práticas e técnicas.',
    inspiringMessage: 'Seu talento em criar e consertar coisas é a base de toda inovação. O mundo precisa de suas mãos criativas e sua capacidade de transformar.',
    similarCharacters: allSimilarCharactersR,
    careers: [
      'Engenheiro Civil',
      'Mecânico/Técnico Automotivo',
      'Eletricista',
      'Carpinteiro/Marceneiro',
      'Piloto de Aviação',
      'Operador de Máquinas',
      'Técnico em Eletrônica',
      'Encanador',
      'Construtor',
      'Técnico de Manutenção'
    ],
    color: '#EA580C',
    icon: '🔧'
  },
  I: {
    code: 'I',
    name: 'Investigativo',
    description: 'Você é analítico, curioso e orientado para a compreensão. Gosta de pesquisar, investigar e resolver problemas complexos. Tem forte interesse em ciência, tecnologia e aprendizado contínuo.',
    characteristics: [
      'Curiosidade intelectual',
      'Pensamento analítico',
      'Capacidade de pesquisa',
      'Resolução de problemas complexos',
      'Precisão e atenção aos detalhes',
      'Independência intelectual'
    ],
    workEnvironment: 'Laboratórios, bibliotecas, universidades ou ambientes de pesquisa. Trabalho que envolve análise de dados e descoberta.',
    superpower: '🔬 Decodificador de Mistérios - Você tem o dom de desvendar o desconhecido e transformar informação em conhecimento.',
    inspiringMessage: 'Sua mente brilhante e curiosidade insaciável são o motor da inovação. O mundo avança porque pessoas como você questionam e investigam.',
    similarCharacters: allSimilarCharactersI,
    careers: [
      'Cientista/Pesquisador',
      'Engenheiro de Software',
      'Analista de Dados',
      'Médico/Cirurgião',
      'Psicólogo',
      'Matemático',
      'Biólogo',
      'Químico',
      'Astrônomo',
      'Especialista em Cibersegurança'
    ],
    color: '#2563EB',
    icon: '🔬'
  },
  A: {
    code: 'A',
    name: 'Artístico',
    description: 'Você é criativo, expressivo e orientado para a inovação. Gosta de trabalhar com arte, música, design ou escrita. Tem forte sensibilidade estética e necessidade de autoexpressão.',
    characteristics: [
      'Criatividade e imaginação',
      'Sensibilidade estética',
      'Expressão pessoal',
      'Pensamento não-linear',
      'Capacidade de inovação',
      'Empatia e intuição'
    ],
    workEnvironment: 'Estúdios, galerias, agências criativas ou ambientes que permitam liberdade de expressão e inovação.',
    superpower: '🎨 Criador de Mundos - Você tem o poder de transformar emoções e ideias em arte que toca corações e mentes.',
    inspiringMessage: 'Sua criatividade é um presente raro. O mundo é mais belo, mais interessante e mais humano porque você existe e cria.',
    similarCharacters: allSimilarCharactersA,
    careers: [
      'Designer Gráfico',
      'Artista Plástico',
      'Músico/Compositor',
      'Escritor/Autor',
      'Diretor de Cinema',
      'Fotógrafo',
      'Arquiteto',
      'Ilustrador',
      'Produtor de Conteúdo',
      'Curador de Arte'
    ],
    color: '#A855F7',
    icon: '🎨'
  },
  S: {
    code: 'S',
    name: 'Social',
    description: 'Você é empático, comunicativo e orientado para ajudar. Gosta de trabalhar com pessoas e fazer diferença em suas vidas. Tem forte capacidade de escuta e compreensão.',
    characteristics: [
      'Empatia e compaixão',
      'Habilidades de comunicação',
      'Orientação para ajudar',
      'Capacidade de escuta',
      'Inteligência emocional',
      'Trabalho em equipe'
    ],
    workEnvironment: 'Comunidades, escolas, hospitais ou organizações sociais. Ambientes onde você possa interagir e ajudar pessoas.',
    superpower: '👥 Catalisador de Transformação - Você tem o dom de inspirar, apoiar e transformar vidas através da conexão humana.',
    inspiringMessage: 'Sua capacidade de se conectar com as pessoas e fazer diferença é extraordinária. Você é a razão pela qual muitas pessoas encontram esperança e força.',
    similarCharacters: allSimilarCharactersS,
    careers: [
      'Professor/Educador',
      'Psicólogo Clínico',
      'Assistente Social',
      'Enfermeiro',
      'Conselheiro',
      'Treinador/Coach',
      'Terapeuta',
      'Voluntário em ONGs',
      'Mediador de Conflitos',
      'Especialista em RH'
    ],
    color: '#10B981',
    icon: '👥'
  },
  E: {
    code: 'E',
    name: 'Empreendedor',
    description: 'Você é ambicioso, persuasivo e orientado para liderança. Gosta de tomar iniciativas, negociar e alcançar objetivos. Tem confiança em si mesmo e capacidade de influenciar outros.',
    characteristics: [
      'Liderança natural',
      'Ambição e determinação',
      'Capacidade de persuasão',
      'Iniciativa e coragem',
      'Visão estratégica',
      'Confiança em si mesmo'
    ],
    workEnvironment: 'Salas de reuniões, escritórios executivos ou seu próprio negócio. Ambientes onde você possa liderar e tomar decisões.',
    superpower: '💼 Visionário de Oportunidades - Você enxerga possibilidades onde outros veem obstáculos e tem o carisma para levar outros consigo.',
    inspiringMessage: 'Sua visão, coragem e capacidade de liderança são inspiradoras. Você tem o potencial de deixar um legado duradouro e transformar indústrias.',
    similarCharacters: allSimilarCharactersE,
    careers: [
      'Empreendedor/Empresário',
      'Executivo/CEO',
      'Gerente de Projetos',
      'Vendedor/Comerciante',
      'Consultor de Negócios',
      'Investidor',
      'Produtor de Eventos',
      'Gerente de Marketing',
      'Negociador',
      'Líder de Equipe'
    ],
    color: '#F59E0B',
    icon: '💼'
  },
  C: {
    code: 'C',
    name: 'Convencional',
    description: 'Você é organizado, preciso e orientado para detalhes. Gosta de trabalhar com dados, números e processos bem definidos. Tem forte senso de responsabilidade e confiabilidade.',
    characteristics: [
      'Organização e planejamento',
      'Atenção aos detalhes',
      'Precisão e exatidão',
      'Responsabilidade',
      'Conformidade com normas',
      'Eficiência'
    ],
    workEnvironment: 'Escritórios bem estruturados com processos claros. Ambientes onde a organização e a precisão são valorizadas.',
    superpower: '📊 Arquiteto de Ordem - Você transforma caos em sistema, criando estruturas que permitem que tudo funcione perfeitamente.',
    inspiringMessage: 'Sua capacidade de organizar, planejar e executar com precisão é fundamental para o sucesso de qualquer empreendimento. O mundo funciona porque pessoas como você cuidam dos detalhes.',
    similarCharacters: allSimilarCharactersC,
    careers: [
      'Contador/Auditor',
      'Analista Financeiro',
      'Secretário Executivo',
      'Gerente Administrativo',
      'Especialista em Compliance',
      'Arquivista',
      'Operador de Dados',
      'Gerente de Qualidade',
      'Especialista em Logística',
      'Assistente de Administração'
    ],
    color: '#64748B',
    icon: '📊'
  }
};

export function calculateRIASECProfile(scores: Record<string, number>): string[] {
  const sorted = Object.entries(scores)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([code]) => code);
  return sorted;
}

export function getRIASECType(code: string): RIASECType {
  return riasecTypes[code];
}

// Configurações de WhatsApp e EAD
export const WHATSAPP_NUMBER = '5511977462042';
export const WHATSAPP_MESSAGE = 'Olá! Fiz o teste vocacional RIASEC e gostaria de receber os ebooks e aula gratuita sobre carreira e formação. Pode me ajudar?';

export const EAD_ADVENTISTA_INFO = {
  name: 'EAD Adventista',
  description: 'Plataforma de educação a distância com cursos alinhados a diferentes perfis profissionais',
  website: 'https://ead.adventista.org.br'
};
