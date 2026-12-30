'use client';

import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Download, ExternalLink, Layers, Lock, X } from 'lucide-react';
import { GithubIcon } from '@/components/icons/BrandIcons';
import type { Language, TranslationDictionary } from '@/core/i18n/translations';
import type { ProjectItem } from '@/data/projects';

interface ProjectInspectorSheetProps {
  project: ProjectItem | null;
  language: Language;
  t: TranslationDictionary;
  onClose: () => void;
}

export const ProjectInspectorSheet: React.FC<ProjectInspectorSheetProps> = ({
  project,
  language,
  t,
  onClose,
}) => {
  const isOpen = project !== null;
  const [renderedProject, setRenderedProject] = useState<ProjectItem | null>(project);
  if (project && project !== renderedProject) {
    setRenderedProject(project);
  }

  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!renderedProject) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end dossier-sheet"
      data-open={isOpen ? 'true' : 'false'}
      aria-hidden={!isOpen}
      inert={!isOpen || undefined}
    >
      <div
        className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs dossier-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dossier-title"
        className="relative z-10 w-full max-w-xl h-full overflow-y-auto border-l dossier-panel flex flex-col justify-between"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border-strong)',
          color: 'var(--foreground)',
        }}
      >
        <div>
          <div
            className="px-6 py-4 flex items-center justify-between gap-4 border-b"
            style={{
              backgroundColor: 'var(--surface-recessed)',
              borderColor: 'var(--border)',
              color: 'var(--foreground)',
            }}
          >
            <div className="flex items-center gap-3">
              <span
                className="font-mono-tech text-xs font-semibold px-2.5 py-1 rounded-[6px]"
                style={{
                  backgroundColor: 'var(--surface-elevated)',
                  color: 'var(--accent-ink)',
                }}
              >
                {renderedProject.code}
              </span>
              <span
                className="font-mono-tech text-xs uppercase tracking-wider"
                style={{ color: 'var(--muted)' }}
              >
                {renderedProject.category}
              </span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={t.projects.close}
              className="precision-press min-h-[44px] min-w-[44px] rounded-[8px] border flex items-center justify-center"
              style={{
                backgroundColor: 'var(--surface-elevated)',
                borderColor: 'var(--border-strong)',
                color: 'var(--foreground)',
              }}
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <h3
                id="dossier-title"
                className="font-display text-2xl sm:text-3xl font-bold"
                style={{ color: 'var(--foreground)' }}
              >
                {renderedProject.title}
              </h3>

              <div
                className="mt-3 px-3.5 py-2.5 rounded-[10px] border font-mono-tech text-xs sm:text-sm"
                style={{
                  backgroundColor: 'var(--surface-elevated)',
                  borderColor: 'var(--border)',
                  color: 'var(--accent-ink)',
                }}
              >
                {renderedProject.metrics[language]}
              </div>
            </div>

            <div className="space-y-2">
              <h4
                className="font-display text-sm font-bold uppercase tracking-wide flex items-center gap-2"
                style={{ color: 'var(--foreground)' }}
              >
                <Layers className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--accent-ink)' }} aria-hidden="true" />
                <span>{t.projects.architectureTitle}</span>
              </h4>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--body)' }}>
                {renderedProject.architecture[language]}
              </p>
            </div>

            <div className="space-y-2.5">
              <h4
                className="font-display text-sm font-bold uppercase tracking-wide flex items-center gap-2"
                style={{ color: 'var(--foreground)' }}
              >
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--accent-ink)' }} aria-hidden="true" />
                <span>{t.projects.featuresTitle}</span>
              </h4>
              <ul className="space-y-2.5">
                {renderedProject.keyPoints.map((point, idx) => (
                  <li
                    key={idx}
                    className="text-sm leading-relaxed flex items-start gap-2.5"
                    style={{ color: 'var(--body)' }}
                  >
                    <span
                      className="font-mono-tech text-xs font-semibold mt-0.5 flex-shrink-0"
                      style={{ color: 'var(--accent-ink)' }}
                    >
                      0{idx + 1}
                    </span>
                    <span>{point[language]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
              {renderedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono-tech text-xs px-2.5 py-1 rounded-[6px] border"
                  style={{
                    backgroundColor: 'var(--surface-elevated)',
                    borderColor: 'var(--border)',
                    color: 'var(--body)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div
          className="px-6 py-4 border-t flex flex-wrap items-center justify-end gap-3"
          style={{
            backgroundColor: 'var(--surface-recessed)',
            borderColor: 'var(--border)',
          }}
        >
          {renderedProject.isPrivate && (
            <span
              className="mr-auto font-mono-tech text-xs flex items-center gap-1.5"
              style={{ color: 'var(--muted)' }}
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.projects.privateRepo}</span>
            </span>
          )}

          {renderedProject.githubUrl && (
            <a
              href={renderedProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="precision-press min-h-[44px] px-4 py-2 rounded-[8px] border text-sm font-semibold inline-flex items-center gap-2"
              style={{
                backgroundColor: 'var(--surface-elevated)',
                borderColor: 'var(--border-strong)',
                color: 'var(--foreground)',
              }}
            >
              <GithubIcon className="w-4 h-4" aria-hidden="true" />
              <span>{t.projects.sourceCode}</span>
            </a>
          )}

          {renderedProject.downloadUrl && (
            <a
              href={renderedProject.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="precision-press min-h-[44px] px-4 py-2 rounded-[8px] border text-sm font-semibold inline-flex items-center gap-2"
              style={{
                backgroundColor: 'var(--surface-elevated)',
                borderColor: 'var(--border-strong)',
                color: 'var(--foreground)',
              }}
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>{t.projects.download}</span>
            </a>
          )}

          {renderedProject.demoUrl && (
            <a
              href={renderedProject.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="precision-press min-h-[44px] px-4 py-2 rounded-[8px] text-sm font-semibold inline-flex items-center gap-2"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-fg)',
              }}
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              <span>{t.projects.liveDemo}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
