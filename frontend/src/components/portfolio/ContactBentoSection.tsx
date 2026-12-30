'use client';

import React from 'react';
import { ArrowRight, Check, Copy, Mail, MapPin } from 'lucide-react';
import { GithubIcon } from '@/components/icons/BrandIcons';
import type { TranslationDictionary } from '@/core/i18n/translations';

interface ContactBentoSectionProps {
  t: TranslationDictionary;
  copiedEmail: boolean;
  onCopyEmail: () => void;
}

export const ContactBentoSection: React.FC<ContactBentoSectionProps> = ({
  t,
  copiedEmail,
  onCopyEmail,
}) => {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24">
      <div
        className="rounded-[14px] border overflow-hidden grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_340px]"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <h2
              id="contact-heading"
              className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight"
              style={{ color: 'var(--foreground)' }}
            >
              {t.contact.title}
            </h2>
            <p className="text-sm sm:text-base mt-2 max-w-[56ch]" style={{ color: 'var(--body)' }}>
              {t.contact.subtitle}
            </p>
          </div>

          <div
            className="flex items-center gap-2 font-mono-tech text-xs"
            style={{ color: 'var(--muted)' }}
          >
            <MapPin className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--accent-ink)' }} aria-hidden="true" />
            <span>
              {t.contact.locationLabel}: {t.contact.locationValue}
            </span>
          </div>
        </div>

        <div
          className="p-6 sm:p-8 border-t md:border-t-0 md:border-l flex flex-col justify-between gap-4"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--surface-recessed)',
          }}
        >
          <div>
            <span
              className="block font-mono-tech text-xs font-semibold uppercase tracking-wider"
              style={{ color: 'var(--muted)' }}
            >
              {t.contact.emailLabel}
            </span>
            <p
              translate="no"
              className="font-mono-tech text-sm font-semibold mt-1.5 break-all"
              style={{ color: 'var(--accent-ink)' }}
            >
              nguyenkhang1642@gmail.com
            </p>
          </div>

          <div className="space-y-2.5">
            <a
              href="mailto:nguyenkhang1642@gmail.com"
              className="precision-press min-h-[44px] w-full px-4 py-2.5 rounded-[8px] text-sm font-semibold flex items-center justify-between gap-2"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-fg)',
              }}
            >
              <span>{t.contact.sendEmail}</span>
              <Mail className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onCopyEmail}
              className="precision-press min-h-[44px] w-full px-4 py-2.5 rounded-[8px] border text-sm font-semibold flex items-center justify-between gap-2"
              style={{
                backgroundColor: 'var(--surface-elevated)',
                borderColor: 'var(--border-strong)',
                color: 'var(--foreground)',
              }}
            >
              <span aria-live="polite">
                {copiedEmail ? t.contact.copiedEmail : t.contact.copyEmail}
              </span>
              <span className="copy-icon-stack" aria-hidden="true">
                <span className="copy-icon-layer" data-visible={copiedEmail ? 'false' : 'true'}>
                  <Copy className="w-4 h-4" />
                </span>
                <span className="copy-icon-layer" data-visible={copiedEmail ? 'true' : 'false'}>
                  <Check className="w-4 h-4" style={{ color: 'var(--accent-ink)' }} />
                </span>
              </span>
            </button>

            <a
              href="https://github.com/khang1604"
              target="_blank"
              rel="noopener noreferrer"
              className="precision-trigger precision-press min-h-[44px] w-full px-4 py-2.5 rounded-[8px] border text-sm font-semibold flex items-center justify-between gap-2"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border-strong)',
                color: 'var(--foreground)',
              }}
            >
              <span className="inline-flex items-center gap-2">
                <GithubIcon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <span>{t.contact.githubLabel}</span>
              </span>
              <ArrowRight className="precision-arrow-right w-4 h-4 flex-shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
