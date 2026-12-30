'use client';

import React, { useState } from 'react';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import type { Language, TranslationDictionary } from '@/core/i18n/translations';
import type { Theme } from '@/core/theme/ThemeContext';

interface PrecisionHeaderProps {
  t: TranslationDictionary;
  language: Language;
  theme: Theme;
  onToggleLanguage: () => void;
  onToggleTheme: () => void;
}

export const PrecisionHeader: React.FC<PrecisionHeaderProps> = ({
  t,
  language,
  theme,
  onToggleLanguage,
  onToggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#projects', label: t.nav.projects },
    { href: '#coursework', label: t.nav.coursework },
    { href: '#skills', label: t.nav.skills },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'var(--header-bg)',
        color: 'var(--foreground)',
        borderColor: 'var(--border)',
      }}
    >
      <a
        href="#main-content"
        className="fixed top-2 left-2 z-50 px-4 py-2 rounded-[8px] text-sm font-semibold -translate-y-24 opacity-0 pointer-events-none focus:translate-y-0 focus:opacity-100 focus:pointer-events-auto transition-transform"
        style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
      >
        {t.nav.skipToContent}
      </a>

      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        <a
          href="#top"
          className="flex items-center gap-2.5 min-h-[44px] min-w-0 rounded-[8px] hover:opacity-85 transition-opacity"
        >
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: 'var(--accent)' }}
          />
          <span translate="no" className="font-mono-tech text-xs sm:text-sm font-semibold whitespace-nowrap">
            nguyenkhang.is-a.dev
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-5 text-sm font-medium">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-2 hover:opacity-80 transition-opacity whitespace-nowrap"
              style={{ color: 'var(--body)' }}
            >
              {item.label}
            </a>
          ))}

          <div
            className="flex items-center gap-2 pl-4 border-l"
            style={{ borderColor: 'var(--border)' }}
          >
            <button
              type="button"
              onClick={onToggleLanguage}
              title={t.nav.langSwitch}
              aria-label={t.nav.langSwitch}
              className="precision-press min-h-[40px] px-3 rounded-[8px] border font-mono-tech text-xs font-semibold flex items-center gap-1.5"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border-strong)',
                color: 'var(--foreground)',
              }}
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{language === 'vi' ? 'EN' : 'VI'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              title={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
              aria-label={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
              className="precision-press min-h-[40px] min-w-[40px] px-2.5 rounded-[8px] border flex items-center justify-center"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border-strong)',
                color: 'var(--foreground)',
              }}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        <div className="flex md:hidden items-center gap-1.5 flex-shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            title={t.nav.langSwitch}
            aria-label={t.nav.langSwitch}
            className="precision-press min-h-[44px] min-w-[44px] px-2.5 rounded-[8px] border font-mono-tech text-xs font-semibold flex items-center justify-center gap-1"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--foreground)',
            }}
          >
            <Globe className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{language === 'vi' ? 'EN' : 'VI'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            title={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
            aria-label={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
            className="precision-press min-h-[44px] min-w-[44px] rounded-[8px] border flex items-center justify-center"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--foreground)',
            }}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="precision-press min-h-[44px] min-w-[44px] rounded-[8px] border flex items-center justify-center"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--foreground)',
            }}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <nav
        aria-label="Mobile navigation"
        aria-hidden={!mobileMenuOpen}
        data-open={mobileMenuOpen ? 'true' : 'false'}
        className="md:hidden precision-mobile-drawer"
      >
        <div className="precision-mobile-drawer-inner">
          <div
            className="precision-mobile-drawer-content border-t px-4 py-3 space-y-1"
            style={{
              backgroundColor: 'var(--surface-recessed)',
              borderColor: 'var(--border)',
            }}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                tabIndex={mobileMenuOpen ? undefined : -1}
                onClick={() => setMobileMenuOpen(false)}
                className="precision-row block min-h-[44px] px-3 py-2.5 rounded-[8px] text-sm font-medium transition-colors"
                style={{ color: 'var(--foreground)' }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
};
