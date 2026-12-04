import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Terminal, Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const LABELS = {
  pt: {
    sobre: 'Sobre Mim',
    projetos: 'Projetos',
    experiencias: 'Experiências',
    contato: 'Contato',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
  },
  en: {
    sobre: 'About Me',
    projetos: 'Projects',
    experiencias: 'Experience',
    contato: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
};

export default function Navbar() {
  const { lang, setLang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const t = LABELS[lang];

  const navItems = [
    { to: '/', label: t.sobre, end: true },
    { to: '/projetos', label: t.projetos },
    { to: '/experiencias', label: t.experiencias },
    { to: '/contato', label: t.contato },
  ];

  const linkClass = ({ isActive }) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-stage-surface text-pride-mint border border-pride-mint/40'
        : 'text-gray-300 hover:text-white hover:bg-stage-surface/60'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-stage-bg/90 backdrop-blur-md border-b border-stage-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Marca */}
        <NavLink
          to="/"
          onClick={() => setMenuOpen(false)}
          className="inline-flex items-center gap-2 text-white font-extrabold tracking-tight text-lg"
        >
          <span className="p-1.5 rounded-lg bg-stage-surface border border-stage-border text-pride-mint">
            <Terminal className="w-4 h-4" />
          </span>
          <span>Tui.dev</span>
        </NavLink>

        {/* Navegação Desktop + Seletor de Idioma */}
        <div className="hidden md:flex items-center gap-2">
          <nav className="flex items-center gap-1 mr-2" aria-label="Navegação principal">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div
            className="inline-flex items-center bg-stage-surface border border-stage-border rounded-full p-1"
            role="group"
            aria-label="Idioma"
          >
            <Globe className="w-3.5 h-3.5 text-gray-400 ml-2 mr-1" />
            <button
              type="button"
              onClick={() => setLang('pt')}
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold transition-all ${
                lang === 'pt'
                  ? 'bg-pride-mint text-stage-bg'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              PT-BR
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold transition-all ${
                lang === 'en'
                  ? 'bg-pride-mint text-stage-bg'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              EN-US
            </button>
          </div>
        </div>

        {/* Botão Mobile */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? t.closeMenu : t.openMenu}
          className="md:hidden p-2 rounded-lg bg-stage-surface border border-stage-border text-gray-200 hover:text-white"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Menu Mobile */}
      {menuOpen && (
        <div className="md:hidden border-t border-stage-border bg-stage-bg px-4 py-4 space-y-3">
          <nav className="flex flex-col gap-1" aria-label="Navegação mobile">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className={linkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-2 border-t border-stage-border flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs text-gray-400">
              <Globe className="w-3.5 h-3.5 text-pride-mint" />
              <span>{lang === 'pt' ? 'Idioma' : 'Language'}</span>
            </span>

            <div className="inline-flex items-center bg-stage-surface border border-stage-border rounded-full p-1">
              <button
                type="button"
                onClick={() => setLang('pt')}
                className={`px-2.5 py-0.5 rounded-full text-xs font-semibold transition-all ${
                  lang === 'pt'
                    ? 'bg-pride-mint text-stage-bg'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                PT-BR
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-0.5 rounded-full text-xs font-semibold transition-all ${
                  lang === 'en'
                    ? 'bg-pride-mint text-stage-bg'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                EN-US
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}