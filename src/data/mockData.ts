// Mock data for MediStream Patient Health Dashboard

export const mockPatient = {
  id: "user-001",
  name: "Sarah Johnson",
  email: "sarah.johnson@email.com",
  phone: "+1 (555) 123-4567",
  patientId: "PAT-2024-0847",
  role: "patient" as const,
  avatar: null,
  dateOfBirth: "1992-03-15",
  bloodType: "A+",
  assignedDoctorId: "doc-001",
  assignedInternId: "int-001",
};

export const mockDoctor = {
  id: "doc-001",
  name: "Dr. Michael Chen",
  specialization: "General Physician",
  email: "dr.chen@medistream.com",
  avatar: null,
};

export const mockIntern = {
  id: "int-001",
  name: "Emily Roberts",
  email: "e.roberts@medistream.com",
};

export const mockHealthRecords = [
  {
    id: "rec-001",
    patientId: "PAT-2024-0847",
    ageGroup: "teacher" as const,
    diagnosis: "Annual Health Checkup - All Clear",
    notes: "Blood pressure normal, cholesterol within range. Recommended to continue current exercise routine.",
    date: "2024-12-20",
    status: "completed" as const,
  },
  {
    id: "rec-002",
    patientId: "PAT-2024-0847",
    ageGroup: "teacher" as const,
    diagnosis: "Mild Seasonal Allergies",
    notes: "Prescribed antihistamines for 2 weeks. Follow up if symptoms persist.",
    date: "2024-11-15",
    status: "completed" as const,
  },
  {
    id: "rec-003",
    patientId: "PAT-2024-0847",
    ageGroup: "teacher" as const,
    diagnosis: "Vitamin D Deficiency",
    notes: "Started on Vitamin D3 supplements. Retest in 3 months.",
    date: "2024-10-08",
    status: "pending" as const,
  },
  {
    id: "rec-004",
    patientId: "PAT-2024-0847",
    ageGroup: "teacher" as const,
    diagnosis: "Routine Blood Work",
    notes: "Complete blood count and metabolic panel. Results pending.",
    date: "2024-09-22",
    status: "completed" as const,
  },
];

export const mockMedicines = [
  {
    id: "med-001",
    name: "Vitamin D3",
    dosage: "1000 IU",
    frequency: "Once daily",
    duration: "3 months",
    prescribedBy: "Dr. Michael Chen",
    prescribedDate: "2024-10-08",
    reason: "Vitamin D Deficiency",
    status: "active" as const,
  },
  {
    id: "med-002",
    name: "Cetirizine",
    dosage: "10 mg",
    frequency: "Once daily",
    duration: "2 weeks",
    prescribedBy: "Dr. Michael Chen",
    prescribedDate: "2024-11-15",
    reason: "Seasonal Allergies",
    status: "active" as const,
  },
  {
    id: "med-003",
    name: "Paracetamol",
    dosage: "500 mg",
    frequency: "As needed (max 3 times daily)",
    duration: "As needed",
    prescribedBy: "Emily Roberts",
    prescribedDate: "2024-12-10",
    reason: "General pain relief",
    status: "active" as const,
  },
];

export const mockDocuments = [
  {
    id: "doc-001",
    title: "Blood Test Report",
    type: "Lab Report",
    uploadedBy: "Dr. Michael Chen",
    uploadedDate: "2024-12-20",
    fileSize: "2.4 MB",
    url: "#",
  },
  {
    id: "doc-002",
    title: "Chest X-Ray",
    type: "Medical Imaging",
    uploadedBy: "Dr. Michael Chen",
    uploadedDate: "2024-11-15",
    fileSize: "5.1 MB",
    url: "#",
  },
  {
    id: "doc-003",
    title: "Prescription for Allergies",
    type: "Prescription",
    uploadedBy: "Dr. Michael Chen",
    uploadedDate: "2024-11-15",
    fileSize: "1.2 MB",
    url: "#",
  },
  {
    id: "doc-004",
    title: "Medical History Form",
    type: "Form",
    uploadedBy: "Emily Roberts",
    uploadedDate: "2024-10-01",
    fileSize: "0.8 MB",
    url: "#",
  },
];

export const mockForms = [
  {
    id: "form-001",
    title: "Health Assessment Questionnaire",
    description: "Comprehensive health and lifestyle assessment",
    category: "Health Assessment",
    status: "pending" as const,
    assignedDate: "2024-12-15",
    dueDate: "2024-12-30",
    fields: [
      { id: "f1", label: "Current health concerns", type: "textarea", required: true },
      { id: "f2", label: "Exercise frequency per week", type: "select", required: true },
      { id: "f3", label: "Sleep hours per night", type: "number", required: true },
      { id: "f4", label: "Diet type", type: "select", required: true },
    ],
  },
  {
    id: "form-002",
    title: "Medication Allergy Form",
    description: "Report any medication allergies or adverse reactions",
    category: "Safety",
    status: "completed" as const,
    assignedDate: "2024-11-01",
    dueDate: "2024-11-15",
    completedDate: "2024-11-10",
    fields: [
      { id: "f1", label: "Known medication allergies", type: "textarea", required: true },
      { id: "f2", label: "Previous adverse reactions", type: "textarea", required: false },
    ],
  },
  {
    id: "form-003",
    title: "Vital Signs Tracking Form",
    description: "Daily vital signs monitoring",
    category: "Monitoring",
    status: "pending" as const,
    assignedDate: "2024-12-10",
    dueDate: null,
    fields: [
      { id: "f1", label: "Blood pressure (systolic/diastolic)", type: "text", required: true },
      { id: "f2", label: "Heart rate (bpm)", type: "number", required: true },
      { id: "f3", label: "Temperature (°F)", type: "number", required: true },
      { id: "f4", label: "Weight (lbs)", type: "number", required: false },
      { id: "f5", label: "Notes", type: "textarea", required: false },
    ],
  },
];

export type Patient = typeof mockPatient;
export type Doctor = typeof mockDoctor;
export type Intern = typeof mockIntern;
export type HealthRecord = typeof mockHealthRecords[0];
export type Medicine = typeof mockMedicines[0];
export type Document = typeof mockDocuments[0];
export type Form = typeof mockForms[0];

