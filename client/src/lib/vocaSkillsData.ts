/**
 * Talentview 3D Test Data
 * 53 perguntas avaliando Competências, Valores e Personalidade
 * Cada pergunta tem 2 frases para escolher
 */

export interface TalentviewQuestion {
  id: string;
  text: string;
  phrase1: string;
  phrase2: string;
  dimension: 'competencies' | 'values' | 'personality';
  category: string;
}

export interface TalentviewResult {
  competencies: Record<string, number>;
  values: Record<string, number>;
  personality: Record<string, number>;
  topCompetencies: string[];
  topValues: string[];
  topPersonality: string[];
  profile: string;
  description: string;
  careers: string[];
  recommendations: string[];
}

export const vocaSkillsQuestions: TalentviewQuestion[] = [
  // COMPETÊNCIAS (Questões 1-18)
  {
    id: 'q1',
    text: 'Em projetos de trabalho, você prefere:',
    phrase1: 'Planejar e organizar cada detalhe desde o início',
    phrase2: 'Agir rapidamente e ajustar conforme necessário',
    dimension: 'competencies',
    category: 'Planejamento e Organização'
  },
  {
    id: 'q2',
    text: 'Quando enfrenta um problema complexo, você:',
    phrase1: 'Analisa profundamente antes de tomar decisão',
    phrase2: 'Busca soluções práticas e rápidas',
    dimension: 'competencies',
    category: 'Resolução de Problemas'
  },
  {
    id: 'q3',
    text: 'Em comunicação com colegas, você é mais:',
    phrase1: 'Direto e objetivo',
    phrase2: 'Empático e considerado com sentimentos',
    dimension: 'competencies',
    category: 'Comunicação'
  },
  {
    id: 'q4',
    text: 'Ao trabalhar em equipe, você naturalmente:',
    phrase1: 'Assume liderança e coordena ações',
    phrase2: 'Colabora e apoia os outros membros',
    dimension: 'competencies',
    category: 'Trabalho em Equipe'
  },
  {
    id: 'q5',
    text: 'Frente a mudanças no trabalho, você:',
    phrase1: 'Se adapta facilmente e vê oportunidades',
    phrase2: 'Prefere estabilidade e processos conhecidos',
    dimension: 'competencies',
    category: 'Adaptabilidade'
  },
  {
    id: 'q6',
    text: 'Com prazos e metas, você é mais:',
    phrase1: 'Focado em atingir resultados no prazo',
    phrase2: 'Preocupado com qualidade mesmo que demore',
    dimension: 'competencies',
    category: 'Orientação para Resultados'
  },
  {
    id: 'q7',
    text: 'Quando aprende algo novo, você prefere:',
    phrase1: 'Entender a teoria e fundamentos',
    phrase2: 'Aprender fazendo na prática',
    dimension: 'competencies',
    category: 'Aprendizado'
  },
  {
    id: 'q8',
    text: 'Em situações de conflito, você tende a:',
    phrase1: 'Buscar consenso e acordo entre as partes',
    phrase2: 'Defender seu ponto de vista com firmeza',
    dimension: 'competencies',
    category: 'Negociação'
  },
  {
    id: 'q9',
    text: 'Ao receber críticas, você:',
    phrase1: 'Fica defensivo e justifica suas ações',
    phrase2: 'Reflete e busca melhorar',
    dimension: 'competencies',
    category: 'Inteligência Emocional'
  },
  {
    id: 'q10',
    text: 'Com detalhes e precisão, você é:',
    phrase1: 'Muito atento e cuidadoso',
    phrase2: 'Mais focado no quadro geral',
    dimension: 'competencies',
    category: 'Atenção aos Detalhes'
  },
  {
    id: 'q11',
    text: 'Quando precisa de informações, você:',
    phrase1: 'Pesquisa profundamente múltiplas fontes',
    phrase2: 'Busca informações práticas e diretas',
    dimension: 'competencies',
    category: 'Pesquisa e Investigação'
  },
  {
    id: 'q12',
    text: 'Em apresentações, você se sente:',
    phrase1: 'Confiante e à vontade em público',
    phrase2: 'Nervoso mas consegue se comunicar',
    dimension: 'competencies',
    category: 'Apresentação e Influência'
  },
  {
    id: 'q13',
    text: 'Com recursos limitados, você:',
    phrase1: 'Encontra soluções criativas e eficientes',
    phrase2: 'Busca obter mais recursos necessários',
    dimension: 'competencies',
    category: 'Criatividade'
  },
  {
    id: 'q14',
    text: 'Ao delegar tarefas, você:',
    phrase1: 'Confia e deixa a pessoa trabalhar',
    phrase2: 'Acompanha de perto o progresso',
    dimension: 'competencies',
    category: 'Delegação'
  },
  {
    id: 'q15',
    text: 'Com tecnologia e ferramentas novas, você:',
    phrase1: 'Aprende rapidamente e domina',
    phrase2: 'Precisa de tempo e apoio',
    dimension: 'competencies',
    category: 'Competência Técnica'
  },
  {
    id: 'q16',
    text: 'Em decisões importantes, você:',
    phrase1: 'Confia em sua intuição',
    phrase2: 'Precisa de dados e análise',
    dimension: 'competencies',
    category: 'Tomada de Decisão'
  },
  {
    id: 'q17',
    text: 'Quando algo não funciona, você:',
    phrase1: 'Persiste até encontrar solução',
    phrase2: 'Tenta algumas vezes e depois desiste',
    dimension: 'competencies',
    category: 'Persistência'
  },
  {
    id: 'q18',
    text: 'Com múltiplas tarefas simultâneas, você:',
    phrase1: 'Gerencia bem e mantém foco',
    phrase2: 'Se sente sobrecarregado',
    dimension: 'competencies',
    category: 'Gestão de Tempo'
  },

  // VALORES (Questões 19-36)
  {
    id: 'q19',
    text: 'No trabalho, o que mais importa para você:',
    phrase1: 'Ganhar bem e ter segurança financeira',
    phrase2: 'Fazer algo significativo e impactante',
    dimension: 'values',
    category: 'Significado e Propósito'
  },
  {
    id: 'q20',
    text: 'Você valoriza mais:',
    phrase1: 'Estabilidade e previsibilidade',
    phrase2: 'Desafios e crescimento constante',
    dimension: 'values',
    category: 'Estabilidade vs Crescimento'
  },
  {
    id: 'q21',
    text: 'Na carreira, você busca:',
    phrase1: 'Reconhecimento e status profissional',
    phrase2: 'Autonomia e liberdade de ação',
    dimension: 'values',
    category: 'Reconhecimento vs Autonomia'
  },
  {
    id: 'q22',
    text: 'Equilíbrio entre trabalho e vida pessoal:',
    phrase1: 'É fundamental para sua qualidade de vida',
    phrase2: 'Você está disposto a sacrificar por sucesso',
    dimension: 'values',
    category: 'Equilíbrio Vida-Trabalho'
  },
  {
    id: 'q23',
    text: 'Você se importa com:',
    phrase1: 'Impacto social e responsabilidade ambiental',
    phrase2: 'Resultados econômicos e eficiência',
    dimension: 'values',
    category: 'Responsabilidade Social'
  },
  {
    id: 'q24',
    text: 'Em relação a autoridade, você:',
    phrase1: 'Respeita hierarquia e segue diretrizes',
    phrase2: 'Questiona e busca entender o porquê',
    dimension: 'values',
    category: 'Autoridade e Independência'
  },
  {
    id: 'q25',
    text: 'Você valoriza mais:',
    phrase1: 'Trabalhar com pessoas que compartilham seus valores',
    phrase2: 'Trabalhar com pessoas competentes',
    dimension: 'values',
    category: 'Alinhamento de Valores'
  },
  {
    id: 'q26',
    text: 'Na carreira, você busca:',
    phrase1: 'Aprender continuamente e se desenvolver',
    phrase2: 'Consolidar conhecimento e ser especialista',
    dimension: 'values',
    category: 'Aprendizado Contínuo'
  },
  {
    id: 'q27',
    text: 'Você se sente realizado quando:',
    phrase1: 'Ajuda outras pessoas a crescer',
    phrase2: 'Atinge seus objetivos pessoais',
    dimension: 'values',
    category: 'Altruísmo vs Realização Pessoal'
  },
  {
    id: 'q28',
    text: 'Em relação a inovação, você:',
    phrase1: 'Gosta de experimentar e inovar',
    phrase2: 'Prefere métodos comprovados',
    dimension: 'values',
    category: 'Inovação'
  },
  {
    id: 'q29',
    text: 'Você valoriza mais:',
    phrase1: 'Trabalho independente e autônomo',
    phrase2: 'Trabalho colaborativo em equipe',
    dimension: 'values',
    category: 'Independência vs Colaboração'
  },
  {
    id: 'q30',
    text: 'Na carreira, você busca:',
    phrase1: 'Segurança no emprego e benefícios',
    phrase2: 'Oportunidades de empreendedorismo',
    dimension: 'values',
    category: 'Segurança vs Risco'
  },
  {
    id: 'q31',
    text: 'Você se importa com:',
    phrase1: 'Reputação e imagem profissional',
    phrase2: 'Autenticidade e ser você mesmo',
    dimension: 'values',
    category: 'Reputação vs Autenticidade'
  },
  {
    id: 'q32',
    text: 'Em relação a poder e influência, você:',
    phrase1: 'Deseja ter influência e poder de decisão',
    phrase2: 'Prefere contribuir sem necessidade de poder',
    dimension: 'values',
    category: 'Poder e Influência'
  },
  {
    id: 'q33',
    text: 'Você valoriza mais:',
    phrase1: 'Trabalho que oferece segurança financeira',
    phrase2: 'Trabalho que oferece satisfação pessoal',
    dimension: 'values',
    category: 'Segurança Financeira vs Satisfação'
  },
  {
    id: 'q34',
    text: 'Na carreira, você busca:',
    phrase1: 'Reconhecimento público e visibilidade',
    phrase2: 'Satisfação interna e realização pessoal',
    dimension: 'values',
    category: 'Reconhecimento Público'
  },
  {
    id: 'q35',
    text: 'Você se importa com:',
    phrase1: 'Manter tradições e estabilidade',
    phrase2: 'Abraçar mudanças e novas perspectivas',
    dimension: 'values',
    category: 'Tradição vs Inovação'
  },
  {
    id: 'q36',
    text: 'Em relação a competição, você:',
    phrase1: 'Gosta de competir e vencer',
    phrase2: 'Prefere cooperação e ganho mútuo',
    dimension: 'values',
    category: 'Competição vs Cooperação'
  },

  // PERSONALIDADE (Questões 37-53)
  {
    id: 'q37',
    text: 'Em situações sociais, você:',
    phrase1: 'Procura pessoas e se sente energizado',
    phrase2: 'Prefere observar ou estar em pequenos grupos',
    dimension: 'personality',
    category: 'Extroversão'
  },
  {
    id: 'q38',
    text: 'Você se descreve como:',
    phrase1: 'Otimista e vê o lado positivo',
    phrase2: 'Realista e atento aos riscos',
    dimension: 'personality',
    category: 'Otimismo'
  },
  {
    id: 'q39',
    text: 'Quando estressado, você:',
    phrase1: 'Mantém a calma e pensa racionalmente',
    phrase2: 'Sente emoções intensas e precisa processar',
    dimension: 'personality',
    category: 'Estabilidade Emocional'
  },
  {
    id: 'q40',
    text: 'Você se considera:',
    phrase1: 'Organizado e metódico',
    phrase2: 'Flexível e espontâneo',
    dimension: 'personality',
    category: 'Conscienciosidade'
  },
  {
    id: 'q41',
    text: 'Em relação a novas experiências, você:',
    phrase1: 'Busca novidade e variedade',
    phrase2: 'Prefere o familiar e conhecido',
    dimension: 'personality',
    category: 'Abertura para Experiências'
  },
  {
    id: 'q42',
    text: 'Você tende a ser:',
    phrase1: 'Confiante em suas habilidades',
    phrase2: 'Modesto e autoexigente',
    dimension: 'personality',
    category: 'Autoconfiança'
  },
  {
    id: 'q43',
    text: 'Com pessoas, você é:',
    phrase1: 'Caloroso e amigável',
    phrase2: 'Profissional e formal',
    dimension: 'personality',
    category: 'Amabilidade'
  },
  {
    id: 'q44',
    text: 'Você se descreve como:',
    phrase1: 'Aventureiro e gosta de risco',
    phrase2: 'Cauteloso e prefere segurança',
    dimension: 'personality',
    category: 'Propensão ao Risco'
  },
  {
    id: 'q45',
    text: 'Sua abordagem é mais:',
    phrase1: 'Lógica e analítica',
    phrase2: 'Intuitiva e emocional',
    dimension: 'personality',
    category: 'Lógica vs Intuição'
  },
  {
    id: 'q46',
    text: 'Você se sente:',
    phrase1: 'Motivado por desafios',
    phrase2: 'Motivado por segurança',
    dimension: 'personality',
    category: 'Motivação'
  },
  {
    id: 'q47',
    text: 'Você tende a:',
    phrase1: 'Agir primeiro e pensar depois',
    phrase2: 'Pensar primeiro e agir depois',
    dimension: 'personality',
    category: 'Impulsividade'
  },
  {
    id: 'q48',
    text: 'Com crítica, você:',
    phrase1: 'Leva para o lado pessoal',
    phrase2: 'Vê como feedback construtivo',
    dimension: 'personality',
    category: 'Sensibilidade'
  },
  {
    id: 'q49',
    text: 'Você se descreve como:',
    phrase1: 'Perfeccionista',
    phrase2: 'Satisfeito com "bom o suficiente"',
    dimension: 'personality',
    category: 'Perfeccionismo'
  },
  {
    id: 'q50',
    text: 'Em relação a planejamento, você:',
    phrase1: 'Gosta de planejar cada detalhe',
    phrase2: 'Prefere deixar as coisas fluírem',
    dimension: 'personality',
    category: 'Planejamento'
  },
  {
    id: 'q51',
    text: 'Você se sente mais:',
    phrase1: 'Energizado com atividades',
    phrase2: 'Energizado com descanso e reflexão',
    dimension: 'personality',
    category: 'Energia'
  },
  {
    id: 'q52',
    text: 'Você tende a ser:',
    phrase1: 'Assertivo e direto',
    phrase2: 'Diplomático e indireto',
    dimension: 'personality',
    category: 'Assertividade'
  },
  {
    id: 'q53',
    text: 'Em geral, você se considera:',
    phrase1: 'Ambicioso e focado em crescimento',
    phrase2: 'Satisfeito e focado em bem-estar',
    dimension: 'personality',
    category: 'Ambição'
  }
];

export const vocaSkillsProfiles: Record<string, { name: string; description: string; careers: string[]; recommendations: string[] }> = {
  'estrategista-inovador': {
    name: 'Estrategista Inovador',
    description: 'Você é um líder visionário que combina pensamento estratégico com criatividade. Busca constantemente novas formas de resolver problemas e está sempre buscando crescimento. Você é confiante, ambicioso e gosta de desafios.',
    careers: [
      'Empreendedor/Startup',
      'Consultor Estratégico',
      'Gerente de Inovação',
      'Diretor Executivo',
      'Analista de Negócios',
      'Gestor de Projetos Estratégicos'
    ],
    recommendations: [
      'Busque oportunidades de liderança e inovação',
      'Desenvolva habilidades de comunicação estratégica',
      'Cultive networking com outros líderes',
      'Invista em educação executiva',
      'Considere empreendedorismo ou consultoria'
    ]
  },
  'especialista-tecnico': {
    name: 'Especialista Técnico',
    description: 'Você é profundo, meticuloso e focado em excelência. Prefere aprofundar conhecimento em uma área específica e ser reconhecido como especialista. Você é confiável, organizado e orientado para qualidade.',
    careers: [
      'Engenheiro Sênior',
      'Arquiteto de Sistemas',
      'Pesquisador',
      'Especialista em Tecnologia',
      'Consultor Técnico',
      'Líder Técnico'
    ],
    recommendations: [
      'Aprofunde expertise em sua área de especialidade',
      'Busque certificações profissionais relevantes',
      'Participe de comunidades técnicas',
      'Desenvolva habilidades de mentoria',
      'Considere carreira de especialista ou arquiteto'
    ]
  },
  'lider-colaborativo': {
    name: 'Líder Colaborativo',
    description: 'Você é empático, comunicativo e focado em desenvolver pessoas. Busca criar ambientes de trabalho positivos e colaborativos. Você valoriza relacionamentos e o bem-estar da equipe.',
    careers: [
      'Gerente de Pessoas',
      'Líder de Equipe',
      'Gestor de Recursos Humanos',
      'Coach Executivo',
      'Facilitador Organizacional',
      'Diretor de Desenvolvimento'
    ],
    recommendations: [
      'Desenvolva habilidades de liderança e coaching',
      'Invista em inteligência emocional',
      'Busque formação em gestão de pessoas',
      'Cultive relacionamentos e redes',
      'Considere carreira em desenvolvimento organizacional'
    ]
  },
  'criativo-artistico': {
    name: 'Criativo Artístico',
    description: 'Você é imaginativo, expressivo e busca deixar sua marca única. Valoriza liberdade criativa e autenticidade. Você vê o mundo de forma diferente e gosta de explorar novas possibilidades.',
    careers: [
      'Designer',
      'Criativo Publicitário',
      'Produtor de Conteúdo',
      'Artista Gráfico',
      'Diretor de Arte',
      'Especialista em Experiência do Usuário'
    ],
    recommendations: [
      'Cultive sua criatividade através de projetos pessoais',
      'Desenvolva portfólio de trabalhos',
      'Busque oportunidades em agências criativas',
      'Invista em ferramentas e tecnologias criativas',
      'Considere freelancing ou empreendedorismo criativo'
    ]
  },
  'analista-pragmatico': {
    name: 'Analista Pragmático',
    description: 'Você é lógico, prático e focado em resultados. Prefere dados e fatos para tomar decisões. Você é eficiente, organizado e gosta de resolver problemas de forma sistemática.',
    careers: [
      'Analista de Dados',
      'Analista de Negócios',
      'Auditor',
      'Gestor de Operações',
      'Analista de Sistemas',
      'Especialista em Qualidade'
    ],
    recommendations: [
      'Aprofunde conhecimentos em análise de dados',
      'Desenvolva habilidades em ferramentas analíticas',
      'Busque certificações em gestão de processos',
      'Cultive pensamento crítico e resolução de problemas',
      'Considere carreira em consultoria ou análise'
    ]
  },
  'comunicador-influenciador': {
    name: 'Comunicador Influenciador',
    description: 'Você é extrovertido, persuasivo e gosta de influenciar pessoas. Você é bom em comunicação e networking. Busca visibilidade e reconhecimento público.',
    careers: [
      'Gerente de Marketing',
      'Especialista em Comunicação',
      'Vendedor Sênior',
      'Produtor de Conteúdo',
      'Relações Públicas',
      'Apresentador/Palestrante'
    ],
    recommendations: [
      'Desenvolva habilidades de oratória e apresentação',
      'Cultive presença em redes sociais e mídia',
      'Invista em marketing pessoal',
      'Busque oportunidades de visibilidade',
      'Considere carreira em comunicação ou vendas'
    ]
  },
  'humanista-social': {
    name: 'Humanista Social',
    description: 'Você é compassivo, preocupado com impacto social e desenvolvimento de pessoas. Busca fazer diferença no mundo. Você valoriza relacionamentos autênticos e bem-estar coletivo.',
    careers: [
      'Gestor Social',
      'Educador',
      'Psicólogo Organizacional',
      'Especialista em Responsabilidade Social',
      'Consultor de Desenvolvimento Humano',
      'Líder de Comunidade'
    ],
    recommendations: [
      'Busque trabalhos com impacto social',
      'Desenvolva habilidades em educação e coaching',
      'Invista em formação em desenvolvimento humano',
      'Cultive empatia e escuta ativa',
      'Considere carreira em organizações sociais ou educação'
    ]
  },
  'equilibrador-reflexivo': {
    name: 'Equilibrador Reflexivo',
    description: 'Você busca equilíbrio entre trabalho e vida pessoal. Você é reflexivo, ponderado e busca estabilidade. Você valoriza bem-estar e qualidade de vida.',
    careers: [
      'Gestor de Projetos',
      'Consultor de Bem-estar',
      'Especialista em Cultura Organizacional',
      'Facilitador de Mudanças',
      'Gestor de Recursos Humanos',
      'Especialista em Saúde Ocupacional'
    ],
    recommendations: [
      'Busque organizações com cultura saudável',
      'Desenvolva habilidades de gestão de tempo',
      'Invista em bem-estar pessoal e profissional',
      'Cultive equilíbrio vida-trabalho',
      'Considere carreira em bem-estar organizacional'
    ]
  }
};

/**
 * Calcula o perfil Talentview 3D baseado nas respostas
 */
export function calculateVocaSkillsProfile(answers: Record<string, number>): TalentviewResult {
  const competencies: Record<string, number> = {};
  const values: Record<string, number> = {};
  const personality: Record<string, number> = {};

  // Agrupa scores por dimensão
  vocaSkillsQuestions.forEach(q => {
    const score = answers[q.id] || 0;
    if (q.dimension === 'competencies') {
      competencies[q.category] = (competencies[q.category] || 0) + score;
    } else if (q.dimension === 'values') {
      values[q.category] = (values[q.category] || 0) + score;
    } else if (q.dimension === 'personality') {
      personality[q.category] = (personality[q.category] || 0) + score;
    }
  });

  // Normaliza scores
  const normalize = (obj: Record<string, number>) => {
    const max = Math.max(...Object.values(obj));
    return Object.fromEntries(
      Object.entries(obj).map(([k, v]) => [k, Math.round((v / max) * 100)])
    );
  };

  const normalizedCompetencies = normalize(competencies);
  const normalizedValues = normalize(values);
  const normalizedPersonality = normalize(personality);

  // Identifica top 3 em cada dimensão
  const getTop3 = (obj: Record<string, number>) => {
    return Object.entries(obj)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .map(([k]) => k);
  };

  const topCompetencies = getTop3(normalizedCompetencies);
  const topValues = getTop3(normalizedValues);
  const topPersonality = getTop3(normalizedPersonality);

  // Determina perfil baseado em padrões
  const profileKey = determineProfile(
    topCompetencies,
    topValues,
    topPersonality
  );

  const profile = vocaSkillsProfiles[profileKey] || vocaSkillsProfiles['equilibrador-reflexivo'];

  return {
    competencies: normalizedCompetencies,
    values: normalizedValues,
    personality: normalizedPersonality,
    topCompetencies,
    topValues,
    topPersonality,
    profile: profileKey,
    description: profile.description,
    careers: profile.careers,
    recommendations: profile.recommendations
  };
}

/**
 * Determina o perfil baseado nas dimensões principais
 */
function determineProfile(
  topCompetencies: string[],
  topValues: string[],
  topPersonality: string[]
): string {
  // Lógica para mapear combinações de top 3 para perfis
  const competencyScore = {
    'Liderança': 3,
    'Criatividade': 2,
    'Resolução de Problemas': 2,
    'Comunicação': 1
  };

  const valueScore = {
    'Significado e Propósito': 3,
    'Crescimento': 2,
    'Autonomia': 2,
    'Reconhecimento': 1
  };

  const personalityScore = {
    'Extroversão': 2,
    'Abertura para Experiências': 2,
    'Autoconfiança': 1,
    'Estabilidade Emocional': 1
  };

  let score = 0;
  topCompetencies.forEach(c => {
    score += competencyScore[c as keyof typeof competencyScore] || 0;
  });
  topValues.forEach(v => {
    score += valueScore[v as keyof typeof valueScore] || 0;
  });
  topPersonality.forEach(p => {
    score += personalityScore[p as keyof typeof personalityScore] || 0;
  });

  // Mapeia score para perfil
  if (score >= 12) return 'estrategista-inovador';
  if (score >= 10) return 'lider-colaborativo';
  if (score >= 8) return 'criativo-artistico';
  if (score >= 6) return 'comunicador-influenciador';
  if (score >= 4) return 'analista-pragmatico';
  if (score >= 2) return 'especialista-tecnico';
  if (score >= 1) return 'humanista-social';
  return 'equilibrador-reflexivo';
}
