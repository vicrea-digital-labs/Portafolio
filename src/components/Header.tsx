import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type { Language, LocaleContent, PortfolioProfile } from '../data/portfolio';

interface HeaderProps {
  profile: PortfolioProfile;
  content: LocaleContent;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Header({
  profile,
  content,
  language,
  onLanguageChange,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#work', label: content.nav.work },
    { href: '#about', label: content.nav.about },
    { href: '#experience', label: content.nav.experience },
    { href: '#contact', label: content.nav.contact },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-900/10 bg-[#faf9f6]/88 backdrop-blur-md transition-colors duration-300 dark:border-zinc-100/10 dark:bg-[#111113]/88">
      <div className="mx-auto flex h-[72px] max-w-[1160px] items-center justify-between gap-2 px-4 sm:px-8 lg:px-12">
        {/* Brand Wordmark */}
        <a
          href="#top"
          className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 text-zinc-900 transition-opacity hover:opacity-85 sm:gap-2.5 dark:text-zinc-100"
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-zinc-900/15 bg-white font-mono text-xs font-medium tracking-tight text-zinc-900 transition-colors group-hover:border-[#9a7b3e]/60 dark:border-zinc-100/15 dark:bg-[#18181b] dark:text-zinc-100 dark:group-hover:border-[#d4b46a]/60">
            {profile.monogram}
          </span>
          <span className="flex items-baseline gap-1.5 whitespace-nowrap">
            <span className="text-sm font-semibold tracking-[0.06em]">
              {profile.name}
            </span>
            <span className="hidden font-mono text-[10px] tracking-[0.14em] text-[#9a7b3e] uppercase sm:inline dark:text-[#d4b46a]">
              {profile.subname}
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center rounded-lg px-3.5 text-sm text-zinc-600 transition-colors duration-200 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Utility Controls: EN/ES Toggle + Light/Dark Toggle + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Language Switcher (English Default) */}
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-lg border border-zinc-900/12 bg-white p-0.5 dark:border-zinc-100/12 dark:bg-[#18181b]"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
              className={`min-h-[36px] min-w-[34px] cursor-pointer rounded-md px-2 font-mono text-xs font-medium tracking-wide transition-colors duration-200 sm:min-h-[38px] sm:min-w-[40px] sm:px-2.5 ${
                language === 'en'
                  ? 'bg-zinc-900 text-[#faf9f6] dark:bg-zinc-100 dark:text-zinc-950'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('es')}
              aria-pressed={language === 'es'}
              className={`min-h-[36px] min-w-[34px] cursor-pointer rounded-md px-2 font-mono text-xs font-medium tracking-wide transition-colors duration-200 sm:min-h-[38px] sm:min-w-[40px] sm:px-2.5 ${
                language === 'es'
                  ? 'bg-zinc-900 text-[#faf9f6] dark:bg-zinc-100 dark:text-zinc-950'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              ES
            </button>
          </div>

          {/* Theme Switcher */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'light'
                ? content.nav.switchThemeToDark
                : content.nav.switchThemeToLight
            }
            title={
              theme === 'light'
                ? content.nav.switchThemeToDark
                : content.nav.switchThemeToLight
            }
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-zinc-900/12 bg-white text-zinc-700 transition-all duration-200 hover:border-zinc-900/25 hover:text-zinc-900 active:scale-[0.97] dark:border-zinc-100/12 dark:bg-[#18181b] dark:text-zinc-300 dark:hover:border-zinc-100/25 dark:hover:text-zinc-100"
          >
            {theme === 'light' ? (
              <Moon className="h-[17px] w-[17px]" strokeWidth={1.75} />
            ) : (
              <Sun className="h-[17px] w-[17px]" strokeWidth={1.75} />
            )}
          </button>

          {/* Labeled Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-900/12 bg-white px-3 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-900/25 dark:border-zinc-100/12 dark:bg-[#18181b] dark:text-zinc-200 dark:hover:border-zinc-100/25 md:hidden"
          >
            {mobileMenuOpen ? (
              <>
                <X className="h-4 w-4" strokeWidth={1.75} />
                <span>{content.nav.menuClose}</span>
              </>
            ) : (
              <>
                <Menu className="h-4 w-4" strokeWidth={1.75} />
                <span>{content.nav.menuOpen}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-zinc-900/10 bg-[#faf9f6] px-5 py-4 dark:border-zinc-100/10 dark:bg-[#111113] md:hidden"
        >
          <ul className="flex flex-col divide-y divide-zinc-900/8 dark:divide-zinc-100/8">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="flex min-h-[48px] items-center justify-between text-base font-medium text-zinc-800 transition-colors hover:text-[#9a7b3e] dark:text-zinc-200 dark:hover:text-[#d4b46a]"
                >
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
