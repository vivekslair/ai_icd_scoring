import { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  Bell,
  Building2,
  CalendarDays,
  Check,
  ChevronRight,
  ClipboardCheck,
  Database,
  Download,
  Edit3,
  Eye,
  FileCheck2,
  FileText,
  FlaskConical,
  HeartPulse,
  History,
  LayoutDashboard,
  Menu,
  Pill,
  Save,
  Search,
  ShieldCheck,
  Stethoscope,
  UserRound,
  X,
  XCircle
} from "lucide-react";
import { patientRecords } from "./data/mockData";
import type {
  CodeStatus,
  IcdCodeSuggestion,
  MissedDiagnosis,
  PatientRecord
} from "./types/clinical";

const tabs = [
  "EMR Overview",
  "Doctor Notes",
  "Nursing Notes",
  "Lab Results",
  "Medications",
  "Discharge Summary",
  "ICD Coding Assistant"
] as const;

type Tab = (typeof tabs)[number];
type AppSection =
  | "Patient Search"
  | "ICD Workspace"
  | "AI Discharge Summary"
  | "Billing Queue"
  | "Audit Center";

const statusStyles: Record<CodeStatus, string> = {
  Suggested: "bg-blue-50 text-blue-700 ring-blue-200",
  Accepted: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Rejected: "bg-rose-50 text-rose-700 ring-rose-200",
  Edited: "bg-amber-50 text-amber-800 ring-amber-200"
};

function formatDate(date: string) {
  return date.startsWith("Expected")
    ? date
    : new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      }).format(new Date(date));
}

function App() {
  const [activeSection, setActiveSection] = useState<AppSection>("Patient Search");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>("ICD Coding Assistant");
  const [drawerCode, setDrawerCode] = useState<IcdCodeSuggestion | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [codeStatuses, setCodeStatuses] = useState<Record<string, CodeStatus>>(() =>
    Object.fromEntries(
      patientRecords.flatMap((record) =>
        record.icdSuggestions.map((code) => [code.id, code.status] as const)
      )
    )
  );

  const selectedRecord = patientRecords.find((record) => record.patient.id === selectedId);

  const filteredRecords = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return patientRecords;
    return patientRecords.filter(({ patient }) =>
      [patient.id, patient.name, patient.phone].some((value) =>
        value.toLowerCase().includes(needle)
      )
    );
  }, [query]);

  const updateCodeStatus = (codeId: string, status: CodeStatus) => {
    setCodeStatuses((current) => ({ ...current, [codeId]: status }));
  };

  const selectPatient = (record: PatientRecord) => {
    setSelectedId(record.patient.id);
    setActiveSection("ICD Workspace");
    setActiveTab("ICD Coding Assistant");
    setDrawerCode(null);
  };

  const navigate = (section: AppSection) => {
    setActiveSection(section);
    setDrawerCode(null);
    if (section === "Patient Search") {
      setSelectedId(null);
      return;
    }
    if (!selectedId) {
      setSelectedId(patientRecords[0].patient.id);
    }
    if (section === "ICD Workspace") {
      setActiveTab("ICD Coding Assistant");
    }
    setMobileNavOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex min-h-screen">
        <Sidebar
          selectedRecord={selectedRecord}
          activeSection={activeSection}
          onNavigate={navigate}
          open={mobileNavOpen}
          onClose={() => setMobileNavOpen(false)}
        />
        <main className="min-w-0 flex-1">
          <TopBar onMenu={() => setMobileNavOpen(true)} />
          {activeSection === "Patient Search" ? (
            <PatientSearch
              records={filteredRecords}
              query={query}
              onQueryChange={setQuery}
              onSelect={selectPatient}
            />
          ) : selectedRecord && activeSection === "ICD Workspace" ? (
            <Workspace
              record={selectedRecord}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              onBack={() => navigate("Patient Search")}
              codeStatuses={codeStatuses}
              onStatusChange={updateCodeStatus}
              onViewEvidence={setDrawerCode}
              onAddMissed={(diagnosis) => {
                setActiveTab("ICD Coding Assistant");
                alert(`Added ${diagnosis.suggestedCode} to suggested codes for review.`);
              }}
            />
          ) : selectedRecord ? (
            <SectionPage
              section={activeSection}
              record={selectedRecord}
              codeStatuses={codeStatuses}
              onOpenWorkspace={() => navigate("ICD Workspace")}
            />
          ) : (
            <PatientSearch
              records={filteredRecords}
              query={query}
              onQueryChange={setQuery}
              onSelect={selectPatient}
            />
          )}
        </main>
      </div>
      <EvidenceDrawer code={drawerCode} onClose={() => setDrawerCode(null)} />
    </div>
  );
}

function Sidebar({
  selectedRecord,
  activeSection,
  onNavigate,
  open,
  onClose
}: {
  selectedRecord?: PatientRecord;
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  open: boolean;
  onClose: () => void;
}) {
  const navItems: Array<[AppSection, typeof Search]> = [
    ["Patient Search", Search],
    ["ICD Workspace", ClipboardCheck],
    ["AI Discharge Summary", FileText],
    ["Billing Queue", ShieldCheck],
    ["Audit Center", History]
  ];

  const content = (
    <aside className="flex h-full w-72 flex-col border-r border-slate-200 bg-white">
      <div className="border-b border-slate-200 p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-clinical-600 text-white">
            <HeartPulse size={24} />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500">Arcus Air HIS</p>
            <h1 className="text-lg font-bold text-slate-950">AI Coding</h1>
          </div>
        </div>
      </div>
      <nav className="space-y-1 p-4">
        {navItems.map(([label, Icon]) => (
          <button
            className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-medium transition ${
              activeSection === label
                ? "bg-clinical-50 text-clinical-700"
                : "text-slate-600 hover:bg-slate-100"
            }`}
            key={label}
            onClick={() => onNavigate(label)}
            type="button"
          >
            <Icon size={18} />
            {label}
            {label !== "Patient Search" && !selectedRecord ? (
              <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-500">
                Demo
              </span>
            ) : null}
          </button>
        ))}
      </nav>
      <div className="mt-auto border-t border-slate-200 p-4">
        <div className="rounded-lg bg-slate-50 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
            <Database size={16} />
            Near real-time EMR
          </div>
          <p className="mt-2 text-xs leading-5 text-slate-500">
            Reading replicated MongoDB clinical data from IQVIA Arcus Air HIS.
          </p>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:block">{content}</div>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button className="absolute inset-0 bg-slate-900/40" onClick={onClose} type="button" />
          <div className="relative h-full">{content}</div>
        </div>
      )}
    </>
  );
}

function TopBar({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur md:px-8">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            className="focus-ring rounded-md p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            onClick={onMenu}
            type="button"
            aria-label="Open navigation"
          >
            <Menu size={20} />
          </button>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-clinical-700">
              AI Clinical Documentation Platform
            </p>
            <h2 className="text-xl font-bold text-slate-950">ICD Coding Assistant</h2>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            className="focus-ring hidden rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 sm:flex"
            type="button"
          >
            <Bell size={16} />
          </button>
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
            <div className="h-8 w-8 rounded-full bg-clinical-100 text-center text-sm font-bold leading-8 text-clinical-700">
              AR
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-slate-800">Anjali Rao</p>
              <p className="text-xs text-slate-500">Senior Medical Coder</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function PatientSearch({
  records,
  query,
  onQueryChange,
  onSelect
}: {
  records: PatientRecord[];
  query: string;
  onQueryChange: (value: string) => void;
  onSelect: (record: PatientRecord) => void;
}) {
  return (
    <section className="p-4 md:p-8">
      <div className="mb-6 max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-clinical-700">
          Patient selection
        </p>
        <h2 className="mt-2 text-3xl font-bold text-slate-950">Find a patient coding case</h2>
        <p className="mt-3 max-w-2xl text-slate-600">
          Search replicated Arcus Air HIS records and open the ICD coding workspace for admitted
          or discharged patients.
        </p>
      </div>
      <div className="panel p-4 md:p-5">
        <label className="relative block">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            className="focus-ring w-full rounded-lg border border-slate-200 bg-white py-3 pl-12 pr-4 text-slate-900 placeholder:text-slate-400"
            placeholder="Search by Patient ID, name, or phone number"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
          />
        </label>
      </div>
      <div className="mt-6 grid gap-4">
        {records.map((record) => (
          <button
            key={record.patient.id}
            className="panel group w-full p-5 text-left transition hover:-translate-y-0.5 hover:border-clinical-200 hover:shadow-lg"
            onClick={() => onSelect(record)}
            type="button"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-clinical-50 text-clinical-700">
                  <UserRound size={24} />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold text-slate-950">{record.patient.name}</h3>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        record.patient.status === "Discharged"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {record.patient.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">
                    {record.patient.id} • {record.patient.age}/{record.patient.gender} •{" "}
                    {record.patient.phone}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium text-slate-500">
                    <span className="rounded-md bg-slate-100 px-2.5 py-1">
                      {record.patient.department}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2.5 py-1">
                      {record.patient.consultant}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2.5 py-1">
                      {record.patient.ward}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between gap-4 md:justify-end">
                <div className="text-sm text-slate-500">
                  <p>Admitted {formatDate(record.patient.admissionDate)}</p>
                  <p>Discharge {formatDate(record.patient.dischargeDate)}</p>
                </div>
                <ChevronRight className="text-slate-400 transition group-hover:text-clinical-600" />
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

function SectionPage({
  section,
  record,
  codeStatuses,
  onOpenWorkspace
}: {
  section: AppSection;
  record: PatientRecord;
  codeStatuses: Record<string, CodeStatus>;
  onOpenWorkspace: () => void;
}) {
  const codes = record.icdSuggestions.map((code) => ({
    ...code,
    status: codeStatuses[code.id] ?? code.status
  }));

  if (section === "AI Discharge Summary") {
    return (
      <section className="p-4 md:p-8">
        <SectionTitle
          icon={<FileText size={24} />}
          eyebrow="AI documentation"
          title="AI Discharge Summary Assistant"
          description="Companion module view showing the selected patient's discharge summary context for coding review."
        />
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="panel p-5">
            <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-950">{record.patient.name}</h3>
                <p className="mt-1 text-sm text-slate-500">
                  {record.patient.id} • {record.patient.department} • {record.patient.consultant}
                </p>
              </div>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-700">
                {record.patient.status}
              </span>
            </div>
            <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold uppercase text-slate-500">Current summary</p>
              <p className="mt-3 leading-7 text-slate-700">{record.dischargeSummary}</p>
            </div>
            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              <InfoCard title="Final Diagnoses" items={record.overview.finalDiagnosis} />
              <InfoCard title="Coding-Relevant History" items={record.overview.history} />
            </div>
          </div>
          <div className="space-y-4">
            <div className="panel p-5">
              <h3 className="text-lg font-bold text-slate-950">Documentation Readiness</h3>
              <div className="mt-4 space-y-3">
                {[
                  ["Clinical summary", "Ready"],
                  ["Medication reconciliation", "Ready"],
                  ["ICD coding cross-check", `${codes.length} suggestions`],
                  ["Doctor approval", "Pending"]
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                    <span className="text-sm font-semibold text-slate-600">{label}</span>
                    <span className="text-sm font-bold text-slate-950">{value}</span>
                  </div>
                ))}
              </div>
            </div>
            <button
              className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-md bg-clinical-600 px-4 py-3 text-sm font-bold text-white hover:bg-clinical-700"
              onClick={onOpenWorkspace}
              type="button"
            >
              <ClipboardCheck size={17} />
              Open ICD Coding Workspace
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (section === "Billing Queue") {
    return (
      <section className="p-4 md:p-8">
        <SectionTitle
          icon={<ShieldCheck size={24} />}
          eyebrow="Revenue cycle"
          title="Billing Queue"
          description="Mock billing worklist showing coding status, payer context, and export readiness."
        />
        <div className="panel overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Patient</th>
                  <th className="px-5 py-3">Department</th>
                  <th className="px-5 py-3">Payer</th>
                  <th className="px-5 py-3">Accepted Codes</th>
                  <th className="px-5 py-3">Pending</th>
                  <th className="px-5 py-3">Queue Status</th>
                  <th className="px-5 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {patientRecords.map((item) => {
                  const itemCodes = item.icdSuggestions.map((code) => ({
                    ...code,
                    status: codeStatuses[code.id] ?? code.status
                  }));
                  const accepted = itemCodes.filter((code) => code.status === "Accepted").length;
                  const pending = itemCodes.filter(
                    (code) => code.status === "Suggested" || code.status === "Edited"
                  ).length;
                  return (
                    <tr key={item.patient.id}>
                      <td className="px-5 py-4">
                        <p className="font-bold text-slate-950">{item.patient.name}</p>
                        <p className="mt-1 text-xs text-slate-500">{item.patient.id}</p>
                      </td>
                      <td className="px-5 py-4 text-slate-700">{item.patient.department}</td>
                      <td className="px-5 py-4 text-slate-700">{item.patient.payer}</td>
                      <td className="px-5 py-4 font-bold text-emerald-700">{accepted}</td>
                      <td className="px-5 py-4 font-bold text-amber-700">{pending}</td>
                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                            pending ? "bg-amber-50 text-amber-800" : "bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {pending ? "Coder review" : "Ready to export"}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <button
                          className="focus-ring rounded-md border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                          onClick={onOpenWorkspace}
                          type="button"
                        >
                          Review
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="p-4 md:p-8">
      <SectionTitle
        icon={<History size={24} />}
        eyebrow="Governance"
        title="Audit Center"
        description="Centralized audit trail for AI suggestions, coder decisions, doctor approval, and export events."
      />
      <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
        <div className="panel p-5">
          <h3 className="text-lg font-bold text-slate-950">Audit Filters</h3>
          <div className="mt-4 space-y-3">
            {["AI generated suggestions", "Coder reviewed code", "Doctor approved code", "Code exported"].map(
              (label) => (
                <div key={label} className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
                  <LayoutDashboard size={16} className="text-clinical-700" />
                  <span className="text-sm font-semibold text-slate-700">{label}</span>
                </div>
              )
            )}
          </div>
        </div>
        <AuditTrail record={record} />
      </div>
    </section>
  );
}

function SectionTitle({
  icon,
  eyebrow,
  title,
  description
}: {
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6 flex max-w-4xl items-start gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-clinical-50 text-clinical-700">
        {icon}
      </div>
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-clinical-700">{eyebrow}</p>
        <h2 className="mt-1 text-3xl font-bold text-slate-950">{title}</h2>
        <p className="mt-2 text-slate-600">{description}</p>
      </div>
    </div>
  );
}

function Workspace({
  record,
  activeTab,
  onTabChange,
  onBack,
  codeStatuses,
  onStatusChange,
  onViewEvidence,
  onAddMissed
}: {
  record: PatientRecord;
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
  onBack: () => void;
  codeStatuses: Record<string, CodeStatus>;
  onStatusChange: (codeId: string, status: CodeStatus) => void;
  onViewEvidence: (code: IcdCodeSuggestion) => void;
  onAddMissed: (diagnosis: MissedDiagnosis) => void;
}) {
  const codes = record.icdSuggestions.map((code) => ({
    ...code,
    status: codeStatuses[code.id] ?? code.status
  }));
  const metrics = {
    suggested: codes.length,
    accepted: codes.filter((code) => code.status === "Accepted").length,
    pending: codes.filter((code) => code.status === "Suggested" || code.status === "Edited").length,
    missed: record.missedDiagnoses.length,
    confidence: Math.round(codes.reduce((sum, code) => sum + code.confidence, 0) / codes.length)
  };

  return (
    <section className="p-4 md:p-8">
      <button
        className="focus-ring mb-4 inline-flex items-center gap-2 rounded-md px-2 py-1.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
        onClick={onBack}
        type="button"
      >
        <ArrowLeft size={16} />
        Back to patient search
      </button>
      <PatientHeader record={record} />
      <Metrics metrics={metrics} />
      <div className="mt-6 overflow-x-auto border-b border-slate-200">
        <div className="flex min-w-max gap-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`border-b-2 px-4 py-3 text-sm font-semibold transition ${
                activeTab === tab
                  ? "border-clinical-600 text-clinical-700"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
              onClick={() => onTabChange(tab)}
              type="button"
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-6">
        {activeTab === "ICD Coding Assistant" ? (
          <IcdAssistant
            record={record}
            codes={codes}
            onStatusChange={onStatusChange}
            onViewEvidence={onViewEvidence}
            onAddMissed={onAddMissed}
          />
        ) : (
          <ClinicalTab record={record} tab={activeTab} />
        )}
      </div>
    </section>
  );
}

function PatientHeader({ record }: { record: PatientRecord }) {
  const details = [
    ["Patient ID", record.patient.id, BadgeCheck],
    ["Age/Gender", `${record.patient.age} / ${record.patient.gender}`, UserRound],
    ["Admission", formatDate(record.patient.admissionDate), CalendarDays],
    ["Discharge", formatDate(record.patient.dischargeDate), CalendarDays],
    ["Consultant", record.patient.consultant, Stethoscope],
    ["Department", record.patient.department, Building2]
  ] as const;

  return (
    <div className="panel overflow-hidden">
      <div className="border-b border-slate-200 bg-gradient-to-r from-clinical-700 to-sky-600 p-5 text-white">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-100">Coding workspace</p>
            <h2 className="mt-1 text-2xl font-bold">{record.patient.name}</h2>
            <p className="mt-2 text-sm text-blue-50">
              {record.patient.ward} • {record.patient.payer}
            </p>
          </div>
          <div className="rounded-md bg-white/15 px-3 py-2 text-sm font-semibold backdrop-blur">
            Human approval required before export
          </div>
        </div>
      </div>
      <div className="grid gap-3 p-5 sm:grid-cols-2 xl:grid-cols-6">
        {details.map(([label, value, Icon]) => (
          <div key={label} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500">
              <Icon size={14} />
              {label}
            </div>
            <p className="mt-2 text-sm font-bold text-slate-900">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Metrics({
  metrics
}: {
  metrics: {
    suggested: number;
    accepted: number;
    pending: number;
    missed: number;
    confidence: number;
  };
}) {
  const items = [
    ["Suggested Codes", metrics.suggested, FileCheck2, "text-blue-700"],
    ["Accepted Codes", metrics.accepted, Check, "text-emerald-700"],
    ["Pending Review", metrics.pending, ClipboardCheck, "text-amber-700"],
    ["Potential Missed Diagnoses", metrics.missed, AlertTriangle, "text-rose-700"],
    ["Average Confidence", `${metrics.confidence}%`, Activity, "text-clinical-700"]
  ] as const;

  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
      {items.map(([label, value, Icon, color]) => (
        <div key={label} className="panel p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500">{label}</p>
            <Icon className={color} size={20} />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-950">{value}</p>
        </div>
      ))}
    </div>
  );
}

function ClinicalTab({ record, tab }: { record: PatientRecord; tab: Tab }) {
  if (tab === "EMR Overview") {
    return (
      <div className="grid gap-5 lg:grid-cols-3">
        <InfoCard title="Chief Complaint" items={[record.overview.chiefComplaint]} />
        <InfoCard title="Provisional Diagnosis" items={[record.overview.provisionalDiagnosis]} />
        <InfoCard title="Final Diagnosis" items={record.overview.finalDiagnosis} />
        <InfoCard title="Vitals" items={record.overview.vitals} />
        <InfoCard title="Clinical History" items={record.overview.history} className="lg:col-span-2" />
      </div>
    );
  }

  if (tab === "Doctor Notes") return <InfoCard title="Doctor Notes" items={record.doctorNotes} />;
  if (tab === "Nursing Notes") return <InfoCard title="Nursing Notes" items={record.nursingNotes} />;
  if (tab === "Discharge Summary") {
    return (
      <div className="panel p-5">
        <h3 className="text-lg font-bold text-slate-950">Discharge Summary</h3>
        <p className="mt-4 leading-7 text-slate-700">{record.dischargeSummary}</p>
      </div>
    );
  }

  if (tab === "Lab Results") {
    return (
      <div className="panel overflow-hidden">
        <TableHeader icon={<FlaskConical size={20} />} title="Lab Results" />
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Test</th>
                <th className="px-5 py-3">Value</th>
                <th className="px-5 py-3">Reference Range</th>
                <th className="px-5 py-3">Flag</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {record.labResults.map((lab) => (
                <tr key={lab.test}>
                  <td className="px-5 py-4 font-semibold text-slate-900">{lab.test}</td>
                  <td className="px-5 py-4 text-slate-700">{lab.value}</td>
                  <td className="px-5 py-4 text-slate-500">{lab.range}</td>
                  <td className="px-5 py-4">
                    {lab.flag ? (
                      <span className="rounded-full bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-800">
                        {lab.flag}
                      </span>
                    ) : (
                      <span className="text-slate-400">Normal</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="panel overflow-hidden">
      <TableHeader icon={<Pill size={20} />} title="Medication Records" />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-3">Medication</th>
              <th className="px-5 py-3">Dose</th>
              <th className="px-5 py-3">Frequency</th>
              <th className="px-5 py-3">Indication</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {record.medications.map((med) => (
              <tr key={med.name}>
                <td className="px-5 py-4 font-semibold text-slate-900">{med.name}</td>
                <td className="px-5 py-4 text-slate-700">{med.dose}</td>
                <td className="px-5 py-4 text-slate-700">{med.frequency}</td>
                <td className="px-5 py-4 text-slate-500">{med.indication}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function InfoCard({
  title,
  items,
  className = ""
}: {
  title: string;
  items: string[];
  className?: string;
}) {
  return (
    <div className={`panel p-5 ${className}`}>
      <h3 className="text-lg font-bold text-slate-950">{title}</h3>
      <div className="mt-4 space-y-3">
        {items.map((item) => (
          <p key={item} className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm leading-6 text-slate-700">
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}

function TableHeader({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-slate-200 p-5">
      <div className="text-clinical-700">{icon}</div>
      <h3 className="text-lg font-bold text-slate-950">{title}</h3>
    </div>
  );
}

function IcdAssistant({
  record,
  codes,
  onStatusChange,
  onViewEvidence,
  onAddMissed
}: {
  record: PatientRecord;
  codes: IcdCodeSuggestion[];
  onStatusChange: (codeId: string, status: CodeStatus) => void;
  onViewEvidence: (code: IcdCodeSuggestion) => void;
  onAddMissed: (diagnosis: MissedDiagnosis) => void;
}) {
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
      <div className="space-y-6">
        <div className="panel overflow-hidden">
          <TableHeader icon={<ClipboardCheck size={20} />} title="AI Suggested ICD-10 Codes" />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">ICD-10 Code</th>
                  <th className="px-5 py-3">Diagnosis</th>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Confidence</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Evidence</th>
                  <th className="px-5 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {codes.map((code) => (
                  <tr key={code.id} className="align-top">
                    <td className="px-5 py-4">
                      <span className="rounded-md bg-clinical-50 px-2.5 py-1.5 font-bold text-clinical-700">
                        {code.code}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-950">
                        {code.editedDescription ?? code.description}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        AI suggestion only. Human review required.
                      </p>
                    </td>
                    <td className="px-5 py-4 text-slate-700">{code.category}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-20 rounded-full bg-slate-200">
                          <div
                            className="h-2 rounded-full bg-clinical-600"
                            style={{ width: `${code.confidence}%` }}
                          />
                        </div>
                        <span className="font-semibold text-slate-800">{code.confidence}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${statusStyles[code.status]}`}
                      >
                        {code.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-semibold text-slate-700">{code.evidence.length}</td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-2">
                        <ActionButton
                          label="Accept"
                          icon={<Check size={15} />}
                          onClick={() => onStatusChange(code.id, "Accepted")}
                        />
                        <ActionButton
                          label="Reject"
                          icon={<XCircle size={15} />}
                          onClick={() => onStatusChange(code.id, "Rejected")}
                        />
                        <ActionButton
                          label="Edit"
                          icon={<Edit3 size={15} />}
                          onClick={() => onStatusChange(code.id, "Edited")}
                        />
                        <ActionButton
                          label="Evidence"
                          icon={<Eye size={15} />}
                          onClick={() => onViewEvidence(code)}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <MissedDiagnoses diagnoses={record.missedDiagnoses} onAdd={onAddMissed} />
      </div>
      <div className="space-y-6">
        <ReviewApproval codes={codes} />
        <AuditTrail record={record} />
      </div>
    </div>
  );
}

function ActionButton({
  label,
  icon,
  onClick
}: {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      className="focus-ring inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:border-clinical-200 hover:bg-clinical-50 hover:text-clinical-700"
      onClick={onClick}
      type="button"
    >
      {icon}
      {label}
    </button>
  );
}

function MissedDiagnoses({
  diagnoses,
  onAdd
}: {
  diagnoses: MissedDiagnosis[];
  onAdd: (diagnosis: MissedDiagnosis) => void;
}) {
  return (
    <section className="panel p-5">
      <div className="flex items-center gap-2">
        <AlertTriangle className="text-amber-600" size={22} />
        <h3 className="text-lg font-bold text-slate-950">Potentially Missed Diagnoses</h3>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {diagnoses.length === 0 ? (
          <p className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800 lg:col-span-3">
            No potentially missed diagnoses detected in this case.
          </p>
        ) : (
          diagnoses.map((diagnosis) => (
            <article key={diagnosis.id} className="rounded-lg border border-amber-200 bg-amber-50 p-4">
              <p className="text-sm font-bold text-amber-950">{diagnosis.finding}</p>
              <p className="mt-3 text-sm leading-6 text-amber-900">{diagnosis.evidence}</p>
              <div className="mt-4 rounded-md bg-white p-3">
                <p className="text-xs font-semibold uppercase text-slate-500">Suggested ICD code</p>
                <p className="mt-1 font-bold text-slate-950">
                  {diagnosis.suggestedCode} — {diagnosis.description}
                </p>
                <p className="mt-1 text-xs text-slate-500">{diagnosis.source}</p>
              </div>
              <button
                className="focus-ring mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-amber-600 px-3 py-2 text-sm font-bold text-white transition hover:bg-amber-700"
                onClick={() => onAdd(diagnosis)}
                type="button"
              >
                <Check size={16} />
                Add to Suggested Codes
              </button>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

function ReviewApproval({ codes }: { codes: IcdCodeSuggestion[] }) {
  const groups: CodeStatus[] = ["Accepted", "Rejected", "Edited", "Suggested"];
  const labels: Record<CodeStatus, string> = {
    Accepted: "Accepted codes",
    Rejected: "Rejected codes",
    Edited: "Edited codes",
    Suggested: "Pending codes"
  };

  return (
    <section className="panel p-5">
      <h3 className="text-lg font-bold text-slate-950">ICD Review & Approval</h3>
      <div className="mt-4 space-y-4">
        {groups.map((group) => {
          const groupCodes = codes.filter((code) => code.status === group);
          return (
            <div key={group} className="rounded-lg border border-slate-200 p-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-slate-800">{labels[group]}</p>
                <span className={`rounded-full px-2 py-0.5 text-xs font-bold ring-1 ${statusStyles[group]}`}>
                  {groupCodes.length}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-500">
                {groupCodes.length
                  ? groupCodes.map((code) => code.code).join(", ")
                  : "No codes in this category"}
              </p>
            </div>
          );
        })}
      </div>
      <div className="mt-5 grid gap-2">
        <button
          className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-clinical-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-clinical-700"
          type="button"
        >
          <ShieldCheck size={17} />
          Approve Coding
        </button>
        <button
          className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50"
          type="button"
        >
          <Save size={17} />
          Save Draft
        </button>
        <button
          className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50"
          type="button"
        >
          <Download size={17} />
          Export Coding Summary
        </button>
      </div>
    </section>
  );
}

function AuditTrail({ record }: { record: PatientRecord }) {
  return (
    <section className="panel p-5">
      <div className="flex items-center gap-2">
        <History className="text-clinical-700" size={20} />
        <h3 className="text-lg font-bold text-slate-950">Audit Trail</h3>
      </div>
      <div className="mt-5 space-y-5">
        {record.auditTrail.map((event, index) => (
          <div key={event.id} className="relative pl-8">
            {index !== record.auditTrail.length - 1 && (
              <div className="absolute left-[9px] top-5 h-full w-px bg-slate-200" />
            )}
            <div className="absolute left-0 top-1 h-5 w-5 rounded-full border-4 border-white bg-clinical-600 shadow" />
            <p className="text-sm font-bold text-slate-950">{event.title}</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">{event.detail}</p>
            <p className="mt-2 text-xs font-semibold text-slate-500">
              {event.actor} • {event.timestamp}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function EvidenceDrawer({ code, onClose }: { code: IcdCodeSuggestion | null; onClose: () => void }) {
  return (
    <div
      className={`fixed inset-0 z-50 transition ${
        code ? "pointer-events-auto" : "pointer-events-none"
      }`}
      aria-hidden={!code}
    >
      <div
        className={`absolute inset-0 bg-slate-900/30 transition-opacity ${
          code ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />
      <aside
        className={`absolute right-0 top-0 h-full w-full max-w-xl overflow-y-auto bg-white shadow-2xl transition-transform duration-300 ${
          code ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {code && (
          <div className="p-5">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-clinical-700">
                  Evidence drawer
                </p>
                <h3 className="mt-2 text-2xl font-bold text-slate-950">
                  {code.code} — {code.description}
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Evidence count: {code.evidence.length}. Suggestions require human review.
                </p>
              </div>
              <button
                className="focus-ring rounded-md p-2 text-slate-500 hover:bg-slate-100"
                onClick={onClose}
                type="button"
                aria-label="Close evidence drawer"
              >
                <X size={20} />
              </button>
            </div>
            <div className="mt-5 space-y-4">
              {code.evidence.map((item, index) => (
                <article key={`${item.source}-${index}`} className="rounded-lg border border-slate-200 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-clinical-50 px-2.5 py-1 text-xs font-bold text-clinical-700">
                      {item.source}
                    </span>
                    <span className="text-xs font-medium text-slate-500">{formatDate(item.date)}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-700">"{item.text}"</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

export default App;
