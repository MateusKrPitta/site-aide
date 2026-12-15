import { SOLUTIONS_DATA } from '../data/services';

export function renderServicesGrid(): string {
  const coreSolutions = SOLUTIONS_DATA.filter(s => s.tier === 'core');
  const extraSolutions = SOLUTIONS_DATA.filter(s => s.tier === 'extra');

  return `
    <section class="py-16 lg:py-24 bg-surface relative" id="solucoes">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">

        <!-- =============================================================== -->
        <!-- CORE FOCUS: HUMAN DEVELOPMENT, LEADERS & TEAMS                  -->
        <!-- =============================================================== -->
        <div class="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span class="inline-block px-3.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-sans text-xs font-bold uppercase tracking-widest mb-3">
            Nossa Especialidade Principal
          </span>
          <h2 class="font-serif text-3xl sm:text-4xl lg:text-5xl text-on-surface font-bold mb-4">
            Desenvolvimento Humano, Liderança e Equipes
          </h2>
          <p class="font-body text-base sm:text-lg text-on-surface-variant">
            Atuamos no coração da sua empresa — nas pessoas e em quem lidera — com programas práticos adaptados à cultura do seu negócio ou instituição de saúde.
          </p>
        </div>

        <!-- 4 Core Solution Cards (2x2 Balanced Grid) -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          ${coreSolutions.map(item => {
            const isFeatured = item.isFeatured;
            return `
              <div class="p-6 sm:p-8 rounded-3xl transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between group hover:-translate-y-1 ${isFeatured ? 'bg-tertiary text-on-tertiary shadow-lg relative overflow-hidden' : 'bg-surface-container-lowest hover:bg-surface-container-low border border-outline-variant/30 hover:border-primary-container/40'}">
                
                ${isFeatured ? `
                  <div class="absolute -right-12 -bottom-12 w-48 h-48 bg-primary-container/30 rounded-full blur-2xl pointer-events-none"></div>
                ` : ''}

                <div class="relative z-10">
                  <div class="flex items-center justify-between mb-6">
                    <div class="w-12 h-12 rounded-2xl flex items-center justify-center ${isFeatured ? 'bg-surface/20 text-on-tertiary' : 'bg-primary-container/15 text-primary'}">
                      <span class="material-symbols-outlined text-[26px]">${item.icon}</span>
                    </div>
                    <span class="font-sans text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${isFeatured ? 'bg-secondary-container text-on-secondary-container' : 'bg-secondary-container/60 text-secondary'}">
                      ${item.pillarNumber}
                    </span>
                  </div>

                  <h3 class="font-sans text-xl sm:text-2xl font-bold mb-2.5 ${isFeatured ? 'text-on-tertiary' : 'text-on-surface group-hover:text-primary transition-colors'}">
                    ${item.title}
                  </h3>
                  <p class="font-body text-sm mb-6 leading-relaxed ${isFeatured ? 'text-on-tertiary-container' : 'text-on-surface-variant'}">
                    ${item.subtitle}
                  </p>

                  <ul class="space-y-2.5 font-body text-sm mb-8 ${isFeatured ? 'text-on-tertiary-container' : 'text-on-surface-variant'}">
                    ${item.deliverables.slice(0, 5).map(del => `
                      <li class="flex items-start gap-2.5">
                        <span class="material-symbols-outlined text-[18px] shrink-0 mt-0.5 ${isFeatured ? 'text-secondary-container' : 'text-primary'}">check_circle</span>
                        <span>${del}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>

                <div class="relative z-10 flex flex-col gap-2 mt-auto">
                  <button 
                    class="w-full py-3.5 rounded-xl font-sans text-sm sm:text-base font-bold transition-all flex items-center justify-center gap-2 shadow-sm ${isFeatured ? 'bg-secondary-container text-on-secondary-container hover:bg-secondary hover:text-on-secondary' : 'bg-primary-container text-on-primary hover:bg-primary'}"
                    data-select-solution="${item.id}"
                  >
                    <span>${item.ctaText}</span>
                    <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </button>
                  <a 
                    href="#solucoes-servicos" 
                    class="text-xs text-center font-semibold underline-offset-4 hover:underline ${isFeatured ? 'text-on-tertiary-container/90' : 'text-on-surface-variant hover:text-primary'}"
                    data-nav
                  >
                    Ver programa completo
                  </a>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- =============================================================== -->
        <!-- COMPLEMENTARY / EXTRA SERVICES BLOCK                            -->
        <!-- =============================================================== -->
        <div class="mt-16 lg:mt-20 p-6 sm:p-10 rounded-3xl bg-surface-container-low border border-outline-variant/30" id="servicos-extras">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 pb-6 border-b border-outline-variant/25">
            <div class="max-w-2xl">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-highest text-on-surface-variant font-sans text-[11px] font-bold uppercase tracking-widest mb-3">
                <span class="material-symbols-outlined text-[14px] text-primary">add_circle</span>
                <span>Soluções Complementares • Serviços Extras</span>
              </span>
              <h3 class="font-serif text-2xl sm:text-3xl text-on-surface font-bold">
                Apoio Extra para Acelerar Gestão e Presença Digital
              </h3>
              <p class="font-body text-sm sm:text-base text-on-surface-variant mt-2">
                Além do nosso foco em pessoas e liderança, também oferecemos soluções complementares sob demanda para empresas que desejam organizar o caixa e fortalecer sua marca no digital.
              </p>
            </div>
            <a 
              href="#solucoes-servicos" 
              class="inline-flex items-center gap-1.5 text-sm font-sans font-bold text-primary hover:underline shrink-0"
              data-nav
            >
              <span>Ver todos os detalhes</span>
              <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
            </a>
          </div>

          <!-- 3 Compact Extra Service Cards -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
            ${extraSolutions.map(extra => `
              <div class="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/25 hover:border-primary/40 transition-all shadow-sm hover:shadow-md flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between mb-4">
                    <div class="w-10 h-10 rounded-xl bg-secondary-container/70 text-primary flex items-center justify-center">
                      <span class="material-symbols-outlined text-[22px]">${extra.icon}</span>
                    </div>
                    <span class="font-sans text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant">
                      Serviço Extra
                    </span>
                  </div>
                  <h4 class="font-sans text-lg font-bold text-on-surface mb-2">
                    ${extra.title}
                  </h4>
                  <p class="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-4">
                    ${extra.subtitle}
                  </p>
                  <ul class="space-y-1.5 font-body text-xs text-on-surface-variant mb-6">
                    ${extra.deliverables.slice(0, 3).map(del => `
                      <li class="flex items-start gap-2">
                        <span class="material-symbols-outlined text-[15px] text-primary shrink-0 mt-0.5">check</span>
                        <span>${del}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>

                <button 
                  type="button"
                  class="w-full py-2.5 px-4 rounded-xl bg-surface-container hover:bg-primary-container hover:text-on-primary text-on-surface font-sans text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5"
                  data-select-solution="${extra.id}"
                >
                  <span>Incluir no Diagnóstico</span>
                  <span class="material-symbols-outlined text-[16px]">add</span>
                </button>
              </div>
            `).join('')}
          </div>
        </div>

      </div>
    </section>
  `;
}

export function initServicesEvents(): void {
  document.querySelectorAll('[data-select-solution]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const target = e.currentTarget as HTMLElement;
      const solutionId = target.getAttribute('data-select-solution') || '';

      const pillButtons = document.querySelectorAll<HTMLElement>('.solution-pill-btn');
      pillButtons.forEach(pill => {
        if (pill.getAttribute('data-solution-id') === solutionId) {
          pill.classList.add('bg-primary-container', 'text-on-primary', 'border-primary');
          pill.classList.remove('bg-surface-container', 'text-on-surface');
          pill.querySelectorAll('span').forEach(s => {
            s.classList.remove('text-on-surface', 'text-on-surface-variant');
            s.classList.add('text-on-primary');
          });
        }
      });

      const diag = document.getElementById('diagnostico');
      if (diag) {
        diag.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}
