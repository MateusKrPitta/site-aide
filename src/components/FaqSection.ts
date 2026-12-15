export function renderFaqSection(): string {
  const faqs = [
    {
      q: 'Minha empresa é pequena, média ou do agronegócio. O desenvolvimento de líderes e equipes funciona para nós?',
      a: 'Sim! Nossa metodologia foi desenhada justamente para empresas reais — de comércios, clínicas e propriedades rurais até redes maiores — que precisam de uma equipe mais comprometida, comunicativa e autônoma, sem burocracia nem teorias distantes da prática.'
    },
    {
      q: 'Qual a diferença entre os programas de DHO/Liderança e os Serviços Extras da Aidê?',
      a: 'Nosso foco principal é o Desenvolvimento Humano e Organizacional: formação de líderes, qualificação de equipes, atendimento humanizado para empresas e clínicas, mentorias e palestras. Os Serviços Extras (Finanças & Vendas, Marketing Digital e Sites) são soluções complementares que oferecemos quando o cliente também precisa estruturar sua gestão comercial ou presença digital com a mesma confiança.'
    },
    {
      q: 'Os treinamentos e palestras são padronizados ou adaptados à realidade da minha equipe?',
      a: '100% adaptados. Antes de qualquer curso, workshop in-company ou palestra, fazemos uma escuta ativa com a liderança para entender a cultura, os gargalos de comunicação e as metas da empresa — garantindo aplicação imediata no dia a dia.'
    },
    {
      q: 'Vocês têm experiência específica com clínicas, consultórios, farmácias e hospitais?',
      a: 'Sim. Temos uma trilha dedicada para a área da saúde focada em atendimento humanizado, empatia, recepção e agendamento eficiente, segurança do paciente, gestão de conflitos e mentoria para médicos, coordenadores e gestores.'
    },
    {
      q: 'O atendimento da Aidê é presencial ou online?',
      a: 'Atuamos nos dois formatos: temos sede em Nova Andradina - MS para treinamentos presenciais, imersões in-company e atendimento regional, e também conduzimos mentorias, cursos e consultorias ao vivo online para empresas e líderes de todo o Brasil.'
    },
    {
      q: 'Como funciona o primeiro contato após eu solicitar o diagnóstico?',
      a: 'Após preencher o formulário, nossa equipe analisa o seu cenário e retorna em até 24h úteis (ou na hora via WhatsApp em horário comercial) para agendar uma conversa inicial gratuita e sem compromisso.'
    }
  ];

  return `
    <section class="py-16 lg:py-24 bg-surface-container-lowest relative" id="faq">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12">
        
        <!-- Section Header -->
        <div class="text-center mb-12 lg:mb-16">
          <span class="inline-block px-3.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-sans text-xs font-bold uppercase tracking-widest mb-3">
            Dúvidas Frequentes
          </span>
          <h2 class="font-serif text-3xl sm:text-4xl text-on-surface font-bold mb-3">
            Perguntas Comuns sobre Nossa Atuação
          </h2>
          <p class="font-body text-sm sm:text-base text-on-surface-variant">
            Clareza total sobre como desenvolvemos líderes, equipes e soluções sob medida para o seu negócio.
          </p>
        </div>

        <!-- FAQ Accordion -->
        <div class="space-y-4" id="faq-accordion">
          ${faqs.map((f, i) => `
            <div class="faq-item rounded-2xl bg-surface-container-low border border-outline-variant/30 overflow-hidden transition-all duration-200">
              <button 
                type="button" 
                class="faq-question-btn w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-sans text-base sm:text-lg font-bold text-on-surface hover:text-primary transition-colors"
                data-faq-index="${i}"
              >
                <span>${f.q}</span>
                <span class="faq-icon material-symbols-outlined text-primary text-[24px] shrink-0 transition-transform duration-300">
                  expand_more
                </span>
              </button>
              <div class="faq-answer hidden px-5 sm:px-6 pb-6 pt-1 font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed border-t border-outline-variant/15">
                ${f.a}
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Still have questions box -->
        <div class="mt-10 p-6 rounded-2xl bg-surface-container flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left border border-outline-variant/30">
          <div>
            <h4 class="font-sans text-base font-bold text-on-surface">Ainda tem alguma dúvida específica sobre sua equipe?</h4>
            <p class="font-body text-xs text-on-surface-variant">Converse diretamente com a nossa equipe pelo WhatsApp.</p>
          </div>
          <a 
            href="https://wa.me/5567996763435?text=Olá,%20tenho%20uma%20dúvida%20sobre%20os%20programas%20de%20desenvolvimento%20de%20líderes%20e%20equipes%20da%20Aidê!" 
            target="_blank" 
            rel="noopener" 
            class="px-5 py-2.5 rounded-xl bg-primary-container text-on-primary font-sans text-xs sm:text-sm font-bold hover:bg-primary transition-all flex items-center gap-2 shrink-0 shadow-sm"
          >
            <span class="material-symbols-outlined text-[18px]">chat</span>
            <span>Tirar Dúvida no WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  `;
}

export function initFaqEvents(): void {
  document.querySelectorAll('.faq-question-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const target = e.currentTarget as HTMLElement;
      const item = target.closest('.faq-item');
      const answer = item?.querySelector('.faq-answer');
      const icon = item?.querySelector('.faq-icon');

      const isHidden = answer?.classList.contains('hidden');

      document.querySelectorAll('.faq-answer').forEach(ans => ans.classList.add('hidden'));
      document.querySelectorAll('.faq-icon').forEach(ic => (ic as HTMLElement).style.transform = 'rotate(0deg)');

      if (isHidden) {
        answer?.classList.remove('hidden');
        if (icon) (icon as HTMLElement).style.transform = 'rotate(180deg)';
      }
    });
  });
}
