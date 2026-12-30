'use client';

import React from 'react';
import { ArrowRight, Download, ExternalLink, Lock } from 'lucide-react';
import { GithubIcon } from '@/components/icons/BrandIcons';
import type { Language, TranslationDictionary } from '@/core/i18n/translations';
import type { ProjectItem } from '@/data/projects';

interface ProjectBentoSectionProps {
  id: string;
  title: string;
  subtitle: string;
  countLabel: string;
  projects: ProjectItem[];
  language: Language;
  t: TranslationDictionary;
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectBentoSection: React.FC<ProjectBentoSectionProps> = ({
  id,
  title,
  subtitle,
  countLabel,
  projects,
  language,
  t,
  onSelectProject,
}) => {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="space-y-6 scroll-mt-24">
      <div
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b"
        style={{ borderColor: 'var(--border)' }}
      >
        <div>
          <h2
            id={`${id}-heading`}
            className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight"
            style={{ color: 'var(--foreground)' }}
          >
            {title}
          </h2>
          <p className="text-sm mt-1.5 max-w-[56ch]" style={{ color: 'var(--muted)' }}>
            {subtitle}
          </p>
        </div>

        <span
          className="font-mono-tech text-xs font-semibold flex-shrink-0"
          style={{ color: 'var(--accent-ink)' }}
        >
          {countLabel}
        </span>
      </div>

      <div className="space-y-4">
        {projects.map((project) => (
          <article
            key={project.id}
            className="rounded-[14px] border overflow-hidden grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_240px]"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
            }}
          >
            <div className="p-5 sm:p-6 space-y-4 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="font-mono-tech text-xs font-semibold px-2.5 py-1 rounded-[6px]"
                    style={{
                      backgroundColor: 'var(--surface-elevated)',
                      color: 'var(--foreground)',
                    }}
                  >
                    {project.code}
                  </span>
                  <span
                    className="font-mono-tech text-xs font-semibold uppercase tracking-wide"
                    style={{ color: 'var(--muted)' }}
                  >
                    {project.category}
                  </span>
                </div>

                <span
                  className="font-mono-tech text-xs font-semibold px-2.5 py-1 rounded-[6px]"
                  style={
                    project.demoUrl
                      ? {
                          backgroundColor: 'var(--accent-tint)',
                          color: 'var(--accent-ink)',
                        }
                      : {
                          backgroundColor: 'var(--surface-elevated)',
                          color: 'var(--muted)',
                        }
                  }
                >
                  {project.statusStamp[language]}
                </span>
              </div>

              <div>
                <h3
                  className="font-display text-xl sm:text-2xl font-bold"
                  style={{ color: 'var(--foreground)' }}
                >
                  {project.title}
                </h3>
                <p
                  className="font-mono-tech text-xs mt-1"
                  style={{ color: 'var(--accent-ink)' }}
                >
                  {project.subtitle[language]}
                </p>
              </div>

              <p
                className="text-sm sm:text-[15px] leading-relaxed max-w-[54ch]"
                style={{ color: 'var(--body)' }}
              >
                {project.description[language]}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.tags.map((tag) => (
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

            <div
              className="p-5 sm:p-6 border-t lg:border-t-0 lg:border-l flex flex-col justify-between gap-2.5"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface-recessed)',
              }}
            >
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="precision-trigger precision-press min-h-[44px] w-full px-3.5 py-2 rounded-[8px] text-xs sm:text-sm font-semibold flex items-center justify-between gap-2"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-fg)',
                  }}
                >
                  <span>{t.projects.viewDetails}</span>
                  <ArrowRight className="precision-arrow-right w-4 h-4 flex-shrink-0" aria-hidden="true" />
                </button>

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="precision-trigger precision-press min-h-[42px] w-full px-3.5 py-2 rounded-[8px] border text-xs sm:text-sm font-semibold flex items-center justify-between gap-2"
                    style={{
                      backgroundColor: 'var(--surface-elevated)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--foreground)',
                    }}
                  >
                    <span>{t.projects.liveDemo}</span>
                    <ExternalLink className="precision-arrow-diag w-4 h-4 flex-shrink-0" aria-hidden="true" />
                  </a>
                )}

                {project.downloadUrl && (
                  <a
                    href={project.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="precision-press min-h-[42px] w-full px-3.5 py-2 rounded-[8px] border text-xs sm:text-sm font-semibold flex items-center justify-between gap-2"
                    style={{
                      backgroundColor: 'var(--surface-elevated)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--foreground)',
                    }}
                  >
                    <span>{t.projects.download}</span>
                    <Download className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="precision-press min-h-[42px] w-full px-3.5 py-2 rounded-[8px] border text-xs sm:text-sm font-semibold flex items-center justify-between gap-2"
                    style={{
                      backgroundColor: 'var(--surface-elevated)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--foreground)',
                    }}
                  >
                    <span>{t.projects.sourceCode}</span>
                    <GithubIcon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>

              {project.isPrivate && (
                <div
                  className="min-h-[38px] px-3 py-1.5 rounded-[8px] border text-xs font-mono-tech flex items-center gap-2"
                  style={{
                    borderColor: 'var(--border)',
                    color: 'var(--muted)',
                  }}
                >
                  <Lock className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                  <span>{t.projects.privateRepo}</span>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
