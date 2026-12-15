import { SolutionArea } from '../types';
import imgQualificacao from '../assets/images/services/qualificacao-lideres.jpg';
import imgSaude from '../assets/images/services/saude-clinicas.jpg';
import imgMentorias from '../assets/images/services/mentorias.jpg';
import imgPalestras from '../assets/images/services/palestras-e-cursos.jpg';
import imgFinancas from '../assets/images/services/gestao-financeira-vendas.jpg';
import imgMarketing from '../assets/images/services/marketing-digital.jpg';
import imgSites from '../assets/images/services/sites-e-lojas.jpg';

export const SOLUTIONS_DATA: SolutionArea[] = [
  // =========================================================================
  // FOCO PRINCIPAL: DESENVOLVIMENTO HUMANO, LIDERANÇA & EQUIPES (DHO)
  // =========================================================================
  {
    id: 'qualificacao-de-lideres',
    pillarNumber: 'Pilar 01 • DHO',
    tier: 'core',
    isFeatured: true,
    title: 'Qualificação de Líderes e Equipes',
    subtitle: 'Desenvolvimento comportamental, comunicação assertiva, coesão interna e cultura de resultados.',
    description: 'Acreditamos que empresas fortes nascem de pessoas preparadas e equipes coesas. Nossa qualificação desenvolve competências comportamentais (soft skills), comunicação eficaz, liderança prática e resolução de conflitos — elevando produtividade, engajamento e retenção de talentos.',
    icon: 'groups',
    category: 'Desenvolvimento Humano',
    imageUrl: imgQualificacao,
    deliverables: [
      'Desenvolvimento intensivo de Soft Skills e inteligência emocional',
      'Comunicação assertiva e alinhamento entre setores',
      'Fortalecimento do trabalho em equipe e cultura de pertencimento',
      'Mediação e resolução prática de conflitos internos',
      'Redução de turnover e melhoria do clima organizacional',
      'Integração estruturada de novos colaboradores',
      'Análise comportamental e grafologia aplicada à gestão'
    ],
    ctaText: 'Fortalecer Minha Equipe',
    whatsappMessage: 'Olá! Gostaria de uma proposta para Qualificação de Líderes e Equipes (DHO) com a Aidê Soluções.',
    deliverableCards: [
      { icon: 'record_voice_over', title: 'Comunicação Eficaz', description: 'Elimine ruídos internos e alinhe expectativas claras de entrega.' },
      { icon: 'diversity_3', title: 'Trabalho em Equipe', description: 'Transforme grupos dispersos em times unidos e de alta performance.' },
      { icon: 'handshake', title: 'Resolução de Conflitos', description: 'Ferramentas práticas para transformar desgastes em colaboração.' },
      { icon: 'sentiment_satisfied', title: 'Clima & Retenção', description: 'Ambiente saudável que engaja talentos e reduz a rotatividade.' }
    ],
    metrics: [
      { value: '-65%', label: 'Redução de Turnover' },
      { value: '+92%', label: 'Engajamento Interno' },
      { value: '100%', label: 'Prático e Dinâmico' }
    ]
  },
  {
    id: 'saude-clinicas-hospitais',
    pillarNumber: 'Pilar 02 • Saúde',
    tier: 'core',
    title: 'DHO & Atendimento Humanizado para Clínicas e Hospitais',
    subtitle: 'Empatia, acolhimento, segurança do paciente e mentoria para equipes e gestores da área da saúde.',
    description: 'Capacitações comportamentais e educação continuada desenhadas para a realidade de clínicas, consultórios, laboratórios, farmácias e hospitais. Unimos atendimento humanizado, recepção eficiente, comunicação clínica assertiva e liderança para gestores de saúde.',
    icon: 'medical_services',
    category: 'Saúde & Clínicas',
    imageUrl: imgSaude,
    deliverables: [
      'Educação continuada e capacitações comportamentais para a saúde',
      'Atendimento humanizado, acolhimento e empatia com pacientes',
      'Comunicação assertiva, segurança do paciente e fidelização',
      'Gerenciamento de conflitos e situações críticas na recepção',
      'Venda consultiva e postura ética no atendimento em saúde',
      'Recepção e agendamento eficiente com foco em relacionamento',
      'Mentoria de liderança para diretores, médicos e coordenadores'
    ],
    ctaText: 'Capacitar Equipe de Saúde',
    whatsappMessage: 'Olá! Gostaria de agendar uma conversa sobre treinamentos em Atendimento Humanizado e Gestão para Clínicas/Hospitais com a Aidê Soluções.',
    deliverableCards: [
      { icon: 'favorite', title: 'Atendimento Humanizado', description: 'Acolhimento de excelência e sensibilidade em toda a jornada do paciente.' },
      { icon: 'verified_user', title: 'Segurança & Comunicação', description: 'Prevenção de ruídos, clareza nos processos e confiança clínica.' },
      { icon: 'crisis_alert', title: 'Gestão de Conflitos', description: 'Postura emocional e mediação ética em situações de alta pressão.' },
      { icon: 'local_hospital', title: 'Mentoria para Gestores', description: 'Liderança executiva para clínicas, laboratórios, farmácias e hospitais.' }
    ],
    metrics: [
      { value: '+98%', label: 'Satisfação de Pacientes' },
      { value: '-45%', label: 'Queda em Faltas/No-Show' },
      { value: '100%', label: 'Foco Humanizado' }
    ]
  },
  {
    id: 'mentorias',
    pillarNumber: 'Pilar 03 • Liderança 1:1',
    tier: 'core',
    title: 'Mentorias Executivas & de Liderança',
    subtitle: 'Acompanhamento individualizado com Magali Aidê para empresários, sucessores e líderes.',
    description: 'Nossas mentorias são conduzidas de forma confidencial e personalizada para identificar seus desafios reais de gestão, acelerar a tomada de decisão e desenvolver uma liderança segura, autônoma e sustentável — no âmbito profissional e pessoal.',
    icon: 'psychology',
    category: 'Desenvolvimento Humano',
    imageUrl: imgMentorias,
    deliverables: [
      'Orientação individualizada (1:1) e acompanhamento contínuo',
      'Diagnóstico personalizado de perfil de liderança e metas',
      'Aceleração de carreira executiva e preparação de sucessores',
      'Mentoria exclusiva para liderança feminina e autonomia',
      'Apoio estratégico para empresários saírem do operacional',
      'Equilíbrio entre gestão empresarial e evolução pessoal',
      'Plano de ação prático com acompanhamento periódico'
    ],
    ctaText: 'Solicitar Mentoria 1:1',
    whatsappMessage: 'Olá! Gostaria de saber mais sobre a Mentoria Executiva e de Liderança com a Magali Aidê.',
    deliverableCards: [
      { icon: 'person_pin', title: 'Abordagem Sob Medida', description: 'Mapeamento das suas fortalezas e pontos de evolução com suporte direto.' },
      { icon: 'auto_graph', title: 'Liderança & Sucessão', description: 'Decisões mais firmes, delegação eficaz e governança no dia a dia.' },
      { icon: 'woman', title: 'Liderança Feminina', description: 'Programa voltado a mulheres em posições de gestão e empreendedorismo.' },
      { icon: 'emoji_objects', title: 'Direcionamento Prático', description: 'Ferramentas aplicáveis imediatamente à rotina da sua empresa.' }
    ],
    metrics: [
      { value: '+94%', label: 'Evolução de Metas' },
      { value: '100%', label: 'Confidencialidade' },
      { value: '1:1', label: 'Acompanhamento Direto' }
    ]
  },
  {
    id: 'palestras-e-cursos',
    pillarNumber: 'Pilar 04 • Formação',
    tier: 'core',
    title: 'Cursos de Líderes & Palestras Corporativas',
    subtitle: 'Formações de longa duração para gestores, workshops in-company e palestras sob medida.',
    description: 'Nosso curso de longa duração capacita gestores e lideranças em habilidades estratégicas, tomada de decisão e gestão de pessoas. Também realizamos workshops in-company e palestras personalizadas para convenções, encontros corporativos e eventos de equipe.',
    icon: 'co_present',
    category: 'Desenvolvimento Humano',
    imageUrl: imgPalestras,
    deliverables: [
      'Curso de longa duração para líderes, gerentes e supervisores',
      'Workshops in-company customizados para a cultura da empresa',
      'Palestras corporativas sobre liderança, metas e trabalho em equipe',
      'Aprimoramento em tomada de decisão e resolução de problemas',
      'Formações práticas para sucessores e diretores',
      'Dinâmicas participativas com aplicação imediata na rotina',
      'Formatos presenciais em todo o MS/Brasil e ao vivo online'
    ],
    ctaText: 'Solicitar Curso ou Palestra',
    whatsappMessage: 'Olá! Gostaria de mais informações e proposta para Cursos de Líderes ou Palestras Corporativas da Aidê Soluções.',
    deliverableCards: [
      { icon: 'school', title: 'Curso de Líderes', description: 'Formação contínua focada em gestão de pessoas e tomada de decisão.' },
      { icon: 'mic', title: 'Palestras Sob Medida', description: 'Conteúdo adaptado à realidade da sua equipe para convenções e eventos.' },
      { icon: 'psychology_alt', title: 'Resolução de Desafios', description: 'Metodologias dinâmicas para destravar gargalos do dia a dia.' },
      { icon: 'groups_2', title: 'Workshops In-Company', description: 'Imersões práticas dentro da sua empresa com foco em resultados.' }
    ],
    metrics: [
      { value: '+5.000', label: 'Pessoas Capacitadas' },
      { value: '98%', label: 'Aprovação dos Alunos' },
      { value: '10+ Anos', label: 'Experiência em Palco' }
    ]
  },

  // =========================================================================
  // SERVIÇOS EXTRAS / COMPLEMENTARES: GESTÃO, MARKETING & DIGITAL
  // =========================================================================
  {
    id: 'gestao-financeira-vendas',
    pillarNumber: 'Serviço Extra 01',
    tier: 'extra',
    title: 'Consultoria Financeira & Vendas',
    subtitle: 'Organização de caixa, margem de contribuição e estruturação comercial consultiva.',
    description: 'Para empresas que, além de desenvolver suas equipes, precisam organizar o financeiro e profissionalizar o comercial. Estruturamos fluxo de caixa, DRE gerencial, separação PF/PJ e treinamentos de vendas consultivas para aumentar a conversão.',
    icon: 'account_balance',
    category: 'Serviços Extras',
    imageUrl: imgFinancas,
    deliverables: [
      'Controle financeiro prático para pequenos e médios negócios',
      'Fluxo de caixa gerencial e previsibilidade de lucro',
      'Separação rigorosa de patrimônio PF e PJ',
      'Treinamento de vendas consultivas e atendimento comercial',
      'Superação de objeções e processos de fechamento',
      'Estruturação de metas e acompanhamento comercial'
    ],
    ctaText: 'Solicitar Consultoria Extra',
    whatsappMessage: 'Olá! Gostaria de saber mais sobre o serviço complementar de Consultoria Financeira & Vendas da Aidê Soluções.',
    deliverableCards: [
      { icon: 'insights', title: 'DRE & Lucro Real', description: 'Clareza exata sobre custos e margem de contribuição do negócio.' },
      { icon: 'savings', title: 'Controle de Caixa', description: 'Organização semanal para eliminar desperdícios e dar segurança.' },
      { icon: 'trending_up', title: 'Vendas Consultivas', description: 'Equipe preparada para atender melhor e fechar com mais margem.' }
    ],
    metrics: [
      { value: '+38%', label: 'Aumento no Ticket' },
      { value: '100%', label: 'Clareza de Caixa' },
      { value: '3.2x', label: 'Mais Previsibilidade' }
    ]
  },
  {
    id: 'marketing-digital',
    pillarNumber: 'Serviço Extra 02',
    tier: 'extra',
    title: 'Marketing Digital & Posicionamento',
    subtitle: 'Identidade visual, planejamento estratégico e gestão de redes para fortalecer sua marca.',
    description: 'Serviço complementar para empresas que desejam alinhar sua imagem externa à excelência construída internamente. Cuidamos do planejamento estratégico, identidade visual, gestão de mídias sociais e produção de conteúdo institucional.',
    icon: 'campaign',
    category: 'Serviços Extras',
    imageUrl: imgMarketing,
    deliverables: [
      'Planejamento e direcionamento estratégico de marca',
      'Gestão profissional de mídias sociais',
      'Desenvolvimento de logotipos e identidade visual completa',
      'Cartão digital interativo com links diretos',
      'Criação de vídeos institucionais e comerciais'
    ],
    ctaText: 'Solicitar Marketing Extra',
    whatsappMessage: 'Olá! Gostaria de saber mais sobre o serviço complementar de Marketing Digital e Posicionamento da Aidê Soluções.',
    deliverableCards: [
      { icon: 'explore', title: 'Posicionamento Claro', description: 'Comunicação alinhada à autoridade real da sua empresa.' },
      { icon: 'forum', title: 'Gestão de Redes', description: 'Presença constante e profissional para gerar confiança.' },
      { icon: 'palette', title: 'Identidade Visual', description: 'Marca memorável com manual visual e materiais padronizados.' },
      { icon: 'videocam', title: 'Vídeos Institucionais', description: 'Conteúdo em vídeo que humaniza e valoriza seu negócio.' }
    ],
    metrics: [
      { value: '+1.5M', label: 'Visualizações Geradas' },
      { value: '88%', label: 'Taxa de Retenção' },
      { value: '4.9/5', label: 'Avaliação de Clientes' }
    ]
  },
  {
    id: 'sites-e-lojas',
    pillarNumber: 'Serviço Extra 03',
    tier: 'extra',
    title: 'Desenvolvimento de Sites & Lojas',
    subtitle: 'Sites institucionais modernos, portfólios e lojas virtuais integrados ao WhatsApp.',
    description: 'Solução complementar em presença web para empresas que precisam de um site institucional elegante, rápido e responsivo que transmita credibilidade imediata e facilite o contato comercial.',
    icon: 'devices',
    category: 'Serviços Extras',
    imageUrl: imgSites,
    deliverables: [
      'Sites institucionais modernos e responsivos',
      'Lojas virtuais e catálogos profissionais',
      'Formulários integrados ao WhatsApp e e-mail',
      'Design exclusivo alinhado à identidade da sua marca',
      'Estrutura otimizada para celulares e Google (SEO)'
    ],
    ctaText: 'Solicitar Site Extra',
    whatsappMessage: 'Olá! Gostaria de solicitar um orçamento para o serviço complementar de Criação de Site / Loja Virtual da Aidê Soluções.',
    deliverableCards: [
      { icon: 'web', title: 'Sites Institucionais', description: 'Páginas rápidas e elegantes que elevam a autoridade da empresa.' },
      { icon: 'storefront', title: 'Lojas & Catálogos', description: 'Apresentação profissional dos seus serviços e produtos 24h.' },
      { icon: 'mail', title: 'Captação Integrada', description: 'Contato facilitado direto no WhatsApp comercial da sua equipe.' }
    ],
    metrics: [
      { value: '< 1.2s', label: 'Carregamento Ágil' },
      { value: '100%', label: 'Mobile Responsivo' },
      { value: 'Top SEO', label: 'Pronto para o Google' }
    ]
  }
];
