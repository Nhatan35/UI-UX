import React, { useEffect, useState } from 'react';
import { Play, CheckCircle2, RotateCcw } from 'lucide-react';
import { LabShell } from '../../labs/LabShell';

interface DbLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

// Mini In-Memory Online Bookstore 7-table Dataset (from Ch.5 Fig. 5-1)
const BOOKSTORE = {
  AUTHOR: [
    { AUTHOR_ID: 1, NAME: 'Isaac Asimov' },
    { AUTHOR_ID: 2, NAME: 'Frank Herbert' },
    { AUTHOR_ID: 3, NAME: 'James Blish' },
  ],
  PUBLISHER: [
    { PUBLISHER_ID: 1, NAME: 'Gnome Press' },
    { PUBLISHER_ID: 2, NAME: 'Chilton' },
    { PUBLISHER_ID: 3, NAME: 'Bt Bound' }, // 0 editions -> shows in LEFT OUTER JOIN
  ],
  SUBJECT: [
    { SUBJECT_ID: 10, PARENT_ID: null as number | null, TITLE: 'Fiction' },
    { SUBJECT_ID: 11, PARENT_ID: 10, TITLE: 'Sci-Fi' },
    { SUBJECT_ID: 12, PARENT_ID: 10, TITLE: 'Fantasy' }, // 0 publications -> LEFT JOIN demo
  ],
  PUBLICATION: [
    { PUBLICATION_ID: 100, SUBJECT_ID: 11, AUTHOR_ID: 1, TITLE: 'Foundation' },
    { PUBLICATION_ID: 101, SUBJECT_ID: 11, AUTHOR_ID: 2, TITLE: 'Dune' },
    { PUBLICATION_ID: 102, SUBJECT_ID: 11, AUTHOR_ID: 3, TITLE: 'Cities in Flight' },
  ],
  EDITION: [
    { ISBN: '0553293354', PUBLISHER_ID: 1 as number | null, PUBLICATION_ID: 100, PAGES: 255, LIST_PRICE: 8, FORMAT: 'Paperback' },
    { ISBN: '0441172717', PUBLISHER_ID: 2 as number | null, PUBLICATION_ID: 101, PAGES: 412, LIST_PRICE: 25, FORMAT: 'Hardcover' },
    { ISBN: '0345418255', PUBLISHER_ID: 1 as number | null, PUBLICATION_ID: 102, PAGES: 590, LIST_PRICE: 14, FORMAT: 'Hardcover' },
    { ISBN: '9999999999', PUBLISHER_ID: null as number | null, PUBLICATION_ID: 100, PAGES: 210, LIST_PRICE: 12, FORMAT: 'Self-Published' },
  ],
};

const SQL_CHALLENGES = [
  { id: 'ex1', title: 'Ch.5 Ex.1: Lấy tất cả EDITION', sql: 'SELECT * FROM EDITION;' },
  { id: 'ex2', title: 'Ch.5 Ex.2: Tìm Hardcover', sql: "SELECT ISBN, LIST_PRICE FROM EDITION WHERE FORMAT = 'Hardcover';" },
  { id: 'ex3', title: 'Ch.5 Ex.5: Tổng giá theo NXB (GROUP BY)', sql: 'SELECT PUBLISHER_ID, SUM(LIST_PRICE) FROM EDITION GROUP BY PUBLISHER_ID;' },
  { id: 'ex4', title: 'Ch.5 Ex.7: SUBJECT LEFT OUTER JOIN PUBLICATION', sql: 'SELECT S.TITLE, P.TITLE FROM SUBJECT S LEFT OUTER JOIN PUBLICATION P ON S.SUBJECT_ID = P.SUBJECT_ID;' },
  { id: 'ex5', title: 'Ch.5 Precedence: Dấu ngoặc AND / OR', sql: "SELECT ISBN, PAGES, LIST_PRICE, FORMAT FROM EDITION WHERE PAGES < 300 AND (LIST_PRICE < 50 OR FORMAT = 'Hardcover');" },
  { id: 'ex6', title: 'Ch.5 Self-Join: Cây chủ đề SUBJECT', sql: 'SELECT P.TITLE AS PARENT, C.TITLE AS CHILD FROM SUBJECT P JOIN SUBJECT C ON C.PARENT_ID = P.SUBJECT_ID;' },
];

type Row = Record<string, string | number | null>;

function runMiniSql(rawQuery: string): { rows: Row[]; error?: string } {
  const sql = rawQuery.trim().replace(/;+$/, '').replace(/\s+/g, ' ');
  const upper = sql.toUpperCase();
  if (!upper.startsWith('SELECT ')) {
    return { rows: [], error: 'Trình chạy hỗ trợ câu lệnh SELECT (hãy dùng Transaction Sandbox bên dưới cho INSERT/ROLLBACK).' };
  }

  const fromMatch = sql.match(/\bFROM\s+([A-Z_]+)(?:\s+([A-Z]))?(?:\s+(LEFT\s+OUTER\s+JOIN|RIGHT\s+OUTER\s+JOIN|FULL\s+OUTER\s+JOIN|CROSS\s+JOIN|INNER\s+JOIN|JOIN)\s+([A-Z_]+)(?:\s+([A-Z]))?(?:\s+ON\s+([^WHERE^GROUP^HAVING^ORDER]+)|\s+USING\s*\(([^)]+)\))?)?/i);
  if (!fromMatch) return { rows: [], error: 'Thiếu mệnh đề FROM hợp lệ.' };

  const leftName = fromMatch[1].toUpperCase() as keyof typeof BOOKSTORE;
  const leftAlias = (fromMatch[2] || '').toUpperCase();
  const joinType = (fromMatch[3] || '').toUpperCase();
  const rightName = (fromMatch[4] || '').toUpperCase() as keyof typeof BOOKSTORE | '';
  const rightAlias = (fromMatch[5] || '').toUpperCase();
  const onExpr = (fromMatch[6] || '').trim();
  const usingCol = (fromMatch[7] || '').trim().toUpperCase();

  const leftRows = BOOKSTORE[leftName];
  if (!leftRows) return { rows: [], error: `Không tìm thấy bảng "${leftName}". Các bảng có sẵn: AUTHOR, PUBLISHER, SUBJECT, PUBLICATION, EDITION.` };

  const prefixRow = (r: Row, alias: string, tbl: string): Row => {
    const out: Row = {};
    for (const [k, v] of Object.entries(r)) {
      out[k] = v;
      if (alias) out[`${alias}.${k}`] = v;
      out[`${tbl}.${k}`] = v;
    }
    return out;
  };

  let dataset: Row[] = leftRows.map((r) => prefixRow(r as Row, leftAlias, leftName));

  // Join processing
  if (rightName) {
    const rightRows = BOOKSTORE[rightName];
    if (!rightRows) return { rows: [], error: `Không tìm thấy bảng "${rightName}".` };

    const getVal = (row: Row, token: string) => {
      const clean = token.trim().toUpperCase();
      return row[clean] ?? row[clean.split('.').pop() || clean] ?? null;
    };

    const matches = (lr: Row, rr: Row) => {
      if (joinType.includes('CROSS')) return true;
      if (usingCol) return lr[usingCol] !== null && lr[usingCol] === rr[usingCol];
      if (onExpr) {
        const [a, b] = onExpr.split('=').map((s) => s.trim());
        const combined = { ...lr, ...rr };
        const va = getVal(lr, a) ?? getVal(combined, a);
        const vb = getVal(rr, b) ?? getVal(combined, b);
        return va !== null && va === vb;
      }
      return false;
    };

    const mergeRows = (lr: Row | null, rr: Row | null): Row => {
      const out: Row = {};
      if (lr) Object.assign(out, lr);
      if (rr) {
        for (const [k, v] of Object.entries(rr)) {
          if (!(k in out)) out[k] = v;
          if (k.includes('.')) out[k] = v;
        }
      }
      return out;
    };

    const rPrefixed = rightRows.map((r) => prefixRow(r as Row, rightAlias, rightName));
    const joined: Row[] = [];
    const matchedRight = new Set<number>();

    for (const lr of dataset) {
      let found = false;
      rPrefixed.forEach((rr, idxR) => {
        if (matches(lr, rr)) {
          found = true;
          matchedRight.add(idxR);
          joined.push(mergeRows(lr, rr));
        }
      });
      if (!found && (joinType.includes('LEFT') || joinType.includes('FULL'))) {
        const nullRight: Row = {};
        Object.keys(rPrefixed[0] || {}).forEach((k) => {
          if (k.includes('.')) nullRight[k] = null;
        });
        joined.push(mergeRows(lr, nullRight));
      }
    }
    if (joinType.includes('RIGHT') || joinType.includes('FULL')) {
      rPrefixed.forEach((rr, idxR) => {
        if (!matchedRight.has(idxR)) {
          const nullLeft: Row = {};
          Object.keys(dataset[0] || {}).forEach((k) => {
            if (k.includes('.')) nullLeft[k] = null;
          });
          joined.push(mergeRows(nullLeft, rr));
        }
      });
    }
    dataset = joined;
  }

  // WHERE filtering
  const whereMatch = sql.match(/\bWHERE\s+(.+?)(?=\s+GROUP\s+BY|\s+ORDER\s+BY|$)/i);
  if (whereMatch) {
    const condRaw = whereMatch[1].trim();
    const evalSingle = (row: Row, expr: string): boolean => {
      const e = expr.trim();
      const numVal = (col: string) => Number(row[col.trim().toUpperCase()]);
      const strVal = (col: string) => row[col.trim().toUpperCase()];
      if (/=/i.test(e) && !/!=|<>|<=|>=/.test(e)) {
        const [c, v] = e.split('=').map((x) => x.trim());
        const lit = v.replace(/^['"]|['"]$/g, '');
        return String(strVal(c)) === lit;
      }
      if (/!=|<>/.test(e)) {
        const [c, v] = e.split(/!=|<>/).map((x) => x.trim());
        const lit = v.replace(/^['"]|['"]$/g, '');
        return String(strVal(c)) !== lit;
      }
      if (/</.test(e)) {
        const [c, v] = e.split('<').map((x) => x.trim());
        return numVal(c) < Number(v);
      }
      if (/>/.test(e)) {
        const [c, v] = e.split('>').map((x) => x.trim());
        return numVal(c) > Number(v);
      }
      return true;
    };

    const evalBool = (row: Row, expr: string): boolean => {
      // Handle parenthesized OR inside AND
      const parenMatch = expr.match(/(.+?)\s+AND\s+\((.+)\)/i);
      if (parenMatch) {
        return evalBool(row, parenMatch[1]) && evalBool(row, parenMatch[2]);
      }
      if (/\s+OR\s+/i.test(expr)) {
        return expr.split(/\s+OR\s+/i).some((part) => evalBool(row, part));
      }
      if (/\s+AND\s+/i.test(expr)) {
        return expr.split(/\s+AND\s+/i).every((part) => evalBool(row, part));
      }
      return evalSingle(row, expr);
    };

    dataset = dataset.filter((row) => evalBool(row, condRaw));
  }

  // GROUP BY & SUM / AVG / COUNT
  const groupMatch = sql.match(/\bGROUP\s+BY\s+([A-Z0-9_.]+)/i);
  const selectPart = sql.slice(7, sql.toUpperCase().indexOf(' FROM ')).trim();
  if (groupMatch) {
    const gCol = groupMatch[1].trim().toUpperCase();
    const groups = new Map<string, Row[]>();
    dataset.forEach((r) => {
      const key = String(r[gCol] ?? 'NULL');
      groups.set(key, [...(groups.get(key) || []), r]);
    });
    const out: Row[] = [];
    groups.forEach((items, key) => {
      const rec: Row = { [gCol]: key };
      if (/SUM\(([^)]+)\)/i.test(selectPart)) {
        const col = selectPart.match(/SUM\(([^)]+)\)/i)![1].trim().toUpperCase();
        rec[`SUM(${col})`] = items.reduce((acc, it) => acc + Number(it[col] || 0), 0);
      }
      if (/AVG\(([^)]+)\)/i.test(selectPart)) {
        const col = selectPart.match(/AVG\(([^)]+)\)/i)![1].trim().toUpperCase();
        rec[`AVG(${col})`] = Math.round((items.reduce((acc, it) => acc + Number(it[col] || 0), 0) / items.length) * 100) / 100;
      }
      out.push(rec);
    });
    return { rows: out };
  }

  // ORDER BY
  const orderMatch = sql.match(/\bORDER\s+BY\s+(.+)$/i);
  if (orderMatch) {
    const cols = orderMatch[1].split(',').map((c) => c.trim().toUpperCase());
    dataset.sort((a, b) => {
      for (const colRaw of cols) {
        const desc = colRaw.endsWith(' DESC');
        const col = colRaw.replace(/\s+(ASC|DESC)$/, '').trim();
        const va = a[col];
        const vb = b[col];
        if (va === vb) continue;
        const cmp = Number.isFinite(Number(va)) && Number.isFinite(Number(vb)) ? Number(va) - Number(vb) : String(va).localeCompare(String(vb));
        return desc ? -cmp : cmp;
      }
      return 0;
    });
  }

  // Projection
  if (selectPart === '*') {
    const clean = dataset.map((r) => {
      const obj: Row = {};
      Object.entries(r).forEach(([k, v]) => {
        if (!k.includes('.')) obj[k] = v;
      });
      return obj;
    });
    return { rows: clean };
  }

  const fields = selectPart.split(',').map((s) => s.trim());
  const projected = dataset.map((r) => {
    const obj: Row = {};
    fields.forEach((f) => {
      const [expr, alias] = f.split(/\s+AS\s+/i).map((x) => x.trim());
      const key = alias || expr;
      obj[key.toUpperCase()] = r[expr.toUpperCase()] ?? r[expr.toUpperCase().split('.').pop() || ''] ?? null;
    });
    return obj;
  });
  return { rows: projected };
}

export const DbLab4SqlLiveRunner: React.FC<DbLabProps> = ({ isCompleted, onComplete }) => {
  const [sql, setSql] = useState(SQL_CHALLENGES[0].sql);
  const [result, setResult] = useState<{ rows: Row[]; error?: string }>(() => runMiniSql(SQL_CHALLENGES[0].sql));
  const [ranCount, setRanCount] = useState(0);
  const [joinTypeTried, setJoinTypeTried] = useState(false);

  // Transaction Simulator
  const [committedAuthors, setCommittedAuthors] = useState(['Isaac Asimov', 'Frank Herbert']);
  const [pendingAuthors, setPendingAuthors] = useState<string[]>([]);
  const [txStatus, setTxStatus] = useState('Sẵn sàng: Chưa có thay đổi nào đang chờ COMMIT.');
  const [testedRollback, setTestedRollback] = useState(false);

  const allDone = ranCount >= 2 && joinTypeTried && testedRollback;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const execute = (queryToRun?: string) => {
    const q = queryToRun ?? sql;
    const res = runMiniSql(q);
    setResult(res);
    setRanCount((c) => c + 1);
    if (/JOIN/i.test(q)) setJoinTypeTried(true);
  };

  const runTxStep = () => {
    setPendingAuthors(['Arthur C. Clarke']);
    setTxStatus('⏳ Đang trong Transaction (Chưa COMMIT): Đã thêm Arthur C. Clarke vào bộ đệm tạm, bước tiếp bị LỖI FK!');
  };

  const handleRollback = () => {
    setPendingAuthors([]);
    setTestedRollback(true);
    setTxStatus('🔄 ROLLBACK thành công! Đã hủy toàn bộ thay đổi dở dang — bảng AUTHOR giữ nguyên vẹn.');
  };

  const handleCommit = () => {
    setCommittedAuthors((prev) => [...prev, ...pendingAuthors]);
    setPendingAuthors([]);
    setTxStatus('✅ COMMIT thành công! Dữ liệu đã lưu vĩnh viễn.');
  };

  const reset = () => {
    setSql(SQL_CHALLENGES[0].sql);
    setResult(runMiniSql(SQL_CHALLENGES[0].sql));
    setRanCount(0);
    setJoinTypeTried(false);
    setCommittedAuthors(['Isaac Asimov', 'Frank Herbert']);
    setPendingAuthors([]);
    setTxStatus('Đã reset trạng thái.');
    setTestedRollback(false);
  };

  const cols = result.rows.length > 0 ? Object.keys(result.rows[0]) : [];

  return (
    <LabShell
      title="DB Lab 4: Mini SQL Live Runner, 6 Joins & Transactions"
      subtitle="Chapter 5: Tự gõ và chạy truy vấn SQL trực tiếp trên dữ liệu Online Bookstore 7 bảng, thực nghiệm LEFT/SELF Join, Precedence và COMMIT vs. ROLLBACK."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="db-lab4-sql.md"
      getExportMarkdown={() =>
        `# DB Lab 4 SQL Session\n\n\`\`\`sql\n${sql}\n\`\`\`\n\n- Rows returned: ${result.rows.length}\n- Rollback verified: ${testedRollback}\n`
      }
      hints={[
        'Bấm chọn thử các mẫu thử thách Ch.5 bên trên (như Ch.5 Ex.7 LEFT OUTER JOIN hay Self-Join) hoặc tự sửa câu lệnh SQL rồi bấm "Run SQL".',
        'Trong phần Transaction Simulator bên dưới: bấm "Chạy Batch INSERT gặp lỗi" rồi bấm "ROLLBACK" để hoàn thành nhiệm vụ giao dịch.',
      ]}
      missions={[
        { id: 'sql1', label: 'Chạy ít nhất 2 câu truy vấn SQL trong Live Runner', done: ranCount >= 2 },
        { id: 'sql2', label: 'Thực thi một câu lệnh JOIN (Inner / Left Outer / Self Join)', done: joinTypeTried },
        { id: 'sql3', label: 'Thử nghiệm ROLLBACK trong Transaction Simulator', done: testedRollback },
      ]}
    >
      <div className="space-y-6">
        {/* Preset Challenges */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="text-xs font-extrabold uppercase text-slate-400">
            6 Bài Thực Hành Ch.5 Trực Tiếp Trên Dữ Liệu Online Bookstore
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SQL_CHALLENGES.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setSql(ch.sql);
                  execute(ch.sql);
                }}
                className="rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-cyan-100 dark:hover:bg-cyan-950/60 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                {ch.title}
              </button>
            ))}
          </div>

          <textarea
            rows={3}
            value={sql}
            onChange={(e) => setSql(e.target.value)}
            className="w-full rounded-xl bg-slate-950 text-emerald-300 p-3.5 font-mono text-xs leading-relaxed"
          />

          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-slate-500">
              Bảng sẵn có: <code className="font-mono">AUTHOR, PUBLISHER, SUBJECT, PUBLICATION, EDITION</code>
            </span>
            <button
              type="button"
              onClick={() => execute()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
            >
              <Play className="h-3.5 w-3.5" /> Run SQL
            </button>
          </div>

          {result.error ? (
            <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 p-3 text-xs text-rose-700 dark:text-rose-300">
              {result.error}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono">
                  <tr>
                    {cols.map((c) => (
                      <th key={c} className="px-3 py-2">{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono">
                  {result.rows.map((r, i) => (
                    <tr key={i}>
                      {cols.map((c) => (
                        <td key={c} className="px-3 py-2">
                          {r[c] === null ? <span className="text-rose-500 italic">NULL</span> : String(r[c])}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Transaction Simulator */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Transaction Simulator: COMMIT vs. ROLLBACK (Ch.5.2, p. 145)
            </h3>
            {testedRollback && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={runTxStep} className="rounded-xl bg-amber-600 px-3 py-2 text-xs font-bold text-white">
              1. Chạy Batch INSERT gặp lỗi bước 2
            </button>
            <button type="button" onClick={handleRollback} disabled={pendingAuthors.length === 0} className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white disabled:opacity-40">
              <RotateCcw className="h-3.5 w-3.5" /> 2. TRAP ERROR → ROLLBACK
            </button>
            <button type="button" onClick={handleCommit} disabled={pendingAuthors.length === 0} className="rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-bold disabled:opacity-40">
              Hoặc COMMIT nửa vời
            </button>
          </div>
          <div className="text-xs text-slate-700 dark:text-slate-300">
            <strong>AUTHOR đã lưu:</strong> {committedAuthors.join(', ')}{' '}
            {pendingAuthors.length > 0 && (
              <span className="text-amber-600 font-bold">+ [Chưa COMMIT: {pendingAuthors.join(', ')}]</span>
            )}
          </div>
          <div className="rounded-xl bg-slate-950 text-emerald-300 p-3 text-xs">{txStatus}</div>
        </div>
      </div>
    </LabShell>
  );
};
