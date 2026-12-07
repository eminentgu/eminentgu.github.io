import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { slidesHref } from './slides';

export type Language = 'en' | 'zh';
const key = 'portfolio-language';
function initialLanguage(): Language {
  const explicit = new URLSearchParams(location.search).get('lang');
  if (explicit === 'zh' || explicit === 'en') return explicit;
  try {
    const saved = localStorage.getItem(key);
    if (saved === 'zh' || saved === 'en') return saved;
  } catch { /* Storage is optional. */ }
  return navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en';
}
const Context = createContext<{ lang: Language; change: (next: Language) => void } | null>(null);
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState(initialLanguage);
  function change(next: Language) {
    const url = new URL(location.href);
    url.searchParams.set('lang', next);
    history.replaceState(null, '', url);
    try { localStorage.setItem(key, next); } catch { /* The URL still works. */ }
    setLang(next);
  }
  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = lang === 'zh' ? '顾翔 | 研究与个人主页' : 'Xiang Gu | Research & Personal Homepage';
    const sync = () => setLang(initialLanguage());
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, [lang]);
  return <Context.Provider value={{lang, change}}>{children}</Context.Provider>;
}
export function useLocale() {
  const { lang, change } = useContext(Context)!;
  return { lang, change, t: (en: string, zh: string) => lang === 'zh' ? zh : en,
    slidePath: lang === 'zh' ? slidesHref.replace('index.html','zh.html') : slidesHref };
}
export function LanguageSwitch() {
  const { lang, change } = useLocale();
  return <button className="language-switch" type="button" lang={lang === 'zh' ? 'en' : 'zh-CN'}
    onClick={() => change(lang === 'zh' ? 'en' : 'zh')}>{lang === 'zh' ? 'English' : '中文'}</button>;
}
