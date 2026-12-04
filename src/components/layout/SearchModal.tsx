import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  BookOpen,
  FlaskConical,
  BookA,
  X,
  ArrowRight,
  Sparkles,
  PenTool,
  FolderKanban,
  Puzzle,
  Database,
  Network,
  Server,
  Waypoints,
  FileCode2,
} from 'lucide-react';
import { ALL_LESSONS, CHAPTERS } from '../../data/chapters';
import { GLOSSARY_ITEMS } from '../../data/glossary';
import { ALL_UX101_PRINCIPLES, UX101_LABS } from '../../data/ux101';
import { FIGMA_CHAPTERS, FIGMA_LABS, FIGMA_PLUGINS, FIGMA_PROJECTS } from '../../data/figma';
import { DB_CHAPTERS, DB_LABS, DB_REFERENCE_ERDS } from '../../data/db';
import { BACKEND_CHAPTERS, BACKEND_LABS } from '../../data/backend';
import { RESTAPI_CHAPTERS, RESTAPI_LABS, RESTAPI_SPEC_DOCS } from '../../data/restapi';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (hash: string) => void;
}

interface SearchHit {
  type:
    | 'lesson'
    | 'lab'
    | 'glossary'
    | 'ux101'
    | 'figma'
    | 'project'
    | 'plugin'
    | 'db'
    | 'erd'
    | 'backend'
    | 'restapi'
    | 'spec';
  badge: 'Sonowal' | '101 UX' | 'Figma' | 'DB Design' | 'Backend' | 'REST API';
  title: string;
  subtitle: string;
  hash: string;
}

export const SearchModal: React.FC<SearchModalProps> = ({ open, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const results = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    const hits: SearchHit[] = [];

    // Track 1 Lessons
    for (const l of ALL_LESSONS) {
      const hay = `${l.id} ${l.title} ${l.englishTitle} ${l.summary}`.toLowerCase();
      if (!q || hay.includes(q)) {
        hits.push({
          type: 'lesson',
          badge: 'Sonowal',
          title: `Bài ${l.id}: ${l.title}`,
          subtitle: l.englishTitle,
          hash: `#/chapter/${l.chapterId}/lesson/${l.id}`,
        });
      }
    }

    // Track 1 Labs
    for (const c of CHAPTERS) {
      const hay = `${c.labTitle} ${c.labSummary} ${c.title}`.toLowerCase();
      if (!q || hay.includes(q)) {
        hits.push({
          type: 'lab',
          badge: 'Sonowal',
          title: c.labTitle,
          subtitle: c.labSummary,
          hash: `#/chapter/${c.id}/lab`,
        });
      }
    }

    // Track 2 Principles
    for (const p of ALL_UX101_PRINCIPLES) {
      const hay = `${p.code} ${p.englishTitle} ${p.vietnameseTitle} ${p.rule} ${p.example}`.toLowerCase();
      if (q ? hay.includes(q) : p.id <= 4) {
        hits.push({
          type: 'ux101',
          badge: '101 UX',
          title: `${p.code}: ${p.englishTitle} — ${p.vietnameseTitle}`,
          subtitle: p.rule,
          hash: `#/ux101/group/${p.groupId}/${p.id}`,
        });
      }
    }

    // Track 2 Labs
    for (const lab of UX101_LABS) {
      const hay = `${lab.title} ${lab.range} ${lab.summary}`.toLowerCase();
      if (!q || hay.includes(q)) {
        hits.push({
          type: 'lab',
          badge: '101 UX',
          title: lab.title,
          subtitle: `${lab.range} • ${lab.summary}`,
          hash: `#/ux101/lab/${lab.id}`,
        });
      }
    }

    // Track 3 Figma Chapters
    for (const ch of FIGMA_CHAPTERS) {
      const hay = `chapter ${ch.id} ${ch.title} ${ch.vietnameseTitle} ${ch.summary}`.toLowerCase();
      if (q ? hay.includes(q) : ch.id <= 3) {
        hits.push({
          type: 'figma',
          badge: 'Figma',
          title: `Ch.${ch.id}: ${ch.title} — ${ch.vietnameseTitle}`,
          subtitle: ch.summary,
          hash: `#/figma/chapter/${ch.id}`,
        });
      }
    }

    // Track 3 Figma Labs
    for (const lab of FIGMA_LABS) {
      const hay = `${lab.title} ${lab.chapterRef} ${lab.summary}`.toLowerCase();
      if (!q || hay.includes(q)) {
        hits.push({
          type: 'lab',
          badge: 'Figma',
          title: lab.title,
          subtitle: lab.summary,
          hash: `#/figma/lab/${lab.id}`,
        });
      }
    }

    // Track 3 Figma Projects & Plugins
    if (q) {
      for (const proj of FIGMA_PROJECTS) {
        const hay = `${proj.name} ${proj.tagline} ${proj.brief}`.toLowerCase();
        if (hay.includes(q)) {
          hits.push({
            type: 'project',
            badge: 'Figma',
            title: proj.name,
            subtitle: proj.tagline,
            hash: `#/figma/projects/${proj.id}`,
          });
        }
      }
      for (const pl of FIGMA_PLUGINS) {
        const hay = `${pl.name} ${pl.category} ${pl.description} ${pl.whenToUse}`.toLowerCase();
        if (hay.includes(q)) {
          hits.push({
            type: 'plugin',
            badge: 'Figma',
            title: `Plugin: ${pl.name}`,
            subtitle: pl.description,
            hash: '#/figma/plugins',
          });
        }
      }
    }

    // Track 4 Database Design Chapters, Labs & ERDs
    for (const ch of DB_CHAPTERS) {
      const hay = `db chapter ${ch.id} ${ch.title} ${ch.vietnameseTitle} ${ch.summary}`.toLowerCase();
      if (q ? hay.includes(q) : ch.id <= 3) {
        hits.push({
          type: 'db',
          badge: 'DB Design',
          title: `DB Ch.${ch.id}: ${ch.title} — ${ch.vietnameseTitle}`,
          subtitle: ch.summary,
          hash: `#/db/chapter/${ch.id}`,
        });
      }
    }
    for (const lab of DB_LABS) {
      const hay = `${lab.title} ${lab.chapterRef} ${lab.summary}`.toLowerCase();
      if (!q || hay.includes(q)) {
        hits.push({
          type: 'lab',
          badge: 'DB Design',
          title: lab.title,
          subtitle: lab.summary,
          hash: `#/db/lab/${lab.id}`,
        });
      }
    }
    if (q) {
      for (const erd of DB_REFERENCE_ERDS) {
        const hay = `${erd.title} ${erd.figureRef} ${erd.domain} ${erd.modelType} ${erd.summary}`.toLowerCase();
        if (hay.includes(q)) {
          hits.push({
            type: 'erd',
            badge: 'DB Design',
            title: `ERD: ${erd.title}`,
            subtitle: `${erd.figureRef} • ${erd.modelType}`,
            hash: `#/db/erd/${erd.id}`,
          });
        }
      }
    }

    // Track 5 Backend Chapters & Labs
    for (const ch of BACKEND_CHAPTERS) {
      const hay = `backend chapter ${ch.id} ${ch.title} ${ch.vietnameseTitle} ${ch.summary}`.toLowerCase();
      if (q ? hay.includes(q) : ch.id <= 2) {
        hits.push({
          type: 'backend',
          badge: 'Backend',
          title: `Backend Ch.${ch.id}: ${ch.title}`,
          subtitle: `${ch.vietnameseTitle} • ${ch.pages}`,
          hash: `#/backend/chapter/${ch.id}`,
        });
      }
    }
    for (const lab of BACKEND_LABS) {
      const hay = `${lab.title} ${lab.chapterRef} ${lab.summary} ${lab.skills.join(' ')}`.toLowerCase();
      if (q && hay.includes(q)) {
        hits.push({
          type: 'lab',
          badge: 'Backend',
          title: lab.title,
          subtitle: lab.summary,
          hash: `#/backend/lab/${lab.id}`,
        });
      }
    }

    // Track 6 REST API Chapters, Labs & Specs
    for (const ch of RESTAPI_CHAPTERS) {
      const hay = `rest api chapter ${ch.id} ${ch.title} ${ch.vietnameseTitle} ${ch.summary} ${(ch.rfcBadges ?? []).join(' ')}`.toLowerCase();
      if (q ? hay.includes(q) : ch.id <= 2) {
        hits.push({
          type: 'restapi',
          badge: 'REST API',
          title: `API Ch.${ch.id}: ${ch.title}`,
          subtitle: `${ch.vietnameseTitle} • ${ch.pages}`,
          hash: `#/restapi/chapter/${ch.id}`,
        });
      }
    }
    for (const lab of RESTAPI_LABS) {
      const hay = `${lab.title} ${lab.chapterRef} ${lab.summary} ${lab.skills.join(' ')}`.toLowerCase();
      if (q && hay.includes(q)) {
        hits.push({
          type: 'lab',
          badge: 'REST API',
          title: lab.title,
          subtitle: lab.summary,
          hash: `#/restapi/lab/${lab.id}`,
        });
      }
    }
    if (q) {
      for (const spec of RESTAPI_SPEC_DOCS) {
        const hay = `${spec.title} ${spec.filename} ${spec.standard} ${spec.summary}`.toLowerCase();
        if (hay.includes(q)) {
          hits.push({
            type: 'spec',
            badge: 'REST API',
            title: `Spec: ${spec.title}`,
            subtitle: `${spec.standard} • ${spec.filename}`,
            hash: `#/restapi/specs/${spec.id}`,
          });
        }
      }
    }

    // Glossary across all 6 books
    for (const g of GLOSSARY_ITEMS) {
      const hay = `${g.term} ${g.vietnamese} ${g.definition}`.toLowerCase();
      if (q && hay.includes(q)) {
        hits.push({
          type: 'glossary',
          badge:
            g.source === 'figma'
              ? 'Figma'
              : g.source === 'ux101'
              ? '101 UX'
              : g.source === 'db'
              ? 'DB Design'
              : g.source === 'backend'
              ? 'Backend'
              : g.source === 'restapi'
              ? 'REST API'
              : 'Sonowal',
          title: `${g.term} — ${g.vietnamese}`,
          subtitle: g.definition,
          hash: g.targetHash,
        });
      }
    }

    return hits.slice(0, 20);
  }, [query]);

  if (!open) return null;

  const badgeStyle = (badge: SearchHit['badge']) => {
    if (badge === '101 UX')
      return 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300';
    if (badge === 'Figma')
      return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300';
    if (badge === 'DB Design')
      return 'bg-cyan-100 text-cyan-800 dark:bg-cyan-950/60 dark:text-cyan-300';
    if (badge === 'Backend')
      return 'bg-violet-100 text-violet-800 dark:bg-violet-950/60 dark:text-violet-300';
    if (badge === 'REST API')
      return 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300';
    return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 backdrop-blur-xs p-4 pt-[10vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Tìm kiếm nhanh toàn bộ 4 giáo trình"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 px-4 py-3.5">
          <Search className="h-5 w-5 text-indigo-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm trong 6 cuốn sách: Docker, Redis, OAuth2, OpenAPI 3.1, RFC 9457, HAL, 3NF, Figma..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng tìm kiếm"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[62vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              Không tìm thấy kết quả khớp với "{query}". Hãy thử từ khóa khác (VD: Auto Layout, Slider, #50, Finio, Gestalt).
            </div>
          ) : (
            <div className="space-y-1">
              {results.map((hit, idx) => (
                <button
                  key={`${hit.type}-${idx}`}
                  type="button"
                  onClick={() => {
                    onNavigate(hit.hash);
                    onClose();
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition-colors group"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="mt-0.5 shrink-0">
                      {hit.type === 'lesson' && <BookOpen className="h-4 w-4 text-indigo-500" />}
                      {hit.type === 'lab' && <FlaskConical className="h-4 w-4 text-emerald-500" />}
                      {hit.type === 'glossary' && <BookA className="h-4 w-4 text-sky-500" />}
                      {hit.type === 'ux101' && <Sparkles className="h-4 w-4 text-amber-500" />}
                      {hit.type === 'figma' && <PenTool className="h-4 w-4 text-emerald-600" />}
                      {hit.type === 'project' && <FolderKanban className="h-4 w-4 text-violet-500" />}
                      {hit.type === 'plugin' && <Puzzle className="h-4 w-4 text-sky-600" />}
                      {hit.type === 'db' && <Database className="h-4 w-4 text-cyan-600" />}
                      {hit.type === 'erd' && <Network className="h-4 w-4 text-indigo-600" />}
                      {hit.type === 'backend' && <Server className="h-4 w-4 text-violet-600" />}
                      {hit.type === 'restapi' && <Waypoints className="h-4 w-4 text-rose-600" />}
                      {hit.type === 'spec' && <FileCode2 className="h-4 w-4 text-rose-500" />}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold ${badgeStyle(
                            hit.badge,
                          )}`}
                        >
                          {hit.badge}
                        </span>
                        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {hit.title}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                        {hit.subtitle}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-indigo-500" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
