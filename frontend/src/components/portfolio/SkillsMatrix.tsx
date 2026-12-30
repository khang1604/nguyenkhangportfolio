'use client';

import React from 'react';
import { Boxes, Code2, Database, Server } from 'lucide-react';
import type { TranslationDictionary } from '@/core/i18n/translations';

interface SkillsMatrixProps {
  t: TranslationDictionary;
}

export const SkillsMatrix: React.FC<SkillsMatrixProps> = ({ t }) => {
  const categories = [
    {
      id: 'frontend',
      title: t.skills.frontend,
      icon: <Code2 className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--accent-ink)' }} aria-hidden="true" />,
      items: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Tauri v2', 'Mantine UI'],
    },
    {
      id: 'backend',
      title: t.skills.backend,
      icon: <Server className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--accent-ink)' }} aria-hidden="true" />,
      items: ['.NET 10', 'C#', 'Python', 'Rust', 'Node.js', 'FastAPI', 'EF Core', 'ADO.NET'],
    },
    {
      id: 'database',
      title: t.skills.database,
      icon: <Database className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--accent-ink)' }} aria-hidden="true" />,
      items: ['SQL Server', 'MongoDB', 'PostgreSQL', 'Neon', 'SQLite', 'Redis', 'Cloudinary', 'Docker', 'Inno Setup'],
    },
    {
      id: 'architecture',
      title: t.skills.architecture,
      icon: <Boxes className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--accent-ink)' }} aria-hidden="true" />,
      items: ['Clean Architecture', 'Web Crypto / ECC', 'OR-Tools', 'XGBoost', 'Multi-Agents', 'MCP Protocol', 'Git Worktrees', 'Zod', 'Vitest', 'AppSec'],
    },
  ];

  return (
    <section id="skills" aria-labelledby="skills-heading" className="space-y-6 scroll-mt-24">
      <div
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b"
        style={{ borderColor: 'var(--border)' }}
      >
        <div>
          <h2
            id="skills-heading"
            className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight"
            style={{ color: 'var(--foreground)' }}
          >
            {t.skills.title}
          </h2>
          <p className="text-sm mt-1.5 max-w-[56ch]" style={{ color: 'var(--muted)' }}>
            {t.skills.subtitle}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
        {categories.map((category) => (
          <div
            key={category.id}
            className="rounded-[14px] border p-5 sm:p-6 space-y-3.5"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
            }}
          >
            <div className="flex items-center gap-2.5">
              {category.icon}
              <h3
                className="font-display text-sm font-bold uppercase tracking-wide"
                style={{ color: 'var(--foreground)' }}
              >
                {category.title}
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {category.items.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech text-xs px-2.5 py-1 rounded-[6px] border"
                  style={{
                    backgroundColor: 'var(--surface-elevated)',
                    borderColor: 'var(--border)',
                    color: 'var(--body)',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
