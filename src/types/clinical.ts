export type PatientStatus = "Admitted" | "Discharged";

export type CodeStatus = "Suggested" | "Accepted" | "Rejected" | "Edited";

export type CodeCategory =
  | "Primary Diagnosis"
  | "Secondary Diagnosis"
  | "Comorbidity"
  | "Procedure-related";

export type EvidenceSource =
  | "Doctor Note"
  | "Nursing Note"
  | "Lab Result"
  | "Medication"
  | "Discharge Summary";

export interface Patient {
  id: string;
  name: string;
  phone: string;
  age: number;
  gender: "Male" | "Female";
  admissionDate: string;
  dischargeDate: string;
  consultant: string;
  department: string;
  status: PatientStatus;
  ward: string;
  payer: string;
}

export interface EvidenceItem {
  source: EvidenceSource;
  text: string;
  date: string;
}

export interface IcdCodeSuggestion {
  id: string;
  code: string;
  description: string;
  category: CodeCategory;
  confidence: number;
  status: CodeStatus;
  evidence: EvidenceItem[];
  editedDescription?: string;
}

export interface MissedDiagnosis {
  id: string;
  finding: string;
  evidence: string;
  suggestedCode: string;
  description: string;
  source: string;
}

export interface AuditEvent {
  id: string;
  title: string;
  detail: string;
  actor: string;
  timestamp: string;
}

export interface PatientRecord {
  patient: Patient;
  overview: {
    chiefComplaint: string;
    provisionalDiagnosis: string;
    vitals: string[];
    history: string[];
    finalDiagnosis: string[];
  };
  doctorNotes: string[];
  nursingNotes: string[];
  labResults: Array<{ test: string; value: string; range: string; flag?: string }>;
  medications: Array<{ name: string; dose: string; frequency: string; indication: string }>;
  dischargeSummary: string;
  icdSuggestions: IcdCodeSuggestion[];
  missedDiagnoses: MissedDiagnosis[];
  auditTrail: AuditEvent[];
}
