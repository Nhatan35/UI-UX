import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Calculator,
  CheckCircle2,
  Flame,
  HardDrive,
  Server,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { LabMission, LabShell } from '../../labs/LabShell';

interface Props {
  isCompleted: boolean;
  onComplete: () => void;
}

type RecoveryKey =
  | 'stateless-replace'
  | 'sidecar'
  | 'degraded-mode'
  | 'circuit-breaker'
  | 'replica-promote'
  | 'multi-region';

interface RecoveryOption {
  id: RecoveryKey;
  label: string;
}

const RECOVERY_OPTIONS: RecoveryOption[] = [
  { id: 'stateless-replace', label: 'Stateless Replace' },
  { id: 'sidecar', label: 'Sidecar' },
  { id: 'degraded-mode', label: 'Degraded Mode' },
  { id: 'circuit-breaker', label: 'Circuit Breaker' },
  { id: 'replica-promote', label: 'Replica Promote' },
  { id: 'multi-region', label: 'Multi-Region Failover' },
];

interface SpofItem {
  id: string;
  component: string;
  tier: string;
  incident: string;
  bestRecovery: RecoveryKey;
  explain: string;
}

const SPOF_CATALOG: SpofItem[] = [
  {
    id: 'web-server',
    component: 'Web Server (Pizza API Node)',
    tier: 'Compute Tier',
    incident: '1 node Web Server sập phần cứng đột ngột giữa giờ ăn tối.',
    bestRecovery: 'stateless-replace',
    explain:
      'Vì App Server thiết kế Stateless (không lưu session trên RAM cục bộ), Load Balancer lập tức rút node chết khỏi pool và Auto Scaling cấp node mới thay thế trong vài giây.',
  },
  {
    id: 'k8s-container',
    component: 'K8s Container (Order Pod)',
    tier: 'Orchestration',
    incident:
      'Container chính OOMKilled — cần tách biệt logging/service-mesh proxy khỏi app để pod tự restart mà không mất telemetry hay kết nối mạng.',
    bestRecovery: 'sidecar',
    explain:
      'Mô hình Sidecar (Envoy proxy / Fluent Bit log shipper chạy song hành) kết hợp Liveness Probe giúp cô lập lỗi app và K8s tự hồi sinh container sạch sẽ.',
  },
  {
    id: 'aws-s3',
    component: 'AWS S3 (Kho ảnh Pizza HD)',
    tier: 'Object Storage',
    incident: 'AWS S3 gián đoạn cục bộ khiến trình duyệt không tải được ảnh món ăn HD.',
    bestRecovery: 'degraded-mode',
    explain:
      'Bật Degraded Mode (Graceful Degradation): hiển thị menu chữ + ảnh placeholder nhẹ để khách vẫn đặt Pizza & thanh toán bình thường thay vì sập toàn trang.',
  },
  {
    id: 'kafka-node',
    component: 'Kafka Node (Event Broker)',
    tier: 'Async Messaging',
    incident:
      'Kafka Broker nghẽn nặng gây timeout lan truyền, đe dọa làm treo cứng toàn bộ Order API nếu tiếp tục gọi đồng bộ.',
    bestRecovery: 'circuit-breaker',
    explain:
      'Circuit Breaker chuyển trạng thái OPEN để ngắt mạch tạm thời, chuyển event sang local outbox/DLQ và bảo vệ luồng đặt hàng cốt lõi khỏi lỗi dây chuyền (Cascading Failure).',
  },
  {
    id: 'redis-node',
    component: 'Redis Node (Cache Primary)',
    tier: 'In-Memory Cache',
    incident:
      'Redis Primary node mất điện đột ngột, trong cụm Redis Sentinel đang có sẵn 2 Replica đồng bộ nóng.',
    bestRecovery: 'replica-promote',
    explain:
      'Redis Sentinel phát hiện Primary down qua quorum và tự động thực hiện Replica Promote — bầu chọn một Replica lên làm Primary mới chỉ trong vài giây.',
  },
  {
    id: 'mongodb-shard',
    component: 'MongoDB Shard (Shard #2 Primary)',
    tier: 'Database Tier',
    incident:
      'Ổ đĩa của Primary node trong MongoDB Shard #2 bị hỏng hoàn toàn, cần tiếp tục nhận lệnh ghi đơn hàng.',
    bestRecovery: 'replica-promote',
    explain:
      'MongoDB Replica Set kích hoạt bầu chọn (Election) và thực hiện Replica Promote để đẩy Secondary có oplog mới nhất lên làm Primary mà không mất dữ liệu đã commit.',
  },
  {
    id: 'cloud-region',
    component: 'Cloud Region (ap-southeast-1)',
    tier: 'Global Infra',
    incident:
      'Sự cố mất điện diện rộng đánh sập toàn bộ Data Center ở Region ap-southeast-1.',
    bestRecovery: 'multi-region',
    explain:
      'DNS Route53 / Global Load Balancer phát hiện health-check fail và kích hoạt Multi-Region Failover, chuyển toàn bộ lưu lượng sang Region dự phòng (ap-northeast-1).',
  },
];

type SpofStatus = 'healthy' | 'down' | 'recovered';

export const BeLab8SystemScaleChaos: React.FC<Props> = ({ isCompleted, onComplete }) => {
  // Section 1: Back-of-the-Envelope Scale Calculator
  const [customers, setCustomers] = useState<number>(150000);
  const [ordersPerDay, setOrdersPerDay] = useState<number>(50000);
  const [imageSizeKB, setImageSizeKB] = useState<number>(200);
  const [qpsPerServer, setQpsPerServer] = useState<number>(500);
  const [touchedSliders, setTouchedSliders] = useState<string[]>([]);

  // Section 2: 7-SPOF Chaos Monkey
  const [statuses, setStatuses] = useState<Record<string, SpofStatus>>(() =>
    Object.fromEntries(SPOF_CATALOG.map((s) => [s.id, 'healthy' as SpofStatus]))
  );
  const [wrongAttempts, setWrongAttempts] = useState<Record<string, string>>({});

  const markSlider = (name: string) => {
    setTouchedSliders((prev) => (prev.includes(name) ? prev : [...prev, name]));
  };

  const scaleMetrics = useMemo(() => {
    // Text Storage 3 years: ~1 KB per order record * 365 * 3 + 10 KB per customer profile
    // At defaults (150,000 customers, 50,000 orders/day):
    // orders: 50,000 * 365 * 3 = 54,750,000 KB -> 52.21 GiB; customers: 150,000 * 10 KB = 1.43 GiB -> ~53.6 GiB (~54 GB)
    const orderTextGB = (ordersPerDay * 1 * 365 * 3) / (1024 * 1024);
    const customerTextGB = (customers * 10) / (1024 * 1024);
    const totalText3YrGB = orderTextGB + customerTextGB;

    // Image Storage / day: ordersPerDay * imageSizeKB -> GiB (50,000 * 200 KB / 1024^2 = 9.54 GB)
    const imagePerDayGB = (ordersPerDay * imageSizeKB) / (1024 * 1024);
    const image3YrTB = (imagePerDayGB * 365 * 3) / 1024;

    // Redis Cache Pareto 80/20: 20% hot working set of 3-year text data (~10.7 -> ~11 GB)
    const redisParetoGB = totalText3YrGB * 0.2;

    // Peak QPS estimation during 2-hour dinner rush (5x burst + 30x read/write browsing ratio)
    const avgWriteRps = ordersPerDay / 86400;
    const peakBrowseQps = (customers * 18) / 7200; // active evening browsing
    const peakOrderQps = avgWriteRps * 30 * 5;
    const estimatedPeakQps = Math.round(peakBrowseQps + peakOrderQps);

    // Target 65% steady peak utilization (60-70% sweet spot)
    const effectiveQpsPerServer = qpsPerServer * 0.65;
    const baseServers = Math.max(2, Math.ceil(estimatedPeakQps / effectiveQpsPerServer));
    const actualLoadPct = Math.min(
      100,
      Math.round((estimatedPeakQps / (baseServers * qpsPerServer)) * 100)
    );
    const autoScaleTriggerQps = Math.round(baseServers * qpsPerServer * 0.85);

    return {
      totalText3YrGB,
      imagePerDayGB,
      image3YrTB,
      redisParetoGB,
      estimatedPeakQps,
      baseServers,
      actualLoadPct,
      autoScaleTriggerQps,
    };
  }, [customers, ordersPerDay, imageSizeKB, qpsPerServer]);

  const downCount = SPOF_CATALOG.filter((s) => statuses[s.id] === 'down').length;
  const recoveredCount = SPOF_CATALOG.filter((s) => statuses[s.id] === 'recovered').length;
  const uptimePct = Number((((SPOF_CATALOG.length - downCount) / SPOF_CATALOG.length) * 100).toFixed(1));

  const missions: LabMission[] = [
    {
      id: 'scale-calc',
      label: 'Thử nghiệm Back-of-the-Envelope Calculator (điều chỉnh ≥ 2 slider) để phân tích Storage, Redis 80/20 & Server',
      done: touchedSliders.length >= 2,
    },
    {
      id: 'chaos-4',
      label: 'Đánh sập và ứng cứu thành công ít nhất 4/7 SPOF dưới đòn tấn công Chaos Monkey',
      done: recoveredCount >= 4,
    },
    {
      id: 'chaos-all',
      label: 'Ứng cứu đủ cả 7/7 SPOF và khôi phục 100% uptime hệ thống Pizza Place v2',
      done: recoveredCount === SPOF_CATALOG.length && downCount === 0,
    },
  ];

  const allDone = missions.every((m) => m.done);

  useEffect(() => {
    if (allDone && !isCompleted) {
      onComplete();
    }
  }, [allDone, isCompleted, onComplete]);

  const handleKnockDown = (id: string) => {
    setStatuses((prev) => ({ ...prev, [id]: 'down' }));
    setWrongAttempts((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const handleChaosAll = () => {
    setStatuses((prev) => {
      const next = { ...prev };
      SPOF_CATALOG.forEach((item) => {
        if (next[item.id] === 'healthy') {
          next[item.id] = 'down';
        }
      });
      return next;
    });
  };

  const handlePickRecovery = (spof: SpofItem, chosen: RecoveryKey) => {
    if (chosen === spof.bestRecovery) {
      setStatuses((prev) => ({ ...prev, [spof.id]: 'recovered' }));
      setWrongAttempts((prev) => {
        const next = { ...prev };
        delete next[spof.id];
        return next;
      });
    } else {
      const chosenLabel = RECOVERY_OPTIONS.find((o) => o.id === chosen)?.label ?? chosen;
      setWrongAttempts((prev) => ({
        ...prev,
        [spof.id]: `"${chosenLabel}" chưa phải cơ chế tối ưu cho sự cố ${spof.component}. Hãy đọc kỹ triệu chứng để chọn đúng giải pháp kiến trúc!`,
      }));
    }
  };

  const handleReset = () => {
    setCustomers(150000);
    setOrdersPerDay(50000);
    setImageSizeKB(200);
    setQpsPerServer(500);
    setTouchedSliders([]);
    setStatuses(Object.fromEntries(SPOF_CATALOG.map((s) => [s.id, 'healthy' as SpofStatus])));
    setWrongAttempts({});
  };

  const getExportMarkdown = () => `# BE Lab 8 — Pizza Place v2 Scale Estimator & 7-SPOF Chaos Report

## 1. Back-of-the-Envelope Capacity Planning
- **Khách hàng:** ${customers.toLocaleString('vi-VN')}
- **Đơn hàng / ngày:** ${ordersPerDay.toLocaleString('vi-VN')}
- **Kích thước ảnh trung bình:** ${imageSizeKB} KB
- **Năng lực mỗi server:** ${qpsPerServer} QPS/server

### Kết quả ước lượng
- **Text Storage (3 năm):** ~${scaleMetrics.totalText3YrGB.toFixed(1)} GB
- **Image Storage / ngày:** ~${scaleMetrics.imagePerDayGB.toFixed(1)} GB (~${scaleMetrics.image3YrTB.toFixed(1)} TB trong 3 năm)
- **Redis Cache (Pareto 80/20):** ~${scaleMetrics.redisParetoGB.toFixed(1)} GB
- **Peak QPS ước lượng:** ~${scaleMetrics.estimatedPeakQps.toLocaleString('vi-VN')} QPS
- **Số server ở ngưỡng tải 60–70%:** ${scaleMetrics.baseServers} servers (tải thực tế ${scaleMetrics.actualLoadPct}%, Auto-scale HPA kích hoạt ở 80–90% ≈ ${scaleMetrics.autoScaleTriggerQps} QPS)

## 2. 7-SPOF Chaos Monkey Resilience Matrix (${recoveredCount}/7 đã ứng cứu, Uptime: ${uptimePct}%)
${SPOF_CATALOG.map(
  (s) =>
    `- **${s.component}** → \`${RECOVERY_OPTIONS.find((o) => o.id === s.bestRecovery)?.label}\`: ${s.explain}`
).join('\n')}
`;

  return (
    <LabShell
      title="BE Lab 8: Pizza Place v2 Scale Estimator & 7-SPOF Chaos Simulator"
      subtitle="Chương 11–12 — Tính nhanh Back-of-the-Envelope (Storage, Redis 80/20, Server Capacity) và chống chịu 7 Single Point of Failure dưới Chaos Monkey."
      missions={missions}
      hints={[
        'Phần 1: Kéo thử ít nhất 2 slider (ví dụ Đơn/ngày, Kích thước ảnh hoặc QPS/server) để quan sát Text Storage 3 năm, Image Storage/ngày, Redis Pareto 80/20 và số server ở ngưỡng 60–70%.',
        'Phần 2: Bấm "Đánh sập" từng thành phần (hoặc "Kích hoạt Chaos Monkey Toàn cụm"), rồi chọn đúng cơ chế ứng cứu: Web Server → Stateless Replace, K8s Container → Sidecar, AWS S3 → Degraded Mode, Kafka → Circuit Breaker, Redis & MongoDB → Replica Promote, Cloud Region → Multi-Region Failover.',
      ]}
      isCompleted={isCompleted}
      onReset={handleReset}
      exportFilename="be_lab8_scale_and_chaos.md"
      getExportMarkdown={getExportMarkdown}
    >
      <div className="space-y-6">
        {/* Section 1: Back-of-the-Envelope Scale Calculator */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Calculator className="w-5 h-5 text-indigo-500" />
              <h3 className="font-bold text-slate-900 dark:text-white">
                1. Back-of-the-Envelope Scale Calculator (Pizza Place v2)
              </h3>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setCustomers(150000);
                  setOrdersPerDay(50000);
                  setImageSizeKB(200);
                  setQpsPerServer(500);
                }}
                className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                Mặc định chuẩn (150k / 50k)
              </button>
              <button
                type="button"
                onClick={() => {
                  setCustomers(450000);
                  setOrdersPerDay(150000);
                  setImageSizeKB(350);
                  setQpsPerServer(600);
                  setTouchedSliders(['customers', 'orders', 'image', 'qps']);
                }}
                className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold"
              >
                Preset Cao Điểm 3x
              </button>
            </div>
          </div>

          {/* Sliders */}
          <div className="grid gap-4 sm:grid-cols-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-700 dark:text-slate-300">Khách hàng hoạt động</span>
                <span className="text-indigo-600 dark:text-indigo-400">
                  {customers.toLocaleString('vi-VN')} users
                </span>
              </div>
              <input
                type="range"
                min={50000}
                max={600000}
                step={10000}
                value={customers}
                onChange={(e) => {
                  setCustomers(Number(e.target.value));
                  markSlider('customers');
                }}
                className="w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-700 dark:text-slate-300">Đơn hàng / ngày</span>
                <span className="text-indigo-600 dark:text-indigo-400">
                  {ordersPerDay.toLocaleString('vi-VN')} đơn/ngày
                </span>
              </div>
              <input
                type="range"
                min={10000}
                max={250000}
                step={5000}
                value={ordersPerDay}
                onChange={(e) => {
                  setOrdersPerDay(Number(e.target.value));
                  markSlider('orders');
                }}
                className="w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-700 dark:text-slate-300">Kích thước ảnh trung bình</span>
                <span className="text-amber-600 dark:text-amber-400">{imageSizeKB} KB / ảnh</span>
              </div>
              <input
                type="range"
                min={50}
                max={1000}
                step={50}
                value={imageSizeKB}
                onChange={(e) => {
                  setImageSizeKB(Number(e.target.value));
                  markSlider('image');
                }}
                className="w-full accent-amber-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-700 dark:text-slate-300">Sức chịu tải QPS / Server</span>
                <span className="text-emerald-600 dark:text-emerald-400">{qpsPerServer} QPS/server</span>
              </div>
              <input
                type="range"
                min={150}
                max={1500}
                step={50}
                value={qpsPerServer}
                onChange={(e) => {
                  setQpsPerServer(Number(e.target.value));
                  markSlider('qps');
                }}
                className="w-full accent-emerald-600"
              />
            </div>
          </div>

          {/* 4 Live Capacity Cards */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 space-y-1">
              <div className="text-[11px] font-bold uppercase text-slate-500 flex items-center gap-1">
                <HardDrive className="w-3.5 h-3.5 text-indigo-500" /> Text Storage (3 năm)
              </div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
                ~{scaleMetrics.totalText3YrGB.toFixed(1)} GB
              </div>
              <div className="text-[11px] text-slate-500">
                1 KB/đơn × 365 × 3 + hồ sơ KH
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 space-y-1">
              <div className="text-[11px] font-bold uppercase text-slate-500 flex items-center gap-1">
                <HardDrive className="w-3.5 h-3.5 text-amber-500" /> Image Storage / ngày
              </div>
              <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400">
                ~{scaleMetrics.imagePerDayGB.toFixed(1)} GB
              </div>
              <div className="text-[11px] text-slate-500">
                3 năm ≈ {scaleMetrics.image3YrTB.toFixed(1)} TB (lưu trên S3 + CDN)
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 space-y-1">
              <div className="text-[11px] font-bold uppercase text-slate-500 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-rose-500" /> Redis Cache (80/20)
              </div>
              <div className="text-2xl font-extrabold text-rose-600 dark:text-rose-400">
                ~{scaleMetrics.redisParetoGB.toFixed(1)} GB
              </div>
              <div className="text-[11px] text-slate-500">
                20% dữ liệu nóng phục vụ 80% traffic
              </div>
            </div>

            <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/20 space-y-1">
              <div className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                <Server className="w-3.5 h-3.5" /> Server ở tải 60–70%
              </div>
              <div className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-300">
                {scaleMetrics.baseServers} servers
              </div>
              <div className="text-[11px] text-slate-600 dark:text-slate-400">
                Peak ~{scaleMetrics.estimatedPeakQps} QPS • Load {scaleMetrics.actualLoadPct}%
              </div>
            </div>
          </div>

          {/* Utilization Sweet Spot vs Auto-scale Bar */}
          <div className="rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 p-3.5 space-y-2">
            <div className="flex flex-wrap justify-between text-xs font-semibold">
              <span className="text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-emerald-500" /> Quy tắc vận hành: Tải ổn định{' '}
                <strong className="text-emerald-600">60–70%</strong> | Auto-scale HPA kích hoạt ở{' '}
                <strong className="text-amber-600">80–90%</strong> ({scaleMetrics.autoScaleTriggerQps} QPS)
              </span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">
                Hiện tại: {scaleMetrics.actualLoadPct}%
              </span>
            </div>
            <div className="relative h-4 rounded-full overflow-hidden flex bg-slate-200 dark:bg-slate-700">
              <div className="w-[60%] bg-sky-400/70" title="0-60%: Dư tài nguyên" />
              <div className="w-[10%] bg-emerald-500" title="60-70%: Sweet Spot" />
              <div className="w-[10%] bg-amber-400" title="70-80%: Chuẩn bị mở rộng" />
              <div className="w-[10%] bg-orange-500" title="80-90%: Ngưỡng Auto-Scale" />
              <div className="w-[10%] bg-rose-600" title="90-100%: Quá tải!" />
              <div
                className="absolute top-0 bottom-0 w-1 bg-slate-950 dark:bg-white shadow"
                style={{ left: `${Math.min(98, scaleMetrics.actualLoadPct)}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>0%</span>
              <span>60–70% Sweet Spot</span>
              <span>80–90% Auto-Scale Trigger</span>
              <span>100%</span>
            </div>
          </div>
        </div>

        {/* Section 2: 7-SPOF Chaos Monkey Simulator */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-rose-500" />
                <h3 className="font-bold text-slate-900 dark:text-white">
                  2. 7-SPOF Chaos Monkey Simulator ({recoveredCount}/{SPOF_CATALOG.length} đã ứng cứu)
                </h3>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Đánh sập từng thành phần kiến trúc và chọn đúng cơ chế ứng cứu để khôi phục 100% uptime.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border ${
                  uptimePct === 100
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                    : 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800'
                }`}
              >
                System Uptime: {uptimePct}%
              </div>
              <button
                type="button"
                onClick={handleChaosAll}
                className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1"
              >
                <Flame className="w-3.5 h-3.5" /> Đánh sập toàn bộ
              </button>
            </div>
          </div>

          {/* Uptime bar */}
          <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                uptimePct === 100 ? 'bg-emerald-500' : uptimePct >= 70 ? 'bg-amber-500' : 'bg-rose-600'
              }`}
              style={{ width: `${uptimePct}%` }}
            />
          </div>

          {/* 7 SPOF Cards */}
          <div className="grid gap-3 md:grid-cols-2">
            {SPOF_CATALOG.map((spof, idx) => {
              const st = statuses[spof.id];
              const wrongMsg = wrongAttempts[spof.id];
              return (
                <div
                  key={spof.id}
                  className={`p-4 rounded-xl border transition-all space-y-3 ${
                    st === 'down'
                      ? 'border-rose-400 dark:border-rose-700 bg-rose-50/70 dark:bg-rose-950/30'
                      : st === 'recovered'
                        ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        SPOF #{idx + 1} • {spof.tier}
                      </div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {spof.component}
                      </div>
                    </div>
                    {st === 'healthy' && (
                      <button
                        type="button"
                        onClick={() => handleKnockDown(spof.id)}
                        className="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold shrink-0"
                      >
                        Đánh sập
                      </button>
                    )}
                    {st === 'down' && (
                      <span className="px-2 py-1 rounded-lg bg-rose-600 text-white text-[10px] font-extrabold animate-pulse">
                        DOWN
                      </span>
                    )}
                    {st === 'recovered' && (
                      <span className="px-2 py-1 rounded-lg bg-emerald-600 text-white text-[10px] font-extrabold flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" /> RECOVERED
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400">{spof.incident}</p>

                  {st === 'down' && (
                    <div className="space-y-2">
                      <div className="text-[11px] font-bold text-rose-700 dark:text-rose-300">
                        Chọn cơ chế ứng cứu phù hợp:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {RECOVERY_OPTIONS.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handlePickRecovery(spof, opt.id)}
                            className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-[11px] font-semibold text-slate-800 dark:text-slate-200 transition-colors"
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                      {wrongMsg && (
                        <div className="text-[11px] text-rose-700 dark:text-rose-300 flex items-start gap-1.5 font-medium">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <span>{wrongMsg}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {st === 'recovered' && (
                    <div className="rounded-lg bg-emerald-100/70 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 p-2.5 text-xs text-emerald-900 dark:text-emerald-200">
                      <span className="font-bold">
                        ✓ {RECOVERY_OPTIONS.find((o) => o.id === spof.bestRecovery)?.label}:{' '}
                      </span>
                      {spof.explain}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {allDone && (
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-3.5 flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              Chúc mừng! Hệ thống Pizza Place v2 đã đạt 100% uptime sau khi vượt qua toàn bộ 7-SPOF Chaos Monkey.
            </div>
          )}
        </div>
      </div>
    </LabShell>
  );
};
