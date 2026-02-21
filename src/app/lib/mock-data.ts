/**
 * Mock data for HR Management System
 * In production, this would be replaced with API calls
 */

export const mockAgents = [
  {
    id: "1",
    name: "Marie Dupont",
    position: "Senior Analyst",
    unit: "Finance Department",
    contractStatus: "ACTIVE" as const,
    fileCompleteness: 95,
    email: "marie.dupont@gov.fr",
    phone: "+33 1 23 45 67 89",
    employeeId: "EMP-00001",
    hireDate: "2020-01-15",
    dateOfBirth: "1985-03-15",
    nationality: "French",
    maritalStatus: "Married",
    address: "45 Rue de la République, 75001 Paris, France",
    grade: "Grade A - Level 3",
    supervisor: "Jean Martin",
  },
  {
    id: "2",
    name: "Jean Martin",
    position: "HR Specialist",
    unit: "Human Resources",
    contractStatus: "ACTIVE" as const,
    fileCompleteness: 100,
    email: "jean.martin@gov.fr",
    phone: "+33 1 23 45 67 90",
    employeeId: "EMP-00002",
    hireDate: "2018-06-10",
  },
  {
    id: "3",
    name: "Sophie Bernard",
    position: "Project Manager",
    unit: "IT Department",
    contractStatus: "ACTIVE" as const,
    fileCompleteness: 78,
    email: "sophie.bernard@gov.fr",
    phone: "+33 1 23 45 67 91",
    employeeId: "EMP-00003",
    hireDate: "2021-03-22",
  },
];

export const mockKPIs = {
  activeContracts: 342,
  pendingApprovals: 23,
  missionsInProgress: 18,
  payrollRuns: "€2.4M",
  incompleteFiles: 45,
};

export const mockLeaveTypes = [
  "Annual Leave",
  "Sick Leave",
  "Maternity Leave",
  "Paternity Leave",
  "Unpaid Leave",
];

export const mockMissionStatuses = [
  "DRAFT",
  "PENDING",
  "APPROVED",
  "IN_PROGRESS",
  "COMPLETED",
  "CANCELLED",
] as const;
