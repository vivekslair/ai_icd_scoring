import type { PatientRecord } from "../types/clinical";

export const patientRecords: PatientRecord[] = [
  {
    patient: {
      id: "ARC-2026-004812",
      name: "Ramesh Krishnan",
      phone: "+91 98765 43210",
      age: 64,
      gender: "Male",
      admissionDate: "2026-06-02",
      dischargeDate: "2026-06-09",
      consultant: "Dr. Meera Nair",
      department: "Pulmonology",
      status: "Discharged",
      ward: "B7 - Respiratory Care",
      payer: "MediSecure Insurance"
    },
    overview: {
      chiefComplaint: "Fever, productive cough, dyspnea on exertion for five days.",
      provisionalDiagnosis: "Community-acquired pneumonia with uncontrolled diabetes.",
      vitals: ["Temp 101.4 F", "SpO2 91% on room air", "BP 148/88 mmHg", "BMI 32.1 kg/m2"],
      history: [
        "Known diabetic for 12 years.",
        "Hypertension on regular medication.",
        "Chronic kidney disease Stage III documented in prior nephrology review.",
        "Former smoker with 22 pack-year history."
      ],
      finalDiagnosis: ["Community-acquired pneumonia", "Type 2 Diabetes Mellitus", "Hypertension"]
    },
    doctorNotes: [
      "Known diabetic for 12 years, admitted with fever, cough, and right lower zone crepitations.",
      "Chest X-ray suggests right lower lobe consolidation; start IV antibiotics and oxygen support.",
      "CKD Stage III noted in past records, eGFR remains reduced; monitor renal dosing.",
      "BMI 32.1 with central obesity. Smoking history mentioned, stopped five years ago."
    ],
    nursingNotes: [
      "Patient complained of breathlessness on walking to restroom; SpO2 improved to 96% with 2L oxygen.",
      "Productive cough with yellow sputum documented during morning assessment.",
      "Blood sugar monitoring continued before meals and bedtime."
    ],
    labResults: [
      { test: "WBC Count", value: "15,400 /uL", range: "4,000-11,000", flag: "High" },
      { test: "CRP", value: "76 mg/L", range: "<5", flag: "High" },
      { test: "HbA1c", value: "8.4%", range: "<5.7", flag: "High" },
      { test: "eGFR", value: "42 mL/min/1.73m2", range: ">60", flag: "Low" },
      { test: "Creatinine", value: "1.7 mg/dL", range: "0.7-1.3", flag: "High" }
    ],
    medications: [
      { name: "Piperacillin/Tazobactam", dose: "4.5 g", frequency: "TDS", indication: "Pneumonia" },
      { name: "Azithromycin", dose: "500 mg", frequency: "OD", indication: "Pneumonia coverage" },
      { name: "Metformin", dose: "500 mg", frequency: "BD", indication: "Type 2 Diabetes Mellitus" },
      { name: "Telmisartan", dose: "40 mg", frequency: "OD", indication: "Hypertension" }
    ],
    dischargeSummary:
      "Patient treated for community-acquired pneumonia with IV antibiotics, oxygen support, and glycemic optimization. Type 2 Diabetes Mellitus and hypertension continued as active comorbidities. Follow up with pulmonology and nephrology advised.",
    icdSuggestions: [
      {
        id: "icd-j189",
        code: "J18.9",
        description: "Pneumonia, unspecified organism",
        category: "Primary Diagnosis",
        confidence: 94,
        status: "Suggested",
        evidence: [
          { source: "Doctor Note", text: "Chest X-ray suggests right lower lobe consolidation", date: "2026-06-02" },
          { source: "Nursing Note", text: "Productive cough with yellow sputum documented", date: "2026-06-03" },
          { source: "Lab Result", text: "WBC Count 15,400 /uL and CRP 76 mg/L", date: "2026-06-02" },
          { source: "Medication", text: "Piperacillin/Tazobactam 4.5 g TDS", date: "2026-06-02" },
          { source: "Discharge Summary", text: "Patient treated for community-acquired pneumonia", date: "2026-06-09" }
        ]
      },
      {
        id: "icd-e119",
        code: "E11.9",
        description: "Type 2 diabetes mellitus without complications",
        category: "Comorbidity",
        confidence: 91,
        status: "Accepted",
        evidence: [
          { source: "Doctor Note", text: "Known diabetic for 12 years", date: "2026-06-02" },
          { source: "Medication", text: "Metformin 500 mg BD", date: "2026-06-02" },
          { source: "Lab Result", text: "HbA1c 8.4%", date: "2026-06-02" },
          { source: "Discharge Summary", text: "Type 2 Diabetes Mellitus", date: "2026-06-09" }
        ]
      },
      {
        id: "icd-i10",
        code: "I10",
        description: "Essential hypertension",
        category: "Comorbidity",
        confidence: 88,
        status: "Suggested",
        evidence: [
          { source: "Doctor Note", text: "Hypertension on regular medication", date: "2026-06-02" },
          { source: "Medication", text: "Telmisartan 40 mg OD", date: "2026-06-02" },
          { source: "Discharge Summary", text: "Hypertension continued as active comorbidity", date: "2026-06-09" }
        ]
      },
      {
        id: "icd-n183",
        code: "N18.3",
        description: "Chronic kidney disease, stage 3",
        category: "Secondary Diagnosis",
        confidence: 83,
        status: "Suggested",
        evidence: [
          { source: "Doctor Note", text: "CKD Stage III noted in past records", date: "2026-06-02" },
          { source: "Lab Result", text: "eGFR 42 mL/min/1.73m2", date: "2026-06-02" },
          { source: "Lab Result", text: "Creatinine 1.7 mg/dL", date: "2026-06-02" }
        ]
      },
      {
        id: "icd-e669",
        code: "E66.9",
        description: "Obesity, unspecified",
        category: "Comorbidity",
        confidence: 78,
        status: "Rejected",
        evidence: [
          { source: "Doctor Note", text: "BMI 32.1 with central obesity", date: "2026-06-05" },
          { source: "Lab Result", text: "BMI 32.1 kg/m2", date: "2026-06-02" }
        ]
      }
    ],
    missedDiagnoses: [
      {
        id: "missed-ckd",
        finding: "CKD Stage III found in doctor note but not in final diagnosis",
        evidence: "Doctor note: CKD Stage III noted in past records, eGFR remains reduced.",
        suggestedCode: "N18.3",
        description: "Chronic kidney disease, stage 3",
        source: "Doctor notes and eGFR trend"
      },
      {
        id: "missed-obesity",
        finding: "Obesity indicated by BMI but not coded",
        evidence: "Vitals: BMI 32.1 kg/m2 with central obesity documented.",
        suggestedCode: "E66.9",
        description: "Obesity, unspecified",
        source: "Vitals and doctor note"
      },
      {
        id: "missed-smoking",
        finding: "Smoking history mentioned in notes but not coded",
        evidence: "Doctor note: Former smoker with 22 pack-year history.",
        suggestedCode: "Z87.891",
        description: "Personal history of nicotine dependence",
        source: "Doctor note"
      }
    ],
    auditTrail: [
      {
        id: "audit-1",
        title: "AI generated suggestions",
        detail: "Five ICD-10 suggestions generated from replicated Arcus Air HIS EMR data.",
        actor: "AI Coding Assistant",
        timestamp: "2026-06-09 09:12"
      },
      {
        id: "audit-2",
        title: "Coder reviewed code",
        detail: "E11.9 accepted after evidence review.",
        actor: "Senior Coder Anjali Rao",
        timestamp: "2026-06-09 09:24"
      },
      {
        id: "audit-3",
        title: "Doctor approved code",
        detail: "Primary pneumonia diagnosis reviewed with discharge summary.",
        actor: "Dr. Meera Nair",
        timestamp: "2026-06-09 10:05"
      },
      {
        id: "audit-4",
        title: "Code exported",
        detail: "Approved coding summary prepared for billing and insurance workflow.",
        actor: "Billing Operations",
        timestamp: "2026-06-09 10:36"
      }
    ]
  },
  {
    patient: {
      id: "ARC-2026-004755",
      name: "Fatima Sheikh",
      phone: "+91 99887 76655",
      age: 52,
      gender: "Female",
      admissionDate: "2026-06-07",
      dischargeDate: "Expected 2026-06-12",
      consultant: "Dr. Arvind Menon",
      department: "Internal Medicine",
      status: "Admitted",
      ward: "A3 - Medical",
      payer: "Corporate TPA"
    },
    overview: {
      chiefComplaint: "Vomiting, dehydration, and uncontrolled blood glucose.",
      provisionalDiagnosis: "Acute gastroenteritis with diabetes and hypertension.",
      vitals: ["Temp 99.2 F", "BP 154/92 mmHg", "RBS 312 mg/dL", "BMI 28.4 kg/m2"],
      history: ["Type 2 diabetes for eight years.", "Hypertension diagnosed in 2021."],
      finalDiagnosis: ["Acute gastroenteritis", "Type 2 Diabetes Mellitus"]
    },
    doctorNotes: [
      "Admitted for dehydration and high blood sugars after three days of vomiting.",
      "Known T2DM on oral agents, requires insulin sliding scale during admission.",
      "Hypertension history, continue amlodipine."
    ],
    nursingNotes: [
      "Oral intake improving; IV fluids continued.",
      "Capillary blood glucose monitored every six hours."
    ],
    labResults: [
      { test: "RBS", value: "312 mg/dL", range: "70-140", flag: "High" },
      { test: "Sodium", value: "132 mmol/L", range: "135-145", flag: "Low" },
      { test: "Potassium", value: "3.4 mmol/L", range: "3.5-5.1", flag: "Low" }
    ],
    medications: [
      { name: "Insulin Regular", dose: "Sliding scale", frequency: "Q6H", indication: "Hyperglycemia" },
      { name: "Ondansetron", dose: "4 mg", frequency: "TDS", indication: "Vomiting" },
      { name: "Amlodipine", dose: "5 mg", frequency: "OD", indication: "Hypertension" }
    ],
    dischargeSummary: "Draft discharge summary pending consultant review.",
    icdSuggestions: [
      {
        id: "icd-e119-2",
        code: "E11.9",
        description: "Type 2 diabetes mellitus without complications",
        category: "Comorbidity",
        confidence: 89,
        status: "Suggested",
        evidence: [
          { source: "Doctor Note", text: "Known T2DM on oral agents", date: "2026-06-07" },
          { source: "Medication", text: "Insulin Regular sliding scale Q6H", date: "2026-06-07" },
          { source: "Lab Result", text: "RBS 312 mg/dL", date: "2026-06-07" }
        ]
      },
      {
        id: "icd-i10-2",
        code: "I10",
        description: "Essential hypertension",
        category: "Comorbidity",
        confidence: 82,
        status: "Suggested",
        evidence: [
          { source: "Doctor Note", text: "Hypertension history, continue amlodipine", date: "2026-06-07" },
          { source: "Medication", text: "Amlodipine 5 mg OD", date: "2026-06-07" }
        ]
      }
    ],
    missedDiagnoses: [
      {
        id: "missed-dehydration",
        finding: "Dehydration repeatedly documented but not selected for coding",
        evidence: "Doctor note: admitted for dehydration after three days of vomiting.",
        suggestedCode: "E86.0",
        description: "Dehydration",
        source: "Doctor note"
      }
    ],
    auditTrail: [
      {
        id: "audit-5",
        title: "AI generated suggestions",
        detail: "Two ICD-10 suggestions generated from active admission data.",
        actor: "AI Coding Assistant",
        timestamp: "2026-06-10 08:42"
      }
    ]
  },
  {
    patient: {
      id: "ARC-2026-004701",
      name: "Joseph D'Souza",
      phone: "+91 91234 56780",
      age: 71,
      gender: "Male",
      admissionDate: "2026-05-28",
      dischargeDate: "2026-06-04",
      consultant: "Dr. Kavita Rao",
      department: "Cardiology",
      status: "Discharged",
      ward: "C2 - Cardiac Stepdown",
      payer: "Self Pay"
    },
    overview: {
      chiefComplaint: "Chest discomfort and shortness of breath.",
      provisionalDiagnosis: "Acute coronary syndrome rule out.",
      vitals: ["BP 162/96 mmHg", "Pulse 104/min", "SpO2 95% on room air"],
      history: ["Hypertension", "Type 2 diabetes", "Prior angioplasty in 2018"],
      finalDiagnosis: ["Unstable angina", "Hypertension", "Type 2 Diabetes Mellitus"]
    },
    doctorNotes: [
      "Troponin negative, ECG with ST depression; managed as unstable angina.",
      "Past angioplasty in 2018, continue dual antiplatelets.",
      "Diabetes and hypertension reviewed during admission."
    ],
    nursingNotes: [
      "Chest pain resolved after nitrate infusion.",
      "No recurrent breathlessness overnight."
    ],
    labResults: [
      { test: "Troponin I", value: "Negative", range: "Negative" },
      { test: "HbA1c", value: "7.6%", range: "<5.7", flag: "High" },
      { test: "LDL", value: "142 mg/dL", range: "<100", flag: "High" }
    ],
    medications: [
      { name: "Aspirin", dose: "75 mg", frequency: "OD", indication: "CAD prevention" },
      { name: "Clopidogrel", dose: "75 mg", frequency: "OD", indication: "Post angioplasty" },
      { name: "Atorvastatin", dose: "40 mg", frequency: "HS", indication: "Dyslipidemia" }
    ],
    dischargeSummary:
      "Patient diagnosed with unstable angina, treated medically, and discharged in stable condition.",
    icdSuggestions: [
      {
        id: "icd-i200",
        code: "I20.0",
        description: "Unstable angina",
        category: "Primary Diagnosis",
        confidence: 92,
        status: "Accepted",
        evidence: [
          { source: "Doctor Note", text: "Managed as unstable angina", date: "2026-05-28" },
          { source: "Discharge Summary", text: "Patient diagnosed with unstable angina", date: "2026-06-04" }
        ]
      }
    ],
    missedDiagnoses: [],
    auditTrail: [
      {
        id: "audit-6",
        title: "AI generated suggestions",
        detail: "Cardiology coding suggestion created from discharge documents.",
        actor: "AI Coding Assistant",
        timestamp: "2026-06-04 13:15"
      },
      {
        id: "audit-7",
        title: "Doctor approved code",
        detail: "I20.0 approved for final bill preparation.",
        actor: "Dr. Kavita Rao",
        timestamp: "2026-06-04 14:02"
      }
    ]
  }
];
