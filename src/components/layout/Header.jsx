import { useEffect, useRef, useState } from 'react'
import { Sun, Moon, Globe, Menu, X, ChevronDown, Check } from 'lucide-react'
import { sections, profile } from '../../data/profile'
import Monogram from '../../assets/icons/Monogram'
import { usePreferences } from '../../contexts/Preferences'
import { useActiveSection } from '../../hooks/useActiveSection'

export default function Header() {
  const { theme, setTheme, lang, setLang, t } = usePreferences()
  const [open, setOpen] = useState(null)
  const active = useActiveSection()
  const header = useRef(null)
  const menu = useRef(null)
  const language = useRef(null)
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  useEffect(() => {
    if (!open) return
    if (open === 'menu') header.current.querySelector('nav a')?.focus({ preventScroll: true })
    function dismiss(event) {
      if (!header.current.contains(event.target)) setOpen(null)
    }
    function escape(event) {
      if (event.key === 'Escape') {
        setOpen(null)
        const toggle = open === 'menu' ? menu : language
        toggle.current.focus()
      }
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return (
    <header className="site-header" ref={header}>
      <a href="#inicio" className="skip-link">
        {t.skip}
      </a>
      <div className="shell flex h-full items-center justify-between">
        <a href="#inicio" aria-label={profile.name + ' — ' + t.nav[0]} onClick={() => setOpen(null)}>
          <Monogram />
        </a>
        <nav id="primary-nav" aria-label={t.navigation} className={open === 'menu' ? 'is-open' : ''}>
          {sections.map((id, i) => (
            <a
              href={'#' + id}
              key={id}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(null)}
            >
              {t.nav[i]}
            </a>
          ))}
        </nav>
        <div className="flex items-center header-tools">
          <button
            className="icon-button"
            aria-label={t[nextTheme]}
            title={t[nextTheme]}
            onClick={() => {
              setOpen(null)
              setTheme(nextTheme)
            }}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={19} />}
          </button>
          <span className="separator" />
          <div className="relative">
            <button
              className="language flex items-center gap-2"
              aria-label={lang.toUpperCase() + ' — ' + t.language}
              aria-expanded={open === 'lang'}
              ref={language}
              onClick={() => setOpen(open === 'lang' ? null : 'lang')}
            >
              <Globe size={18} />
              {lang.toUpperCase()}
              <ChevronDown size={14} />
            </button>
            {open === 'lang' && (
              <div className="language-list">
                {['pt', 'en'].map((code) => (
                  <button
                    key={code}
                    lang={code}
                    aria-pressed={lang === code}
                    onClick={() => {
                      setLang(code)
                      setOpen(null)
                      language.current.focus()
                    }}
                  >
                    {code === 'pt' ? 'Português' : 'English'}
                    {lang === code && <Check size={16} />}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            ref={menu}
            className="icon-button menu-trigger"
            aria-label={open === 'menu' ? t.close : t.menu}
            aria-expanded={open === 'menu'}
            aria-controls="primary-nav"
            onClick={() => setOpen(open === 'menu' ? null : 'menu')}
          >
            {open === 'menu' ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
