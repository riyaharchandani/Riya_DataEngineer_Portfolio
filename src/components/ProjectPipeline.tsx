import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  BarChart3,
  Box,
  CheckCircle2,
  Database,
  FileJson,
  Filter,
  GitBranch,
  Layers,
  ScanSearch,
  ShieldCheck,
  Table2,
  Terminal,
  Workflow,
} from 'lucide-react';

interface PipelineStage {
  id: string;
  label: string;
  sublabel: string;
  detail: string;
  icon: typeof FileJson;
  tone: 'blue' | 'cyan' | 'amber';
}

const ECOMMERCE_STAGES: PipelineStage[] = [
  {
    id: 'raw-json',
    label: 'Raw JSON Data',
    sublabel: 'E-Commerce Logs',
    detail: 'Source e-commerce user-activity logs captured in raw JSON format.',
    icon: FileJson,
    tone: 'cyan',
  },
  {
    id: 'python-ingest',
    label: 'Python Data Ingestion',
    sublabel: 'Automated Extract',
    detail: 'Python ingestion script reads incoming raw JSON logs on a daily schedule.',
    icon: Terminal,
    tone: 'blue',
  },
  {
    id: 'pandas-transform',
    label: 'Pandas Transformation',
    sublabel: 'Flatten & Structure',
    detail: 'Pandas flattens nested JSON events into structured tabular records.',
    icon: Layers,
    tone: 'cyan',
  },
  {
    id: 'clean-validate',
    label: 'Data Cleaning & Validation',
    sublabel: 'Types & Logging',
    detail: 'Applies cleaning rules, data type validations and execution logging.',
    icon: ShieldCheck,
    tone: 'blue',
  },
  {
    id: 'postgresql',
    label: 'PostgreSQL Database',
    sublabel: 'Normalized Schema',
    detail: 'Loads validated records into normalized relational schemas in PostgreSQL.',
    icon: Database,
    tone: 'cyan',
  },
  {
    id: 'metrics',
    label: 'Analytical Metrics',
    sublabel: 'Daily Reporting',
    detail: 'Supports daily transaction metrics and analytical query performance.',
    icon: BarChart3,
    tone: 'blue',
  },
];

const QUALITY_SPINE: PipelineStage[] = [
  {
    id: 'incoming',
    label: 'Incoming Dataset',
    sublabel: 'Batch Input',
    detail: 'New incoming datasets enter the automated validation pipeline.',
    icon: Table2,
    tone: 'cyan',
  },
  {
    id: 'validation',
    label: 'Data Validation',
    sublabel: 'Rule Engine',
    detail: 'Automated Python and Pandas framework audits records against defined checks.',
    icon: ShieldCheck,
    tone: 'blue',
  },
  {
    id: 'null-dup',
    label: 'Null & Duplicate Checks',
    sublabel: 'Integrity Audit',
    detail: 'Identifies missing null values and duplicate records across incoming batches.',
    icon: Filter,
    tone: 'cyan',
  },
  {
    id: 'schema-drift',
    label: 'Schema Drift Detection',
    sublabel: 'Structure Check',
    detail: 'Detects unexpected column or schema changes before records move downstream.',
    icon: ScanSearch,
    tone: 'blue',
  },
];

const QUALITY_BRANCHES: PipelineStage[] = [
  {
    id: 'valid-path',
    label: 'Valid Records → Main Processing',
    sublabel: 'Uninterrupted Flow',
    detail: 'Records passing every check continue smoothly into main pipeline execution.',
    icon: CheckCircle2,
    tone: 'cyan',
  },
  {
    id: 'invalid-path',
    label: 'Invalid Records → Error Log Table',
    sublabel: 'Isolated Exception',
    detail: 'Malformed rows are routed to a PostgreSQL error-log table without stopping the main pipeline.',
    icon: AlertTriangle,
    tone: 'amber',
  },
];

const QUALITY_FINAL: PipelineStage = {
  id: 'alerts',
  label: 'Anomaly Analysis & Alerts',
  sublabel: 'SQL RCA & Summary Alerts',
  detail:
    'SQL queries and Python scripts run root-cause analysis (RCA) on anomalous batches and send summary alerts for threshold breaches or pipeline failures.',
  icon: Activity,
  tone: 'amber',
};

function getToneClasses(tone: PipelineStage['tone'], isActive: boolean) {
  if (tone === 'amber') {
    return {
      card: isActive
        ? 'border-amber-400/70 bg-amber-500/[0.11]'
        : 'border-amber-500/35 bg-[#080D1A]/85 hover:border-amber-400/60',
      icon: 'border-amber-500/35 bg-amber-500/10 text-amber-300',
      dot: 'bg-amber-400',
      badge: 'text-amber-300',
    };
  }
  if (tone === 'cyan') {
    return {
      card: isActive
        ? 'border-[#22D3EE]/80 bg-[#22D3EE]/[0.10]'
        : 'border-[#23334D] bg-[#080D1A]/85 hover:border-[#22D3EE]/55',
      icon: 'border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]',
      dot: 'bg-[#22D3EE]',
      badge: 'text-[#22D3EE]',
    };
  }
  return {
    card: isActive
      ? 'border-[#3B82F6]/80 bg-[#3B82F6]/[0.12]'
      : 'border-[#23334D] bg-[#080D1A]/85 hover:border-[#3B82F6]/55',
    icon: 'border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#60A5FA]',
    dot: 'bg-[#3B82F6]',
    badge: 'text-[#60A5FA]',
  };
}

interface ProjectPipelineProps {
  type: 'ecommerce-etl' | 'data-quality';
}

export function ProjectPipeline({ type }: ProjectPipelineProps) {
  if (type === 'ecommerce-etl') {
    return <EcommercePipelineDiagram />;
  }
  return <DataQualityPipelineDiagram />;
}

function EcommercePipelineDiagram() {
  const [selectedId, setSelectedId] = useState<string>(ECOMMERCE_STAGES[0].id);
  const prefersReducedMotion = useReducedMotion();
  const activeStage =
    ECOMMERCE_STAGES.find((stage) => stage.id === selectedId) ?? ECOMMERCE_STAGES[0];

  return (
    <div className="rounded-xl border border-[#23334D] bg-[#080D1A]/75 p-4 sm:p-5">
      {/* Execution Environment Header: Docker */}
      <div className="rounded-xl border border-dashed border-[#3B82F6]/45 bg-[#0D1526]/60 p-3.5 sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-wider text-[#60A5FA] uppercase">
            <Box className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Execution Environment: Docker</span>
          </div>
          <span className="font-mono text-[10px] tracking-wider text-[#64748B] uppercase">
            Click a stage to inspect
          </span>
        </div>

        {/* Orchestration Layer: Apache Airflow */}
        <div className="mb-4 rounded-lg border border-[#22D3EE]/35 bg-[#111D32]/90 px-3.5 py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2">
              <Workflow className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-semibold tracking-wide text-[#F8FAFC]">
                Apache Airflow
              </span>
              <span className="hidden text-xs text-[#64748B] sm:inline">|</span>
              <span className="text-[11px] text-[#94A3B8]">
                Workflow Orchestration &amp; Daily Task Dependencies
              </span>
            </div>
            <motion.span
              className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#22D3EE] uppercase"
              animate={prefersReducedMotion ? undefined : { opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" aria-hidden="true" />
              <span>Scheduled Daily</span>
            </motion.span>
          </div>
        </div>

        {/* 6-Stage Flow Grid */}
        <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
          {ECOMMERCE_STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = stage.id === selectedId;
            const tone = getToneClasses(stage.tone, isActive);

            return (
              <div key={stage.id} className="relative flex flex-col">
                <button
                  type="button"
                  onClick={() => setSelectedId(stage.id)}
                  className={`group flex h-full w-full items-start gap-3 rounded-lg border p-3 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${tone.card}`}
                  aria-pressed={isActive}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${tone.icon}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] text-[#64748B]">
                        0{idx + 1}
                      </span>
                      {idx < ECOMMERCE_STAGES.length - 1 ? (
                        <ArrowRight
                          className="hidden h-3 w-3 text-[#64748B] xl:inline"
                          aria-hidden="true"
                        />
                      ) : null}
                    </div>
                    <p className="mt-0.5 text-[12.5px] font-semibold leading-snug text-[#F8FAFC]">
                      {stage.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#94A3B8]">
                      {stage.sublabel}
                    </p>
                  </div>
                </button>

                {/* Mobile vertical connector */}
                {idx < ECOMMERCE_STAGES.length - 1 && (
                  <div
                    className="flex justify-center py-0.5 text-[#3B82F6]/60 sm:hidden"
                    aria-hidden="true"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Selected stage detail bar */}
        <div className="mt-3.5 flex items-start gap-2.5 rounded-lg border border-[#23334D] bg-[#080D1A]/90 px-3.5 py-2.5">
          <span
            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE]"
            aria-hidden="true"
          />
          <p className="text-xs leading-relaxed text-[#CBD5E1]">
            <span className="font-semibold text-[#F8FAFC]">{activeStage.label}:</span>{' '}
            {activeStage.detail}
          </p>
        </div>
      </div>
    </div>
  );
}

function DataQualityPipelineDiagram() {
  const [selectedId, setSelectedId] = useState<string>(QUALITY_SPINE[0].id);
  const allStages = [...QUALITY_SPINE, ...QUALITY_BRANCHES, QUALITY_FINAL];
  const activeStage =
    allStages.find((stage) => stage.id === selectedId) ?? QUALITY_SPINE[0];

  return (
    <div className="rounded-xl border border-[#23334D] bg-[#080D1A]/75 p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-wider text-[#22D3EE] uppercase">
          <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Data Quality &amp; Exception Routing Flow</span>
        </div>
        <span className="font-mono text-[10px] tracking-wider text-[#64748B] uppercase">
          Click a node to inspect
        </span>
      </div>

      {/* Main Sequential Validation Checks */}
      <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
        {QUALITY_SPINE.map((stage, idx) => {
          const Icon = stage.icon;
          const isActive = stage.id === selectedId;
          const tone = getToneClasses(stage.tone, isActive);

          return (
            <div key={stage.id} className="flex flex-col">
              <button
                type="button"
                onClick={() => setSelectedId(stage.id)}
                className={`flex h-full w-full flex-col rounded-lg border p-3 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${tone.card}`}
                aria-pressed={isActive}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-lg border ${tone.icon}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[10px] text-[#64748B]">
                    0{idx + 1}
                  </span>
                </div>
                <p className="mt-2.5 text-[12.5px] font-semibold leading-snug text-[#F8FAFC]">
                  {stage.label}
                </p>
                <p className="mt-0.5 text-[11px] text-[#94A3B8]">
                  {stage.sublabel}
                </p>
              </button>

              {idx < QUALITY_SPINE.length - 1 && (
                <div
                  className="flex justify-center py-0.5 text-[#3B82F6]/60 sm:hidden"
                  aria-hidden="true"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Split connector indicator */}
      <div
        className="my-2.5 flex items-center justify-center gap-3 font-mono text-[10px] tracking-wider text-[#64748B] uppercase"
        aria-hidden="true"
      >
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#22D3EE]/35 to-[#22D3EE]/35" />
        <ArrowDown className="h-3.5 w-3.5 text-[#22D3EE]" />
        <span>Validation Outcome Routing</span>
        <ArrowDown className="h-3.5 w-3.5 text-amber-400" />
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-amber-400/35 to-amber-400/35" />
      </div>

      {/* Two Parallel Paths */}
      <div className="grid gap-2.5 sm:grid-cols-2">
        {QUALITY_BRANCHES.map((branch) => {
          const Icon = branch.icon;
          const isActive = branch.id === selectedId;
          const tone = getToneClasses(branch.tone, isActive);

          return (
            <button
              key={branch.id}
              type="button"
              onClick={() => setSelectedId(branch.id)}
              className={`flex items-start gap-3 rounded-lg border p-3.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${tone.card}`}
              aria-pressed={isActive}
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${tone.icon}`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className={`font-mono text-[10px] font-medium uppercase ${tone.badge}`}>
                  {branch.tone === 'amber' ? 'Quarantine Path' : 'Healthy Path'}
                </p>
                <p className="mt-0.5 text-[12.5px] font-semibold leading-snug text-[#F8FAFC]">
                  {branch.label}
                </p>
                <p className="mt-0.5 text-[11px] text-[#94A3B8]">
                  {branch.sublabel}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Downstream Analysis & Alerting Node */}
      <div className="mt-2.5 flex justify-center text-amber-400/70" aria-hidden="true">
        <ArrowDown className="h-3.5 w-3.5" />
      </div>

      <button
        type="button"
        onClick={() => setSelectedId(QUALITY_FINAL.id)}
        className={`mt-1 flex w-full items-center gap-3 rounded-lg border p-3.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
          getToneClasses('amber', selectedId === QUALITY_FINAL.id).card
        }`}
        aria-pressed={selectedId === QUALITY_FINAL.id}
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-500/35 bg-amber-500/10 text-amber-300">
          <Activity className="h-4 w-4" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-semibold text-[#F8FAFC]">
            {QUALITY_FINAL.label}
          </p>
          <p className="text-[11px] text-[#94A3B8]">{QUALITY_FINAL.sublabel}</p>
        </div>
      </button>

      {/* Selected node description */}
      <div className="mt-3.5 flex items-start gap-2.5 rounded-lg border border-[#23334D] bg-[#0D1526]/85 px-3.5 py-2.5">
        <span
          className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
            activeStage.tone === 'amber' ? 'bg-amber-400' : 'bg-[#22D3EE]'
          }`}
          aria-hidden="true"
        />
        <p className="text-xs leading-relaxed text-[#CBD5E1]">
          <span className="font-semibold text-[#F8FAFC]">{activeStage.label}:</span>{' '}
          {activeStage.detail}
        </p>
      </div>
    </div>
  );
}
