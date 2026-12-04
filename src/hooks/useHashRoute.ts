import { useEffect, useState, useCallback } from 'react';
import type { AppRoute, ChapterTab } from '../types/curriculum';

export function parseHash(rawHash: string): AppRoute {
  const cleaned = rawHash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { view: 'dashboard' };

  const parts = cleaned.split('/').filter(Boolean);
  if (parts[0] === 'preface') return { view: 'preface' };
  if (parts[0] === 'capstone') return { view: 'capstone' };
  if (parts[0] === 'checklist') return { view: 'checklist' };
  if (parts[0] === 'review') return { view: 'review' };
  if (parts[0] === 'glossary') return { view: 'glossary' };
  if (parts[0] === 'references') return { view: 'references' };

  if (parts[0] === 'chapter') {
    const chapterId = Number(parts[1]);
    if (chapterId >= 1 && chapterId <= 7) {
      const tabCandidate = parts[2] as ChapterTab | undefined;
      const tab: ChapterTab =
        tabCandidate === 'lab' || tabCandidate === 'quiz' || tabCandidate === 'lesson'
          ? tabCandidate
          : 'lesson';
      const lessonId = parts[3] ? decodeURIComponent(parts[3]) : undefined;
      return { view: 'chapter', chapterId, tab, lessonId };
    }
  }

  // Track 2: 101 UX Principles
  if (parts[0] === 'ux101') {
    if (parts[1] === 'group' && parts[2]) {
      const highlightId = parts[3] ? Number(parts[3]) : undefined;
      return {
        view: 'ux101-group',
        groupId: decodeURIComponent(parts[2]),
        highlightId: Number.isFinite(highlightId) ? highlightId : undefined,
      };
    }
    if (parts[1] === 'lab') {
      const labId = Number(parts[2]);
      return { view: 'ux101-lab', labId: labId >= 1 && labId <= 8 ? labId : 1 };
    }
    if (parts[1] === 'quiz') return { view: 'ux101-quiz' };
    return { view: 'ux101-overview' };
  }

  // Track 3: Figma Mastery
  if (parts[0] === 'figma') {
    if (parts[1] === 'chapter') {
      const chId = Number(parts[2]);
      return { view: 'figma-chapter', chapterId: chId >= 1 && chId <= 20 ? chId : 1 };
    }
    if (parts[1] === 'lab') {
      const labId = Number(parts[2]);
      return { view: 'figma-lab', labId: labId >= 1 && labId <= 7 ? labId : 1 };
    }
    if (parts[1] === 'projects') {
      return { view: 'figma-projects', projectId: parts[2] ? decodeURIComponent(parts[2]) : undefined };
    }
    if (parts[1] === 'plugins') return { view: 'figma-plugins' };
    if (parts[1] === 'quiz') return { view: 'figma-quiz' };
    return { view: 'figma-overview' };
  }

  // Track 4: Database Design
  if (parts[0] === 'db') {
    if (parts[1] === 'chapter') {
      const chId = Number(parts[2]);
      return {
        view: 'db-chapter',
        chapterId: chId >= 1 && chId <= 13 ? chId : 1,
        sectionId: parts[3] ? decodeURIComponent(parts[3]) : undefined,
      };
    }
    if (parts[1] === 'lab') {
      const labId = Number(parts[2]);
      return { view: 'db-lab', labId: labId >= 1 && labId <= 8 ? labId : 1 };
    }
    if (parts[1] === 'erd') {
      return { view: 'db-erd', erdId: parts[2] ? decodeURIComponent(parts[2]) : undefined };
    }
    if (parts[1] === 'casestudy') return { view: 'db-casestudy' };
    if (parts[1] === 'quiz') return { view: 'db-quiz' };
    return { view: 'db-overview' };
  }

  // Track 5: Backend Engineering
  if (parts[0] === 'backend') {
    if (parts[1] === 'chapter') {
      const chId = Number(parts[2]);
      return {
        view: 'backend-chapter',
        chapterId: chId >= 1 && chId <= 12 ? chId : 1,
        sectionId: parts[3] ? decodeURIComponent(parts[3]) : undefined,
      };
    }
    if (parts[1] === 'lab') {
      const labId = Number(parts[2]);
      return { view: 'backend-lab', labId: labId >= 1 && labId <= 8 ? labId : 1 };
    }
    if (parts[1] === 'capstone') return { view: 'backend-capstone' };
    if (parts[1] === 'quiz') return { view: 'backend-quiz' };
    return { view: 'backend-overview' };
  }

  // Track 6: RESTful API Design Patterns
  if (parts[0] === 'restapi') {
    if (parts[1] === 'chapter') {
      const chId = Number(parts[2]);
      return {
        view: 'restapi-chapter',
        chapterId: chId >= 1 && chId <= 13 ? chId : 1,
        sectionId: parts[3] ? decodeURIComponent(parts[3]) : undefined,
      };
    }
    if (parts[1] === 'lab') {
      const labId = Number(parts[2]);
      return { view: 'restapi-lab', labId: labId >= 1 && labId <= 8 ? labId : 1 };
    }
    if (parts[1] === 'specs') {
      return { view: 'restapi-specs', specId: parts[2] ? decodeURIComponent(parts[2]) : undefined };
    }
    if (parts[1] === 'capstone') return { view: 'restapi-capstone' };
    if (parts[1] === 'quiz') return { view: 'restapi-quiz' };
    return { view: 'restapi-overview' };
  }

  return { view: 'dashboard' };
}

export function buildHash(route: AppRoute): string {
  switch (route.view) {
    case 'dashboard':
      return '#/';
    case 'preface':
      return '#/preface';
    case 'capstone':
      return '#/capstone';
    case 'checklist':
      return '#/checklist';
    case 'review':
      return '#/review';
    case 'glossary':
      return '#/glossary';
    case 'references':
      return '#/references';
    case 'chapter':
      return route.lessonId
        ? `#/chapter/${route.chapterId}/${route.tab}/${encodeURIComponent(route.lessonId)}`
        : `#/chapter/${route.chapterId}/${route.tab}`;
    case 'ux101-overview':
      return '#/ux101';
    case 'ux101-group':
      return route.highlightId
        ? `#/ux101/group/${encodeURIComponent(route.groupId)}/${route.highlightId}`
        : `#/ux101/group/${encodeURIComponent(route.groupId)}`;
    case 'ux101-lab':
      return `#/ux101/lab/${route.labId}`;
    case 'ux101-quiz':
      return '#/ux101/quiz';
    case 'figma-overview':
      return '#/figma';
    case 'figma-chapter':
      return `#/figma/chapter/${route.chapterId}`;
    case 'figma-lab':
      return `#/figma/lab/${route.labId}`;
    case 'figma-projects':
      return route.projectId
        ? `#/figma/projects/${encodeURIComponent(route.projectId)}`
        : '#/figma/projects';
    case 'figma-plugins':
      return '#/figma/plugins';
    case 'figma-quiz':
      return '#/figma/quiz';
    case 'db-overview':
      return '#/db';
    case 'db-chapter':
      return route.sectionId
        ? `#/db/chapter/${route.chapterId}/${encodeURIComponent(route.sectionId)}`
        : `#/db/chapter/${route.chapterId}`;
    case 'db-lab':
      return `#/db/lab/${route.labId}`;
    case 'db-erd':
      return route.erdId ? `#/db/erd/${encodeURIComponent(route.erdId)}` : '#/db/erd';
    case 'db-casestudy':
      return '#/db/casestudy';
    case 'db-quiz':
      return '#/db/quiz';
    case 'backend-overview':
      return '#/backend';
    case 'backend-chapter':
      return route.sectionId
        ? `#/backend/chapter/${route.chapterId}/${encodeURIComponent(route.sectionId)}`
        : `#/backend/chapter/${route.chapterId}`;
    case 'backend-lab':
      return `#/backend/lab/${route.labId}`;
    case 'backend-capstone':
      return '#/backend/capstone';
    case 'backend-quiz':
      return '#/backend/quiz';
    case 'restapi-overview':
      return '#/restapi';
    case 'restapi-chapter':
      return route.sectionId
        ? `#/restapi/chapter/${route.chapterId}/${encodeURIComponent(route.sectionId)}`
        : `#/restapi/chapter/${route.chapterId}`;
    case 'restapi-lab':
      return `#/restapi/lab/${route.labId}`;
    case 'restapi-specs':
      return route.specId ? `#/restapi/specs/${encodeURIComponent(route.specId)}` : '#/restapi/specs';
    case 'restapi-capstone':
      return '#/restapi/capstone';
    case 'restapi-quiz':
      return '#/restapi/quiz';
  }
}

export function useHashRoute() {
  const [route, setRoute] = useState<AppRoute>(() => parseHash(window.location.hash));

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash(window.location.hash);
      setRoute(next);
      if (!(next.view === 'ux101-group' && next.highlightId)) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: AppRoute | string) => {
    const targetHash = typeof next === 'string' ? next : buildHash(next);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(parseHash(targetHash));
    }
  }, []);

  return { route, navigate, currentHash: buildHash(route) };
}
