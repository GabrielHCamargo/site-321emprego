import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Instagram, Menu, X } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

const WHATSAPP_LINK = 'https://wa.me/5521994447379';

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = (
    <>
      <Link
        to="/candidatos"
        onClick={() => setMenuOpen(false)}
        className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-[var(--color-turquesa)] hover:bg-[#00a89a] transition-colors shadow-sm"
      >
        Portal do Candidato
      </Link>
      <Link
        to="/buscar"
        onClick={() => setMenuOpen(false)}
        className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-[var(--color-laranja)] hover:bg-[#e07a52] transition-colors shadow-sm"
      >
        Portal da Empresa
      </Link>
    </>
  );

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          {/* Esquerda: logo + dois portais (desktop) */}
          <div className="flex items-center gap-6 md:gap-8">
            <Link to="/" className="flex-shrink-0" aria-label="321 Emprego - Início" onClick={() => setMenuOpen(false)}>
              <img src="/logo.png" alt="321 Emprego" className="h-8 sm:h-9 w-auto" />
            </Link>
            <nav className="hidden md:flex items-center gap-3">
              {navLinks}
            </nav>
          </div>

          {/* Direita: Início (desktop) ou botão hambúrguer (mobile) */}
          <div className="flex items-center gap-4">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="hidden md:inline text-[var(--color-azul-escuro)] text-sm hover:text-[var(--color-turquesa)] transition-colors"
            >
              Início
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden p-2 -m-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-[var(--color-azul-escuro)] hover:text-[var(--color-turquesa)] transition-colors rounded-lg hover:bg-gray-100"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Menu sanduíche (mobile): painel abaixo do header */}
        {menuOpen && (
          <div className="md:hidden absolute left-0 right-0 top-full bg-white border-b border-gray-200 shadow-lg">
            <nav className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-2">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 rounded-lg text-sm font-medium text-[var(--color-azul-escuro)] hover:bg-gray-100"
              >
                Início
              </Link>
              <Link
                to="/candidatos"
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 rounded-lg text-sm font-semibold text-white bg-[var(--color-turquesa)] hover:bg-[#00a89a] text-center"
              >
                Portal do Candidato
              </Link>
              <Link
                to="/buscar"
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 rounded-lg text-sm font-semibold text-white bg-[var(--color-laranja)] hover:bg-[#e07a52] text-center"
              >
                Portal da Empresa
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer - azul escuro como na referência */}
      <footer className="bg-[var(--color-azul-escuro)] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-8">
            <div>
              <Link to="/" className="text-lg font-bold text-white">
                321 Emprego
              </Link>
              <p className="mt-2 text-sm text-white/80">Conectando talentos e empresas pelo WhatsApp.</p>
              <p className="mt-1 text-sm text-white/70">Encontre seu próximo emprego em 3 minutos.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">Menu</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><Link to="/candidatos" className="hover:text-white transition-colors block py-1">Portal do Candidato</Link></li>
                <li><Link to="/buscar" className="hover:text-white transition-colors block py-1">Portal da Empresa</Link></li>
                <li><Link to="/" className="hover:text-white transition-colors block py-1">Como funciona</Link></li>
                <li><Link to="/termos" className="hover:text-white transition-colors block py-1">Termos e Privacidade</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">Contato</h4>
              <ul className="space-y-1 text-sm text-white/80 break-words">
                <li><a href="mailto:contato@321emprego.com.br" className="hover:text-white transition-colors">contato@321emprego.com.br</a></li>
                <li><a href="https://wa.me/5521994447379" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">(21) 99444-7379</a></li>
                <li>Teresópolis, RJ</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">Siga-nos</h4>
              <div className="flex gap-4 mt-1">
                <a href="https://www.instagram.com/321emprego" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors p-2 -m-2 min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label="Instagram">
                  <Instagram className="w-6 h-6" strokeWidth={1.5} />
                </a>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors p-2 -m-2 min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label="WhatsApp">
                  <WhatsAppIcon className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
          <div className="mt-8 md:mt-10 pt-6 border-t border-white/20 text-center text-xs sm:text-sm text-white/60 px-2">
            © 2026 321 Emprego. Todos os direitos reservados. <Link to="/termos" className="hover:text-white/80 transition-colors underline">Termos e Privacidade</Link>.
          </div>
        </div>
      </footer>
    </div>
  );
}
