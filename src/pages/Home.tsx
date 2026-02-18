import { Link } from 'react-router-dom';
import { FileText, Building2, FileEdit, Bell, CheckCircle, Check } from 'lucide-react';

export function Home() {
  return (
    <>
      {/* Hero - fundo branco, headline + CTA + imagem */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-10">
          <div className="relative flex-1 min-w-0">
            <div className="absolute -left-2 -top-2 sm:-left-4 sm:-top-4 w-20 h-20 sm:w-24 sm:h-24 bg-[var(--color-turquesa)]/20 rounded-2xl -z-10" />
            <Link to="/" className="inline-block mb-4 sm:mb-6">
              <img src="/logo.png" alt="321 Emprego" className="h-9 sm:h-10 w-auto" />
            </Link>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Encontre as melhores{' '}
              <span className="text-[var(--color-turquesa)]">oportunidades de emprego</span>
            </h1>
            <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-600 max-w-xl">
              Currículo grátis em 3 minutos pelo WhatsApp. Conexão automática com vagas. Contratações em 48h. Simples e 100% digital.
            </p>
            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link
                to="/candidatos"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 sm:py-4 rounded-xl text-base font-semibold text-white bg-[var(--color-turquesa)] hover:bg-[#00a89a] transition-colors shadow-md min-h-[48px]"
              >
                Encontrar emprego
              </Link>
              <Link
                to="/buscar"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 sm:py-4 rounded-xl text-base font-semibold text-white bg-[var(--color-laranja)] hover:bg-[#e07a52] transition-colors shadow-md min-h-[48px]"
              >
                Encontrar talentos
              </Link>
            </div>
          </div>
          <div className="flex-1 flex justify-center md:justify-end min-w-0">
            <img
              src="/interview-animate.svg"
              alt="Ilustração de oportunidades de emprego"
              className="w-full max-w-sm h-56 sm:h-72 md:h-96 object-contain flex-shrink-0"
            />
          </div>
        </div>
      </section>

      {/* Barra escura + 3 cards */}
      <section className="bg-[var(--color-azul-escuro)] py-8 sm:py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-white text-base sm:text-lg font-medium mb-6 sm:mb-8">Faça já o seu cadastro</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <Link
              to="/candidatos"
              className="bg-white rounded-2xl p-5 sm:p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow block min-h-[44px]"
            >
              <h3 className="text-[var(--color-turquesa)] font-bold text-lg">CANDIDATO</h3>
              <p className="mt-2 text-gray-600 text-sm">Cadastre seu currículo agora pelo WhatsApp.</p>
            </Link>
            <Link
              to="/buscar"
              className="bg-white rounded-2xl p-5 sm:p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow block min-h-[44px]"
            >
              <h3 className="text-[var(--color-laranja)] font-bold text-lg">EMPRESA</h3>
              <p className="mt-2 text-gray-600 text-sm">Contrate aqui candidatos pré-selecionados.</p>
            </Link>
            <a
              href="#como-funciona"
              className="bg-white rounded-2xl p-5 sm:p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow block min-h-[44px]"
            >
              <h3 className="text-[var(--color-azul-escuro)] font-bold text-lg">COMO FUNCIONA</h3>
              <p className="mt-2 text-gray-600 text-sm">Processo em 3 passos. Rápido e simples.</p>
            </a>
          </div>
        </div>
      </section>

      {/* Portais - 2 cards grandes */}
      <section className="bg-white py-10 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 text-center">
            Em busca de algo específico? Selecione um dos nossos portais.
          </h2>
          <p className="mt-3 text-gray-600 text-center max-w-2xl mx-auto text-sm sm:text-base">
            O 321 Emprego oferece soluções para quem busca emprego e para empresas que precisam contratar.
          </p>
          <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <Link
              to="/candidatos"
              className="rounded-2xl p-6 sm:p-8 bg-[var(--color-turquesa)] text-white shadow-lg hover:shadow-xl transition-shadow flex flex-col min-h-[44px]"
            >
              <div className="mb-4 flex justify-center">
                <FileText className="w-12 h-12 text-white" strokeWidth={1.5} aria-hidden />
              </div>
              <h3 className="text-xl font-bold">Portal do Candidato</h3>
              <ul className="mt-4 space-y-2 text-white/90 text-sm">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 flex-shrink-0 text-white" strokeWidth={2} aria-hidden />
                  Cadastro de currículo pelo WhatsApp
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 flex-shrink-0 text-white" strokeWidth={2} aria-hidden />
                  Vagas compatíveis com seu perfil
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 flex-shrink-0 text-white" strokeWidth={2} aria-hidden />
                  E muito mais
                </li>
              </ul>
              <span className="mt-6 inline-flex items-center justify-center w-full py-3 rounded-xl bg-white text-[var(--color-turquesa)] font-semibold">
                ACESSAR
              </span>
            </Link>
            <Link
              to="/buscar"
              className="rounded-2xl p-6 sm:p-8 bg-[var(--color-laranja)] text-white shadow-lg hover:shadow-xl transition-shadow flex flex-col min-h-[44px]"
            >
              <div className="mb-4 flex justify-center">
                <Building2 className="w-12 h-12 text-white" strokeWidth={1.5} aria-hidden />
              </div>
              <h3 className="text-xl font-bold">Portal da Empresa</h3>
              <ul className="mt-4 space-y-2 text-white/90 text-sm">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 flex-shrink-0 text-white" strokeWidth={2} aria-hidden />
                  Busca de candidatos por perfil
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 flex-shrink-0 text-white" strokeWidth={2} aria-hidden />
                  Contratação em até 48 horas
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 flex-shrink-0 text-white" strokeWidth={2} aria-hidden />
                  E muito mais
                </li>
              </ul>
              <span className="mt-6 inline-flex items-center justify-center w-full py-3 rounded-xl bg-white text-[var(--color-laranja)] font-semibold">
                ACESSAR
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Números / Prova social */}
      <section className="bg-[var(--color-turquesa)] py-10 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center text-white">
            <div>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold">1.200+</p>
              <p className="mt-1 text-xs sm:text-sm text-white/90">Candidatos cadastrados</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold">45+</p>
              <p className="mt-1 text-xs sm:text-sm text-white/90">Empresas parceiras</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold">87</p>
              <p className="mt-1 text-xs sm:text-sm text-white/90">Contratações realizadas</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold">92%</p>
              <p className="mt-1 text-xs sm:text-sm text-white/90">Satisfação das empresas</p>
            </div>
          </div>
        </div>
      </section>

      {/* Como funciona - fundo azul escuro */}
      <section id="como-funciona" className="bg-[var(--color-azul-escuro)] py-10 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white text-center">
            Veja como é fácil encontrar emprego
          </h2>
          <p className="mt-3 text-white/80 text-center max-w-2xl mx-auto text-sm sm:text-base">
            Faça seu cadastro pelo WhatsApp e receba vagas compatíveis com seu perfil.
          </p>
          <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="rounded-2xl border border-white/20 p-6 text-center text-white">
              <div className="mb-4 flex justify-center">
                <FileEdit className="w-10 h-10 text-white" strokeWidth={1.5} aria-hidden />
              </div>
              <h3 className="font-semibold text-lg">Crie seu currículo</h3>
              <p className="mt-2 text-sm text-white/80">Pelo WhatsApp em 3 minutos. Totalmente gratuito.</p>
            </div>
            <div className="rounded-2xl border border-white/20 p-6 text-center text-white">
              <div className="mb-4 flex justify-center">
                <Bell className="w-10 h-10 text-white" strokeWidth={1.5} aria-hidden />
              </div>
              <h3 className="font-semibold text-lg">Receba vagas</h3>
              <p className="mt-2 text-sm text-white/80">Nossa IA conecta você com oportunidades compatíveis.</p>
            </div>
            <div className="rounded-2xl border border-white/20 p-6 text-center text-white">
              <div className="mb-4 flex justify-center">
                <CheckCircle className="w-10 h-10 text-white" strokeWidth={1.5} aria-hidden />
              </div>
              <h3 className="font-semibold text-lg">Seja contratado</h3>
              <p className="mt-2 text-sm text-white/80">Contato direto com empresas. Até 48 horas.</p>
            </div>
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/candidatos"
              className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-[var(--color-azul-escuro)] bg-white hover:bg-gray-100 transition-colors shadow-md min-h-[48px]"
            >
              Fazer cadastro
            </Link>
          </div>
        </div>
      </section>

      {/* Sobre - fundo verde água, card branco */}
      <section className="bg-[var(--color-verde-agua)] py-10 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center gap-8 md:gap-10">
          <div className="flex-1 bg-white rounded-2xl p-6 sm:p-8 shadow-lg border-2 border-white/50 min-w-0">
            <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-azul-escuro)]">A 321 Emprego</h2>
            <p className="mt-4 text-gray-600 leading-relaxed text-sm sm:text-base">
              Conectamos talentos e empresas de forma rápida e simples pelo WhatsApp. Sem plataformas complicadas: 
              o candidato cria o currículo em 3 minutos e recebe vagas em tempo real. As empresas encontram 
              perfis compatíveis e contratam em até 48 horas.
            </p>
            <Link
              to="/candidatos"
              className="mt-6 inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-[var(--color-azul-escuro)] bg-[var(--color-cinza)]/30 border-2 border-[var(--color-azul-escuro)]/20 hover:bg-[var(--color-cinza)]/50 transition-colors min-h-[48px]"
            >
              Fazer cadastro
            </Link>
          </div>
          <div className="flex-1 flex justify-center flex-shrink-0">
            <img
              src="/teamwork-high-five-animate.svg"
              alt="Conectando talentos e empresas"
              className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full object-cover flex-shrink-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
