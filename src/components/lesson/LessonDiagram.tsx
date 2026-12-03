import React from 'react';
import type { DiagramKey } from '../../types/curriculum';

export const LessonDiagram: React.FC<{ diagram: DiagramKey }> = ({ diagram }) => {
  return (
    <figure className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 overflow-hidden">
      {diagram === 'ch1-process' && (
        <>
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-3">
            Sơ đồ minh họa (Figure 1.4): Quy trình Thiết kế UI/UX 10 Bước
          </div>
          <svg viewBox="0 0 760 200" className="w-full h-auto" role="img" aria-label="Quy trình thiết kế 10 bước">
            {[
              '1. Definition', '2. Research', '3. Analysis', '4. Info Arch.', '5. Design',
              '6. Testing', '7. IxD', '8. Visual', '9. Handoff', '10. Monitor',
            ].map((label, i) => {
              const row = i < 5 ? 0 : 1;
              const col = i % 5;
              const x = 16 + col * 148;
              const y = row === 0 ? 20 : 115;
              return (
                <g key={label}>
                  <rect x={x} y={y} width="130" height="54" rx="12" fill={row === 0 ? '#eef2ff' : '#ecfdf5'} stroke={row === 0 ? '#6366f1' : '#10b981'} strokeWidth="1.5" />
                  <text x={x + 65} y={y + 31} textAnchor="middle" fontSize="12" fontWeight="700" fill={row === 0 ? '#312e81' : '#065f46'}>
                    {label}
                  </text>
                  {col < 4 && (
                    <line x1={x + 130} y1={y + 27} x2={x + 148} y2={y + 27} stroke="#94a3b8" strokeWidth="2" />
                  )}
                </g>
              );
            })}
            <path d="M 673 74 L 673 95 L 81 95 L 81 115" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
          </svg>
        </>
      )}

      {diagram === 'ch2-synergy' && (
        <>
          <div className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 mb-3">
            Sơ đồ minh họa (Figure 2.2 & 2.3): Cộng hưởng HCD ↔ Design Thinking 5 Giai đoạn
          </div>
          <svg viewBox="0 0 740 190" className="w-full h-auto" role="img" aria-label="Sơ đồ 5 giai đoạn Design Thinking phi tuyến tính">
            {['1. Empathize', '2. Define', '3. Ideate', '4. Prototype', '5. Test'].map((st, i) => {
              const x = 18 + i * 144;
              const fills = ['#ede9fe', '#e0e7ff', '#fef3c7', '#d1fae5', '#e0f2fe'];
              const strokes = ['#7c3aed', '#4f46e5', '#d97706', '#059669', '#0284c7'];
              return (
                <g key={st}>
                  <rect x={x} y="56" width="124" height="56" rx="14" fill={fills[i]} stroke={strokes[i]} strokeWidth="1.8" />
                  <text x={x + 62} y="88" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
                    {st}
                  </text>
                  {i < 4 && <line x1={x + 124} y1="84" x2={x + 144} y2="84" stroke="#64748b" strokeWidth="2" />}
                </g>
              );
            })}
            {/* Iterative feedback loops */}
            <path d="M 656 56 C 656 12, 368 12, 368 56" fill="none" stroke="#7c3aed" strokeWidth="1.8" strokeDasharray="5 4" />
            <text x="512" y="24" textAnchor="middle" fontSize="11" fontWeight="600" fill="#7c3aed">Lặp lại (Test → Ideate / Define)</text>
            <path d="M 656 112 C 656 168, 80 168, 80 112" fill="none" stroke="#4f46e5" strokeWidth="1.8" strokeDasharray="5 4" />
            <text x="368" y="172" textAnchor="middle" fontSize="11" fontWeight="600" fill="#4f46e5">Chu trình phi tuyến tính lấy con người làm trung tâm (HCD)</text>
          </svg>
        </>
      )}

      {diagram === 'ch3-pillars' && (
        <>
          <div className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-3">
            Sơ đồ minh họa (Mục 3.1): Mô hình 3 Trụ cột Tâm lý học Thiết kế
          </div>
          <svg viewBox="0 0 740 190" className="w-full h-auto" role="img" aria-label="Mô hình 3 trụ cột tâm lý học thiết kế">
            <rect x="20" y="20" width="220" height="150" rx="16" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.8" />
            <text x="130" y="50" textAnchor="middle" fontSize="14" fontWeight="800" fill="#78350f">1. PERCEPTION</text>
            <text x="130" y="72" textAnchor="middle" fontSize="11" fill="#92400e">Tri giác & Tổ chức thị giác</text>
            <text x="130" y="105" textAnchor="middle" fontSize="12" fontWeight="700" fill="#451a03">• 7 Nguyên lý Gestalt</text>
            <text x="130" y="128" textAnchor="middle" fontSize="11" fill="#78350f">(Proximity, Similarity, Closure,</text>
            <text x="130" y="146" textAnchor="middle" fontSize="11" fill="#78350f">Figure/Ground, Common Fate...)</text>

            <rect x="260" y="20" width="220" height="150" rx="16" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.8" />
            <text x="370" y="50" textAnchor="middle" fontSize="14" fontWeight="800" fill="#312e81">2. DECISION-MAKING</text>
            <text x="370" y="72" textAnchor="middle" fontSize="11" fill="#3730a3">Điều hướng sự phức tạp</text>
            <text x="370" y="105" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e1b4b">• Hick's Law (Lựa chọn)</text>
            <text x="370" y="127" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e1b4b">• Miller's Law (7±2 Chunking)</text>
            <text x="370" y="149" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e1b4b">• Jakob's Law (Mental Models)</text>

            <rect x="500" y="20" width="220" height="150" rx="16" fill="#d1fae5" stroke="#10b981" strokeWidth="1.8" />
            <text x="610" y="50" textAnchor="middle" fontSize="14" fontWeight="800" fill="#064e3b">3. ACTION & MOTIVATION</text>
            <text x="610" y="72" textAnchor="middle" fontSize="11" fill="#065f46">Thúc đẩy tương tác & hoàn tất</text>
            <text x="610" y="105" textAnchor="middle" fontSize="12" fontWeight="700" fill="#022c22">• Fitts's Law (Kích thước/Gần)</text>
            <text x="610" y="127" textAnchor="middle" fontSize="12" fontWeight="700" fill="#022c22">• Von Restorff (Cô lập nổi bật)</text>
            <text x="610" y="149" textAnchor="middle" fontSize="12" fontWeight="700" fill="#022c22">• Zeigarnik (Sức kéo hoàn tất)</text>
          </svg>
        </>
      )}

      {diagram === 'ch3-hick-curve' && (
        <>
          <div className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-3">
            Sơ đồ minh họa (Figure 3.13): Đường cong Logarit của Hick's Law — RT = a + b · log₂(n)
          </div>
          <svg viewBox="0 0 640 200" className="w-full h-auto" role="img" aria-label="Biểu đồ đường cong Hick's Law">
            <line x1="65" y1="165" x2="600" y2="165" stroke="#64748b" strokeWidth="2" />
            <line x1="65" y1="20" x2="65" y2="165" stroke="#64748b" strokeWidth="2" />
            <path d="M 85 150 Q 170 90, 320 65 T 580 38" fill="none" stroke="#4f46e5" strokeWidth="3.5" />
            <circle cx="130" cy="122" r="5" fill="#10b981" />
            <text x="140" y="132" fontSize="11" fontWeight="700" fill="#059669">n=2 (0.7s)</text>
            <circle cx="240" cy="84" r="5" fill="#f59e0b" />
            <text x="250" y="94" fontSize="11" fontWeight="700" fill="#d97706">n=4 (0.9s)</text>
            <circle cx="410" cy="54" r="5" fill="#e11d48" />
            <text x="420" y="64" fontSize="11" fontWeight="700" fill="#e11d48">n=8 (1.1s)</text>
            <text x="330" y="190" textAnchor="middle" fontSize="12" fontWeight="600" fill="#475569">Số lượng lựa chọn (n)</text>
            <text x="22" y="95" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569" transform="rotate(-90 22 95)">Thời gian (RT)</text>
          </svg>
        </>
      )}

      {diagram === 'ch4-ia-components' && (
        <>
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-3">
            Sơ đồ minh họa (Table 4.1): 4 Hệ thống Thành phần Phụ thuộc của IA
          </div>
          <svg viewBox="0 0 720 180" className="w-full h-auto" role="img" aria-label="4 thành phần của Kiến trúc Thông tin">
            {[
              { x: 20, title: '1. Organization', sub: 'Phân loại thế nào?', detail: 'Exact / Ambiguous • Hierarchy / DB' },
              { x: 195, title: '2. Labeling', sub: 'Gọi tên là gì?', detail: 'Nav labels, Headings, Icons' },
              { x: 370, title: '3. Navigation', sub: 'Di chuyển ra sao?', detail: 'Global, Local, Breadcrumbs' },
              { x: 545, title: '4. Search', sub: 'Tìm đích danh?', detail: 'Query, Berrypicking, Zones' },
            ].map((b) => (
              <g key={b.title}>
                <rect x={b.x} y="24" width="160" height="132" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.8" />
                <text x={b.x + 80} y="56" textAnchor="middle" fontSize="13" fontWeight="800" fill="#065f46">{b.title}</text>
                <text x={b.x + 80} y="82" textAnchor="middle" fontSize="11" fontWeight="600" fill="#047857">{b.sub}</text>
                <text x={b.x + 80} y="118" textAnchor="middle" fontSize="10" fill="#334155">{b.detail}</text>
              </g>
            ))}
          </svg>
        </>
      )}

      {diagram === 'ch5-5d-ixd' && (
        <>
          <div className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-3">
            Sơ đồ minh họa (Table 5.1): 5 Chiều của Thiết kế Tương tác (Đánh giá đồng thời)
          </div>
          <svg viewBox="0 0 740 160" className="w-full h-auto" role="img" aria-label="5 chiều của Interaction Design">
            {[
              { d: '1D', t: 'Words', s: 'Microcopy & Tone', c: '#4f46e5', bg: '#eef2ff' },
              { d: '2D', t: 'Visuals', s: 'Type, Icon, Color', c: '#0284c7', bg: '#e0f2fe' },
              { d: '3D', t: 'Space', s: 'Device & Context', c: '#059669', bg: '#d1fae5' },
              { d: '4D', t: 'Time', s: 'Motion & Pacing', c: '#d97706', bg: '#fef3c7' },
              { d: '5D', t: 'Behavior', s: 'Action ↔ Response', c: '#e11d48', bg: '#ffe4e6' },
            ].map((item, i) => {
              const x = 16 + i * 144;
              return (
                <g key={item.d}>
                  <rect x={x} y="24" width="132" height="112" rx="16" fill={item.bg} stroke={item.c} strokeWidth="1.8" />
                  <text x={x + 66} y="54" textAnchor="middle" fontSize="16" fontWeight="800" fill={item.c}>{item.d}</text>
                  <text x={x + 66} y="80" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">{item.t}</text>
                  <text x={x + 66} y="106" textAnchor="middle" fontSize="10.5" fill="#475569">{item.s}</text>
                </g>
              );
            })}
          </svg>
        </>
      )}

      {diagram === 'ch6-visual' && (
        <>
          <div className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-3">
            Sơ đồ minh họa (Mục 6.1.2 & 6.2.2): 4 Cấp Phân cấp Thị giác & Biến thể Màu (Tint / Hue / Tone / Shade)
          </div>
          <svg viewBox="0 0 720 160" className="w-full h-auto" role="img" aria-label="Biến thể màu sắc và 4 cấp phân cấp thị giác">
            {[
              { x: 20, label: 'Level 0: Chaos', fill: '#ffe4e6', stroke: '#e11d48' },
              { x: 195, label: 'Level 1: Basic', fill: '#fef3c7', stroke: '#d97706' },
              { x: 370, label: 'Level 2: Clear Flow', fill: '#e0f2fe', stroke: '#0284c7' },
              { x: 545, label: 'Level 3: Invisible', fill: '#d1fae5', stroke: '#059669' },
            ].map((lv) => (
              <g key={lv.label}>
                <rect x={lv.x} y="16" width="155" height="48" rx="12" fill={lv.fill} stroke={lv.stroke} strokeWidth="1.6" />
                <text x={lv.x + 77} y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">{lv.label}</text>
              </g>
            ))}
            {/* Color value strip */}
            {[
              { x: 20, fill: '#a5b4fc', text: 'Tint (+Trắng)', tc: '#1e1b4b' },
              { x: 195, fill: '#4f46e5', text: 'Pure Hue (Gốc)', tc: '#ffffff' },
              { x: 370, fill: '#636694', text: 'Tone (+Xám)', tc: '#ffffff' },
              { x: 545, fill: '#1e1b4b', text: 'Shade (+Đen)', tc: '#ffffff' },
            ].map((sw) => (
              <g key={sw.text}>
                <rect x={sw.x} y="88" width="155" height="52" rx="12" fill={sw.fill} />
                <text x={sw.x + 77} y="118" textAnchor="middle" fontSize="12" fontWeight="700" fill={sw.tc}>{sw.text}</text>
              </g>
            ))}
          </svg>
        </>
      )}

      {diagram === 'ch7-aui-venn' && (
        <>
          <div className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 mb-3">
            Sơ đồ minh họa (Figure 7.1): Giao thoa Bộ ba Accessibility – Usability – Inclusion (AUI)
          </div>
          <svg viewBox="0 0 640 230" className="w-full h-auto" role="img" aria-label="Biểu đồ Venn giao thoa Accessibility, Usability và Inclusion">
            <circle cx="265" cy="92" r="76" fill="#0d9488" fillOpacity="0.22" stroke="#0d9488" strokeWidth="2" />
            <circle cx="375" cy="92" r="76" fill="#4f46e5" fillOpacity="0.22" stroke="#4f46e5" strokeWidth="2" />
            <circle cx="320" cy="148" r="76" fill="#d97706" fillOpacity="0.22" stroke="#d97706" strokeWidth="2" />
            <text x="215" y="75" textAnchor="middle" fontSize="13" fontWeight="800" fill="#115e59">Accessibility</text>
            <text x="215" y="92" textAnchor="middle" fontSize="10" fill="#134e4a">(A11y / POUR)</text>
            <text x="425" y="75" textAnchor="middle" fontSize="13" fontWeight="800" fill="#312e81">Usability</text>
            <text x="425" y="92" textAnchor="middle" fontSize="10" fill="#3730a3">(ISO 9241-11)</text>
            <text x="320" y="196" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400e">Inclusion ("With, not for")</text>
            <text x="320" y="114" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f172a">Holistic</text>
            <text x="320" y="129" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f172a">UX</text>
          </svg>
        </>
      )}
    </figure>
  );
};
