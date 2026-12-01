import { useEffect, useState } from 'react';
import { CONTENT, PROFILE, type Language } from './data/portfolio';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WorkSection } from './components/WorkSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';

const LANGUAGE_STORAGE_KEY = 'portfolio-language';
const THEME_STORAGE_KEY = 'portfolio-theme';

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'en' || saved === 'es') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  // English is strictly the default language
  return 'en';
}

function getInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  // Minimalist light editorial theme by default
  return 'light';
}

export function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);

  const content = CONTENT[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = content.metaTitle;
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors
    }
  }, [language, content.metaTitle]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="min-h-[100dvh] bg-[#faf9f6] text-zinc-900 transition-colors duration-300 dark:bg-[#111113] dark:text-zinc-100">
      <Header
        profile={PROFILE}
        content={content}
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main>
        <Hero profile={PROFILE} content={content} />
        <WorkSection content={content} />
        <AboutSection profile={PROFILE} content={content} />
        <ExperienceSection content={content} />
      </main>

      <ContactSection profile={PROFILE} content={content} />
    </div>
  );
}

export default App;
