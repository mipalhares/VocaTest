/**
 * DISC Assessment Data
 * Foco: Comportamento e Comunicação
 * 4 Dimensões: Dominância, Influência, Estabilidade, Conformidade
 */

export interface DISCQuestion {
  id: number;
  text: string;
  category: 'dominancia' | 'influencia' | 'estabilidade' | 'conformidade';
}

export interface VocaStyleProfile {
  id: string;
  name: string;
  description: string;
  characteristics: string[];
  strengths: string[];
  challenges: string[];
  teamRole: string;
  communicationStyle: string;
  recommendedRoles: string[];
}

export const discQuestions: DISCQuestion[] = [
  // Dominância (D) - Controle, Resultados, Decisão
  {
    id: 1,
    text: "Prefiro ser direto e objetivo nas comunicações, sem rodeios",
    category: 'dominancia'
  },
  {
    id: 2,
    text: "Gosto de liderar e tomar decisões rapidamente",
    category: 'dominancia'
  },
  {
    id: 3,
    text: "Sou competitivo e focado em resultados",
    category: 'dominancia'
  },
  {
    id: 4,
    text: "Prefiro desafios e responsabilidades maiores",
    category: 'dominancia'
  },
  {
    id: 5,
    text: "Sou impaciente com processos lentos",
    category: 'dominancia'
  },

  // Influência (I) - Entusiasmo, Otimismo, Relacionamento
  {
    id: 6,
    text: "Gosto de trabalhar com pessoas e criar conexões",
    category: 'influencia'
  },
  {
    id: 7,
    text: "Sou entusiasmado e transmito energia positiva",
    category: 'influencia'
  },
  {
    id: 8,
    text: "Prefiro ambientes dinâmicos e colaborativos",
    category: 'influencia'
  },
  {
    id: 9,
    text: "Gosto de apresentar ideias e influenciar pessoas",
    category: 'influencia'
  },
  {
    id: 10,
    text: "Sou sociável e faço amigos facilmente",
    category: 'influencia'
  },

  // Estabilidade (S) - Paciência, Lealdade, Consistência
  {
    id: 11,
    text: "Prefiro estabilidade e rotina bem definida",
    category: 'estabilidade'
  },
  {
    id: 12,
    text: "Sou paciente e consigo ouvir os outros",
    category: 'estabilidade'
  },
  {
    id: 13,
    text: "Valorizo relacionamentos de longo prazo",
    category: 'estabilidade'
  },
  {
    id: 14,
    text: "Prefiro trabalhar em equipe de forma harmoniosa",
    category: 'estabilidade'
  },
  {
    id: 15,
    text: "Sou leal aos meus compromissos e pessoas",
    category: 'estabilidade'
  },

  // Conformidade (C) - Qualidade, Precisão, Análise
  {
    id: 16,
    text: "Sou detalhista e preocupado com qualidade",
    category: 'conformidade'
  },
  {
    id: 17,
    text: "Gosto de seguir regras e processos estabelecidos",
    category: 'conformidade'
  },
  {
    id: 18,
    text: "Prefiro analisar dados antes de tomar decisões",
    category: 'conformidade'
  },
  {
    id: 19,
    text: "Sou crítico e busco perfeição no meu trabalho",
    category: 'conformidade'
  },
  {
    id: 20,
    text: "Gosto de ambientes estruturados e organizados",
    category: 'conformidade'
  }
];

export const vocaStyleProfiles: Record<string, VocaStyleProfile> = {
  'D': {
    id: 'D',
    name: 'Dominância (D)',
    description: 'Líder Decisivo - Focado em resultados e controle',
    characteristics: [
      'Direto e objetivo',
      'Competitivo',
      'Focado em resultados',
      'Tomador de decisões rápidas',
      'Confiante e assertivo'
    ],
    strengths: [
      'Liderança forte',
      'Tomada de decisão rápida',
      'Foco em objetivos',
      'Capacidade de enfrentar desafios',
      'Iniciativa e ação'
    ],
    challenges: [
      'Pode ser impaciente',
      'Pode parecer agressivo',
      'Dificuldade em delegar',
      'Pode ignorar detalhes',
      'Relacionamentos superficiais'
    ],
    teamRole: 'Líder, Gestor, Tomador de Decisões',
    communicationStyle: 'Direto, objetivo, focado em resultados',
    recommendedRoles: [
      'Gerente de Projetos',
      'Diretor Executivo',
      'Vendedor',
      'Empreendedor',
      'Consultor Estratégico'
    ]
  },
  'I': {
    id: 'I',
    name: 'Influência (I)',
    description: 'Comunicador Entusiasta - Focado em pessoas e relacionamentos',
    characteristics: [
      'Entusiasmado',
      'Sociável',
      'Otimista',
      'Comunicativo',
      'Inspirador'
    ],
    strengths: [
      'Excelente comunicação',
      'Capacidade de motivar',
      'Networking forte',
      'Criatividade',
      'Adaptabilidade'
    ],
    challenges: [
      'Pode ser desorganizado',
      'Falta de foco em detalhes',
      'Impulsividade',
      'Dificuldade em tarefas solitárias',
      'Pode ser superficial'
    ],
    teamRole: 'Comunicador, Motivador, Relacionista',
    communicationStyle: 'Entusiasmado, inspirador, focado em pessoas',
    recommendedRoles: [
      'Especialista em RH',
      'Vendedor',
      'Apresentador/Palestrante',
      'Gerente de Relacionamento',
      'Especialista em Marketing'
    ]
  },
  'S': {
    id: 'S',
    name: 'Estabilidade (S)',
    description: 'Colaborador Leal - Focado em harmonia e consistência',
    characteristics: [
      'Paciente',
      'Leal',
      'Confiável',
      'Harmonioso',
      'Consistente'
    ],
    strengths: [
      'Excelente ouvinte',
      'Trabalho em equipe',
      'Lealdade',
      'Paciência',
      'Estabilidade emocional'
    ],
    challenges: [
      'Pode ser muito passivo',
      'Dificuldade em mudanças',
      'Falta de iniciativa',
      'Pode ser muito complacente',
      'Resistência a conflitos'
    ],
    teamRole: 'Colaborador, Suporte, Mediador',
    communicationStyle: 'Paciente, atencioso, focado em harmonia',
    recommendedRoles: [
      'Especialista em Atendimento',
      'Analista de Suporte',
      'Assistente Administrativo',
      'Especialista em Treinamento',
      'Gerente de Operações'
    ]
  },
  'C': {
    id: 'C',
    name: 'Conformidade (C)',
    description: 'Analista Meticuloso - Focado em qualidade e precisão',
    characteristics: [
      'Detalhista',
      'Analítico',
      'Metódico',
      'Crítico',
      'Organizado'
    ],
    strengths: [
      'Atenção aos detalhes',
      'Análise profunda',
      'Qualidade do trabalho',
      'Organização',
      'Conformidade com padrões'
    ],
    challenges: [
      'Pode ser muito crítico',
      'Perfeccionismo excessivo',
      'Dificuldade em decisões rápidas',
      'Pode ser muito formal',
      'Falta de flexibilidade'
    ],
    teamRole: 'Analista, Especialista, Garantidor de Qualidade',
    communicationStyle: 'Preciso, estruturado, focado em fatos',
    recommendedRoles: [
      'Analista de Sistemas',
      'Auditor',
      'Especialista em Qualidade',
      'Pesquisador',
      'Contador/Financeiro'
    ]
  },
  'DI': {
    id: 'DI',
    name: 'Dominância + Influência (DI)',
    description: 'Empreendedor Carismático - Líder inspirador focado em resultados',
    characteristics: [
      'Líder carismático',
      'Persuasivo',
      'Ambicioso',
      'Dinâmico',
      'Influenciador'
    ],
    strengths: [
      'Liderança inspiradora',
      'Persuasão e influência',
      'Visão estratégica',
      'Motivação de equipes',
      'Oratória'
    ],
    challenges: [
      'Pode ser dominador',
      'Falta de paciência',
      'Pode negligenciar detalhes',
      'Impulsividade'
    ],
    teamRole: 'Líder Estratégico, Empreendedor',
    communicationStyle: 'Carismático, persuasivo, focado em visão',
    recommendedRoles: [
      'CEO/Presidente',
      'Diretor de Vendas',
      'Empreendedor',
      'Consultor Estratégico',
      'Palestrante'
    ]
  },
  'DS': {
    id: 'DS',
    name: 'Dominância + Estabilidade (DS)',
    description: 'Gestor Confiável - Líder estruturado e consistente',
    characteristics: [
      'Líder confiável',
      'Determinado',
      'Responsável',
      'Estruturado',
      'Firme'
    ],
    strengths: [
      'Liderança consistente',
      'Responsabilidade',
      'Estrutura e organização',
      'Confiabilidade',
      'Foco em resultados'
    ],
    challenges: [
      'Pode ser rígido',
      'Dificuldade em adaptação',
      'Falta de criatividade',
      'Comunicação formal'
    ],
    teamRole: 'Gestor Operacional, Supervisor',
    communicationStyle: 'Direto, estruturado, focado em responsabilidade',
    recommendedRoles: [
      'Gerente de Operações',
      'Supervisor',
      'Diretor de Produção',
      'Gestor de Projetos',
      'Diretor de Qualidade'
    ]
  },
  'DC': {
    id: 'DC',
    name: 'Dominância + Conformidade (DC)',
    description: 'Executivo Estratégico - Líder analítico e decisivo',
    characteristics: [
      'Estratégico',
      'Analítico',
      'Decisivo',
      'Crítico',
      'Exigente'
    ],
    strengths: [
      'Análise estratégica',
      'Decisões bem fundamentadas',
      'Atenção a detalhes',
      'Exigência de qualidade',
      'Liderança técnica'
    ],
    challenges: [
      'Pode ser muito crítico',
      'Dificuldade em delegação',
      'Perfeccionismo',
      'Relacionamentos tensos'
    ],
    teamRole: 'Executivo Técnico, Líder Analítico',
    communicationStyle: 'Preciso, estratégico, baseado em dados',
    recommendedRoles: [
      'Diretor Técnico',
      'CTO',
      'Analista Estratégico',
      'Auditor Executivo',
      'Consultor Técnico'
    ]
  },
  'ID': {
    id: 'ID',
    name: 'Influência + Dominância (ID)',
    description: 'Líder Inspirador - Carismático e focado em resultados',
    characteristics: [
      'Carismático',
      'Persuasivo',
      'Ambicioso',
      'Entusiasmado',
      'Influenciador'
    ],
    strengths: [
      'Influência e persuasão',
      'Liderança inspiradora',
      'Networking',
      'Comunicação excelente',
      'Motivação'
    ],
    challenges: [
      'Pode ser superficial',
      'Falta de foco',
      'Impulsividade',
      'Negligência de detalhes'
    ],
    teamRole: 'Líder de Vendas, Empreendedor',
    communicationStyle: 'Inspirador, persuasivo, focado em visão',
    recommendedRoles: [
      'Diretor de Vendas',
      'Gerente de Contas',
      'Especialista em Marketing',
      'Empreendedor',
      'Gerente de Relacionamento'
    ]
  },
  'IS': {
    id: 'IS',
    name: 'Influência + Estabilidade (IS)',
    description: 'Facilitador Empático - Comunicador leal e colaborativo',
    characteristics: [
      'Empático',
      'Colaborativo',
      'Comunicativo',
      'Leal',
      'Harmonioso'
    ],
    strengths: [
      'Empatia e compreensão',
      'Trabalho em equipe',
      'Comunicação clara',
      'Lealdade',
      'Ambiente harmonioso'
    ],
    challenges: [
      'Pode ser muito passivo',
      'Falta de assertividade',
      'Dificuldade em decisões difíceis',
      'Falta de iniciativa'
    ],
    teamRole: 'Facilitador, Mediador, Comunicador',
    communicationStyle: 'Empático, colaborativo, focado em harmonia',
    recommendedRoles: [
      'Especialista em RH',
      'Gerente de Equipe',
      'Facilitador de Treinamento',
      'Especialista em Atendimento',
      'Mediador'
    ]
  },
  'IC': {
    id: 'IC',
    name: 'Influência + Conformidade (IC)',
    description: 'Especialista Comunicador - Analítico e sociável',
    characteristics: [
      'Comunicativo',
      'Analítico',
      'Criativo',
      'Metódico',
      'Sociável'
    ],
    strengths: [
      'Comunicação clara',
      'Análise criativa',
      'Atenção a detalhes',
      'Trabalho em equipe',
      'Documentação'
    ],
    challenges: [
      'Pode ser indeciso',
      'Perfeccionismo',
      'Dificuldade em ação rápida',
      'Falta de liderança'
    ],
    teamRole: 'Especialista, Analista Comunicador',
    communicationStyle: 'Claro, analítico, focado em detalhes',
    recommendedRoles: [
      'Analista de Negócios',
      'Especialista em Documentação',
      'Pesquisador',
      'Especialista em Treinamento',
      'Analista de Sistemas'
    ]
  },
  'SI': {
    id: 'SI',
    name: 'Estabilidade + Influência (SI)',
    description: 'Mediador Amigável - Leal e comunicativo',
    characteristics: [
      'Amigável',
      'Leal',
      'Comunicativo',
      'Paciente',
      'Harmonioso'
    ],
    strengths: [
      'Relacionamentos fortes',
      'Lealdade',
      'Comunicação empática',
      'Paciência',
      'Ambiente harmonioso'
    ],
    challenges: [
      'Falta de assertividade',
      'Dificuldade em mudanças',
      'Passividade',
      'Falta de iniciativa'
    ],
    teamRole: 'Mediador, Suporte Comunicador',
    communicationStyle: 'Amigável, empático, focado em relacionamentos',
    recommendedRoles: [
      'Especialista em Atendimento',
      'Gerente de Relacionamento',
      'Facilitador',
      'Assistente Administrativo',
      'Especialista em Suporte'
    ]
  },
  'SD': {
    id: 'SD',
    name: 'Estabilidade + Dominância (SD)',
    description: 'Gestor Firme - Leal e decisivo',
    characteristics: [
      'Responsável',
      'Firme',
      'Leal',
      'Determinado',
      'Confiável'
    ],
    strengths: [
      'Liderança consistente',
      'Responsabilidade',
      'Lealdade',
      'Confiabilidade',
      'Estrutura'
    ],
    challenges: [
      'Rigidez',
      'Dificuldade em adaptação',
      'Falta de criatividade',
      'Comunicação formal'
    ],
    teamRole: 'Supervisor, Gestor Operacional',
    communicationStyle: 'Firme, direto, focado em responsabilidade',
    recommendedRoles: [
      'Supervisor',
      'Gerente de Operações',
      'Diretor de Produção',
      'Gestor de Projetos',
      'Líder de Equipe'
    ]
  },
  'SC': {
    id: 'SC',
    name: 'Estabilidade + Conformidade (SC)',
    description: 'Especialista Confiável - Meticuloso e leal',
    characteristics: [
      'Confiável',
      'Meticuloso',
      'Leal',
      'Organizado',
      'Consistente'
    ],
    strengths: [
      'Atenção a detalhes',
      'Confiabilidade',
      'Qualidade',
      'Organização',
      'Lealdade'
    ],
    challenges: [
      'Falta de iniciativa',
      'Rigidez',
      'Dificuldade em mudanças',
      'Passividade'
    ],
    teamRole: 'Especialista Técnico, Analista',
    communicationStyle: 'Preciso, estruturado, focado em qualidade',
    recommendedRoles: [
      'Analista de Sistemas',
      'Especialista em Qualidade',
      'Contador',
      'Auditor',
      'Especialista em Conformidade'
    ]
  },
  'CS': {
    id: 'CS',
    name: 'Conformidade + Estabilidade (CS)',
    description: 'Analista Consistente - Preciso e leal',
    characteristics: [
      'Preciso',
      'Leal',
      'Organizado',
      'Meticuloso',
      'Consistente'
    ],
    strengths: [
      'Qualidade excepcional',
      'Atenção a detalhes',
      'Confiabilidade',
      'Lealdade',
      'Organização'
    ],
    challenges: [
      'Falta de flexibilidade',
      'Perfeccionismo',
      'Passividade',
      'Dificuldade em mudanças'
    ],
    teamRole: 'Especialista em Qualidade, Analista',
    communicationStyle: 'Preciso, estruturado, focado em conformidade',
    recommendedRoles: [
      'Auditor',
      'Especialista em Qualidade',
      'Analista de Conformidade',
      'Contador',
      'Especialista em Processos'
    ]
  },
  'CD': {
    id: 'CD',
    name: 'Conformidade + Dominância (CD)',
    description: 'Executivo Analítico - Estratégico e exigente',
    characteristics: [
      'Estratégico',
      'Exigente',
      'Analítico',
      'Decisivo',
      'Crítico'
    ],
    strengths: [
      'Análise estratégica',
      'Decisões bem fundamentadas',
      'Exigência de qualidade',
      'Liderança técnica',
      'Atenção a detalhes'
    ],
    challenges: [
      'Muito crítico',
      'Perfeccionismo',
      'Dificuldade em delegação',
      'Relacionamentos tensos'
    ],
    teamRole: 'Executivo Técnico, Líder Estratégico',
    communicationStyle: 'Preciso, estratégico, baseado em dados',
    recommendedRoles: [
      'CTO',
      'Diretor Técnico',
      'Consultor Estratégico',
      'Auditor Executivo',
      'Analista Estratégico'
    ]
  },
  'CI': {
    id: 'CI',
    name: 'Conformidade + Influência (CI)',
    description: 'Especialista Comunicador - Analítico e sociável',
    characteristics: [
      'Analítico',
      'Comunicativo',
      'Criativo',
      'Metódico',
      'Sociável'
    ],
    strengths: [
      'Análise criativa',
      'Comunicação clara',
      'Atenção a detalhes',
      'Trabalho em equipe',
      'Documentação'
    ],
    challenges: [
      'Indecisão',
      'Perfeccionismo',
      'Dificuldade em ação rápida',
      'Falta de liderança'
    ],
    teamRole: 'Especialista Comunicador, Analista',
    communicationStyle: 'Claro, analítico, focado em detalhes',
    recommendedRoles: [
      'Analista de Negócios',
      'Pesquisador',
      'Especialista em Documentação',
      'Especialista em Treinamento',
      'Analista de Sistemas'
    ]
  }
};

/**
 * Calcular perfil DISC baseado nas respostas
 */
export function calculateVocaStyleProfile(answers: Record<number, number>): string {
  const scores = {
    dominancia: 0,
    influencia: 0,
    estabilidade: 0,
    conformidade: 0
  };

  // Contar respostas por categoria
  discQuestions.forEach(question => {
    const score = answers[question.id] || 0;
    scores[question.category] += score;
  });

  // Encontrar os dois maiores scores
  const sorted = Object.entries(scores)
    .sort(([, a], [, b]) => b - a);

  const primary = sorted[0][0].charAt(0).toUpperCase();
  const secondary = sorted[1][0].charAt(0).toUpperCase();

  // Retornar combinação
  if (sorted[0][1] === sorted[1][1]) {
    // Se forem iguais, retornar só o primário
    return primary;
  }

  return primary + secondary;
}

/**
 * Obter descrição do perfil DISC
 */
export function getVocaStyleProfileDescription(profileId: string): VocaStyleProfile | null {
  return vocaStyleProfiles[profileId] || null;
}
