export function renderProblemSolution(): string {
  const comparisons = [
    {
      problemTitle: 'Tudo Depende do Dono (Centralização Exaustiva)',
      problemDesc: 'Você não consegue se ausentar da empresa porque a equipe trava sem sua supervisão, gerando sobrecarga e travando o crescimento.',
      solutionTitle: 'Liderança Autônoma & Delegação Clara',
      solutionDesc: 'Formação de líderes internos, mentoria executiva e papéis bem definidos para que sua equipe tome decisões seguras no dia a dia.'
    },
    {
      problemTitle: 'Conflitos Internos, Fofocas e Alto Turnover',
      problemDesc: 'Ruídos de comunicação entre setores, desmotivação e trocas constantes de funcionários que custam caro e desgastam o clima.',
      solutionTitle: 'Cultura Forte, Soft Skills & Engajamento',
      solutionDesc: 'Treinamentos comportamentais práticos, comunicação assertiva e mediação de conflitos para criar times unidos que vestem a camisa.'
    },
    {
      problemTitle: 'Atendimento Frio que Afasta Clientes e Pacientes',
      problemDesc: 'Você investe para atrair clientes ou pacientes, mas perde vendas e fidelização por falta de empatia, postura ou preparo na recepção.',
      solutionTitle: 'Atendimento Humanizado & Encantamento',
      solutionDesc: 'Capacitação focada em acolhimento, empatia e postura consultiva — ideal para empresas, clínicas, laboratórios, farmácias e hospitais.'
    },
    {
      problemTitle: 'Treinamentos Teóricos que Não Mudam a Rotina',
      problemDesc: 'Palestras genéricas que empolgam por um dia, mas na segunda-feira a equipe volta exatamente aos mesmos vícios antigos.',
      solutionTitle: 'Capacitação Prática & Educação Continuada',
      solutionDesc: 'Metodologia sob medida para a realidade do seu negócio, com cursos de líderes, workshops in-company e acompanhamento contínuo.'
    }
  ];

  return `
    <section class="py-16 lg:py-24 bg-surface-container-low relative" id="por-que-a-aide">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        <!-- Section Header -->
        <div class="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span class="inline-block px-3.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-sans text-xs font-bold uppercase tracking-widest mb-3">
            O Diagnóstico da Realidade
          </span>
          <h2 class="font-serif text-3xl sm:text-4xl lg:text-5xl text-on-surface font-bold mb-4">
            Por Que Tantas Empresas Travam Quando Tentam Crescer?
          </h2>
          <p class="font-body text-base sm:text-lg text-on-surface-variant">
            Na maioria das vezes, o gargalo não é falta de produto ou cliente — são líderes sem preparo e equipes desalinhadas. Veja como viramos esse jogo:
          </p>
        </div>

        <!-- Comparison Cards Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          ${comparisons.map(item => `
            <div class="rounded-3xl bg-surface-container-lowest p-6 sm:p-8 shadow-sm border border-outline-variant/30 flex flex-col justify-between hover:shadow-xl transition-all duration-300 group">
              
              <!-- Problem Side -->
              <div class="p-4 rounded-2xl bg-error/5 border border-error/15 mb-4">
                <div class="flex items-center gap-2 text-error font-sans text-xs font-bold uppercase tracking-wider mb-1.5">
                  <span class="material-symbols-outlined text-[18px]">cancel</span>
                  <span>O Gargalo Comum</span>
                </div>
                <h3 class="font-sans text-base font-bold text-on-surface mb-1">${item.problemTitle}</h3>
                <p class="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">${item.problemDesc}</p>
              </div>

              <!-- Solution Side -->
              <div class="p-4 rounded-2xl bg-primary-fixed/30 border border-primary/20">
                <div class="flex items-center gap-2 text-primary font-sans text-xs font-bold uppercase tracking-wider mb-1.5">
                  <span class="material-symbols-outlined text-[18px] text-primary">check_circle</span>
                  <span>Com a Metodologia Aidê</span>
                </div>
                <h4 class="font-sans text-base font-bold text-primary mb-1">${item.solutionTitle}</h4>
                <p class="font-body text-xs sm:text-sm text-on-surface leading-relaxed">${item.solutionDesc}</p>
              </div>

            </div>
          `).join('')}
        </div>

        <!-- Bottom CTA Box inside section -->
        <div class="mt-12 p-8 rounded-3xl bg-gradient-to-r from-tertiary via-primary to-primary-container text-on-primary shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h3 class="font-serif text-xl sm:text-2xl font-bold mb-1">Reconheceu algum desses cenários na sua empresa?</h3>
            <p class="font-body text-xs sm:text-sm text-on-primary-container">Vamos mapear os desafios da sua equipe e desenhar um plano prático de evolução.</p>
          </div>
          <a 
            href="#diagnostico" 
            class="px-8 py-4 rounded-xl bg-secondary-container text-on-secondary-container font-sans text-sm sm:text-base font-bold hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-all shadow-md shrink-0"
            data-nav
          >
            <span>Solicitar Diagnóstico Gratuito</span>
          </a>
        </div>

      </div>
    </section>
  `;
}
