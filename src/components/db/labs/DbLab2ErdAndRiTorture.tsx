import React, { useEffect, useState } from 'react';
import { LabShell } from '../../labs/LabShell';

interface DbLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

export const DbLab2ErdAndRiTorture: React.FC<DbLabProps> = ({ isCompleted, onComplete }) => {
  // 1. Crow's Foot & Identifying Configurator
  const [relationKind, setRelationKind] = useState<'identifying' | 'non-identifying'>('non-identifying');
  const [optionalChild, setOptionalChild] = useState(true);
  const [resolvedMn, setResolvedMn] = useState(false);

  // 2. Live Referential Integrity Sandbox (Author & Publication)
  const [authors, setAuthors] = useState([
    { id: 1, name: 'Isaac Asimov' },
    { id: 2, name: 'Frank Herbert' },
  ]);
  const [pubs, setPubs] = useState([
    { id: 101, authorId: 1 as number | null, title: 'Foundation' },
    { id: 102, authorId: 1 as number | null, title: 'I, Robot' },
    { id: 103, authorId: 2 as number | null, title: 'Dune' },
  ]);
  const [deletePolicy, setDeletePolicy] = useState<'restrict' | 'cascade' | 'set-null' | 'buggy-orphan'>('restrict');
  const [riLog, setRiLog] = useState<string>('Sẵn sàng kiểm thử 4 quy tắc Referential Integrity (Ch.3, p. 63).');
  const [testedInsertBug, setTestedInsertBug] = useState(false);
  const [testedDeleteMode, setTestedDeleteMode] = useState(false);

  const allDone = resolvedMn && testedInsertBug && testedDeleteMode;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const tryInsertBadChild = () => {
    setTestedInsertBug(true);
    setRiLog('❌ BLOCKED by FK Constraint (Quy tắc RI #1): Không thể thêm Publication với author_id = 999 vì Author #999 chưa tồn tại ở bảng cha!');
  };

  const tryDeleteAuthor1 = () => {
    setTestedDeleteMode(true);
    if (deletePolicy === 'restrict') {
      setRiLog('🛡️ BLOCKED by RI (Restrict): Cấm xóa Isaac Asimov (#1) khi vẫn còn 2 cuốn sách con tham chiếu.');
    } else if (deletePolicy === 'cascade') {
      setAuthors((a) => a.filter((x) => x.id !== 1));
      setPubs((p) => p.filter((x) => x.authorId !== 1));
      setRiLog('⚠️ CASCADE DELETE đã xóa Isaac Asimov VÀ xóa sạch 2 cuốn sách con (cẩn trọng mất dữ liệu hàng loạt!).');
    } else if (deletePolicy === 'set-null') {
      setAuthors((a) => a.filter((x) => x.id !== 1));
      setPubs((p) => p.map((x) => (x.authorId === 1 ? { ...x, authorId: null } : x)));
      setRiLog('ℹ️ SET NULL: Xóa Author #1 và đặt author_id = NULL trên 2 cuốn sách con.');
    } else {
      setAuthors((a) => a.filter((x) => x.id !== 1));
      setRiLog('🚨 LỖI ORPHANED RECORDS (Do tắt RI!): Author #1 đã bị xóa nhưng 2 sách vẫn trỏ author_id = 1 không tồn tại!');
    }
  };

  const reset = () => {
    setRelationKind('non-identifying');
    setOptionalChild(true);
    setResolvedMn(false);
    setAuthors([
      { id: 1, name: 'Isaac Asimov' },
      { id: 2, name: 'Frank Herbert' },
    ]);
    setPubs([
      { id: 101, authorId: 1, title: 'Foundation' },
      { id: 102, authorId: 1, title: 'I, Robot' },
      { id: 103, authorId: 2, title: 'Dune' },
    ]);
    setDeletePolicy('restrict');
    setRiLog('Đã reset dữ liệu ban đầu.');
    setTestedInsertBug(false);
    setTestedDeleteMode(false);
  };

  return (
    <LabShell
      title="DB Lab 2: Crow’s Foot ERD, M:N & Referential Integrity Torture Lab"
      subtitle="Chapter 3 & 10: Quan sát ký hiệu Crow’s Foot (Identifying vs. Non-identifying, Zero/Many), giải quyết quan hệ M:N và thử nghiệm trực tiếp lỗi RI."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="db-lab2-erd-ri.md"
      getExportMarkdown={() =>
        `# DB Lab 2 Summary\n- Relation tested: ${relationKind}, M:N resolved: ${resolvedMn}\n- Delete Policy tested: ${deletePolicy}\n- Remaining Authors: ${authors.length}, Pubs: ${pubs.length}\n`
      }
      hints={[
        'Ở Phần 1: Bấm "Giải quyết M:N (Tạo bảng EDITION)" để xem cách tách Publisher ↔ Publication bằng khóa ISBN.',
        'Ở Phần 2: Thử nút "Chèn sách có author_id = 999" và chọn 1 chính sách Delete rồi bấm "Xóa Author #1" để quan sát hậu quả.',
      ]}
      missions={[
        { id: 'erd1', label: 'Chuyển đổi M:N (Publisher ↔ Publication) thành bảng nối EDITION', done: resolvedMn },
        { id: 'erd2', label: 'Thử chèn bản ghi con có FK ma (author_id = 999)', done: testedInsertBug },
        { id: 'erd3', label: 'Thử xóa bảng cha với chế độ Restrict / Cascade / Orphaned', done: testedDeleteMode },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* 1. Crow's Foot & M:N Visualizer */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            1. Crow’s Foot ERD & Phân giải M:N (Ch.3, pp. 50–58)
          </h3>

          <div className="flex flex-wrap gap-2 text-xs">
            <button
              type="button"
              onClick={() => setRelationKind((k) => (k === 'identifying' ? 'non-identifying' : 'identifying'))}
              className="rounded-lg bg-indigo-600 px-3 py-1.5 font-bold text-white"
            >
              Loại: {relationKind === 'identifying' ? 'Identifying (Nét liền, PK cha ∈ PK con)' : 'Non-identifying (Nét đứt, FK thường)'}
            </button>
            <button
              type="button"
              onClick={() => setOptionalChild((o) => !o)}
              className="rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-1.5 font-bold"
            >
              Optionality: {optionalChild ? 'Zero or Many (0..N)' : 'One or Many (1..N)'}
            </button>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
            <svg viewBox="0 0 420 110" className="w-full h-28">
              <rect x="10" y="30" width="110" height="46" rx="4" fill="#10b981" />
              <text x="65" y="57" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">PUBLISHER</text>

              <line
                x1="120" y1="53" x2="290" y2="53"
                stroke="#4f46e5" strokeWidth="2"
                strokeDasharray={relationKind === 'non-identifying' ? '6 4' : undefined}
              />
              {/* Left 1 mark */}
              <line x1="132" y1="45" x2="132" y2="61" stroke="#4f46e5" strokeWidth="2" />
              {/* Optional circle if 0..N */}
              {optionalChild && <circle cx="262" cy="53" r="5" fill="#f8fafc" stroke="#4f46e5" strokeWidth="2" />}
              {/* Right Crow's Foot */}
              <line x1="274" y1="53" x2="290" y2="43" stroke="#4f46e5" strokeWidth="2" />
              <line x1="274" y1="53" x2="290" y2="63" stroke="#4f46e5" strokeWidth="2" />

              <rect
                x="290" y="30" width="120" height="46"
                rx={relationKind === 'identifying' ? 12 : 3}
                fill={resolvedMn ? '#7c3aed' : '#0284c7'}
              />
              <text x="350" y="53" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">
                {resolvedMn ? 'EDITION (ISBN)' : 'PUBLICATION'}
              </text>
              <text x="350" y="68" textAnchor="middle" fill="#e0e7ff" fontSize="8.5">
                {resolvedMn ? 'FK: publisher_id, pub_id' : 'M:N (Chưa tách!)'}
              </text>
            </svg>
          </div>

          <button
            type="button"
            onClick={() => setResolvedMn(true)}
            className={`w-full rounded-xl py-2 text-xs font-bold transition-colors ${
              resolvedMn ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white hover:bg-amber-700'
            }`}
          >
            {resolvedMn ? '✅ Đã phân giải M:N bằng bảng trung gian EDITION (ISBN PK)' : 'Giải quyết M:N → Tạo bảng nối EDITION'}
          </button>
        </div>

        {/* 2. Referential Integrity Torture Test */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            2. Thử nghiệm Referential Integrity (AUTHOR → PUBLICATION)
          </h3>

          <div className="flex flex-wrap gap-1.5 text-[11px]">
            {(
              [
                ['restrict', 'Restrict (Chặn xóa)'],
                ['cascade', 'Cascade Delete'],
                ['set-null', 'Set NULL'],
                ['buggy-orphan', 'Tắt RI (Gây mồ côi)'],
              ] as const
            ).map(([id, lbl]) => (
              <button
                key={id}
                type="button"
                onClick={() => setDeletePolicy(id)}
                className={`rounded-lg px-2.5 py-1 font-bold ${
                  deletePolicy === id ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-2.5">
              <div className="font-bold text-slate-500 mb-1">AUTHOR ({authors.length})</div>
              {authors.map((a) => (
                <div key={a.id} className="font-mono text-[11px]">#{a.id} {a.name}</div>
              ))}
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-2.5">
              <div className="font-bold text-slate-500 mb-1">PUBLICATION ({pubs.length})</div>
              {pubs.map((p) => {
                const orphan = p.authorId !== null && !authors.some((a) => a.id === p.authorId);
                return (
                  <div key={p.id} className={`font-mono text-[11px] ${orphan ? 'text-rose-600 font-bold' : ''}`}>
                    {p.title} (auth={p.authorId === null ? 'NULL' : p.authorId}{orphan ? ' ⚠️ ORPHAN' : ''})
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={tryInsertBadChild}
              className="flex-1 rounded-xl border border-rose-300 bg-rose-50 dark:bg-rose-950/30 py-2 text-xs font-bold text-rose-700 dark:text-rose-300"
            >
              Chèn Publication (author_id=999)
            </button>
            <button
              type="button"
              onClick={tryDeleteAuthor1}
              className="flex-1 rounded-xl bg-amber-600 py-2 text-xs font-bold text-white hover:bg-amber-700"
            >
              Xóa Author #1 (Isaac Asimov)
            </button>
          </div>

          <div className="rounded-xl bg-slate-950 text-emerald-300 p-3 text-xs font-medium">
            {riLog}
          </div>
        </div>
      </div>
    </LabShell>
  );
};
