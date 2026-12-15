import magaliPalestrasImg from '../assets/images/magali-palestras.jpg';

export function renderKeynotesBanner(): string {
  return `
    <section class="py-12 lg:py-20 bg-surface relative overflow-hidden" id="palestras">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div class="rounded-3xl bg-gradient-to-r from-primary via-tertiary to-primary-container text-on-primary p-6 sm:p-10 lg:p-14 shadow-2xl relative overflow-hidden">
          
          <!-- Subtle Pattern Backdrop -->
          <div class="absolute -right-20 -top-20 w-96 h-96 rounded-full bg-secondary-fixed/15 blur-3xl pointer-events-none"></div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
            <div class="lg:col-span-7">
              <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface/20 text-on-primary text-xs uppercase font-sans font-bold tracking-wider mb-5">
                <span class="material-symbols-outlined text-[16px]">co_present</span>
                <span>Imersões In-Company &amp; Eventos</span>
              </div>

              <h2 class="font-serif text-2xl sm:text-3xl lg:text-4xl text-on-primary mb-5 leading-tight font-bold">
                Leve Magali Aidê para Transformar o Clima e a Postura da Sua Equipe
              </h2>

              <p class="font-body text-sm sm:text-base text-on-primary-container mb-4 leading-relaxed">
                Além das mentorias e programas contínuos de DHO, realizamos <strong>workshops in-company, cursos para líderes e palestras sob medida</strong> para convenções empresariais, semanas internas e encontros de equipes.
              </p>

              <p class="font-body text-sm text-on-primary-container/90 mb-7 leading-relaxed">
                Cada encontro é construído a partir dos desafios reais da sua empresa — abordando liderança prática, comunicação assertiva, atendimento humanizado, trabalho em equipe e superação de metas.
              </p>

              <div class="flex flex-wrap items-center gap-4">
                <a 
                  href="https://wa.me/5567996763435?text=Olá,%20Magali!%20Gostaria%20de%20consultar%20datas%20e%20formatos%20para%20um%20treinamento%20ou%20palestra%20in-company%20na%20minha%20empresa." 
                  target="_blank" 
                  rel="noopener" 
                  class="px-6 sm:px-7 py-3.5 rounded-xl bg-secondary-container text-on-secondary-container font-sans text-sm sm:text-base font-bold hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-all shadow-lg flex items-center gap-2"
                >
                  <span>Consultar Datas &amp; Temas Sob Medida</span>
                  <span class="material-symbols-outlined text-[20px]">calendar_today</span>
                </a>
                
                <span class="text-xs sm:text-sm text-on-primary-container/85 flex items-center gap-1.5 font-medium">
                  <span class="material-symbols-outlined text-[18px]">verified</span>
                  Presencial e Online
                </span>
              </div>
            </div>

            <!-- Keynote Visual -->
            <div class="lg:col-span-5 flex justify-center">
              <div class="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl bg-surface/10 p-3 backdrop-blur-md border border-white/20">
                <img 
                  src="${magaliPalestrasImg}" 
                  alt="Palestras e Imersões Magali Aidê" 
                  class="w-full h-[380px] sm:h-[420px] rounded-2xl object-cover object-top"
                />
                <div class="p-4 bg-surface text-on-surface rounded-2xl mt-3 shadow-sm flex items-center justify-between">
                  <div>
                    <h3 class="font-sans text-sm sm:text-base font-bold text-primary">Workshops &amp; Palestras</h3>
                    <p class="font-body text-xs text-on-surface-variant">Liderança, Equipes &amp; Atendimento Humanizado</p>
                  </div>
                  <span class="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-sans font-bold text-xs">In-Company</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
