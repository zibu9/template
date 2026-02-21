import { Search, Filter, ChevronRight } from "lucide-react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { StatusBadge } from "../components/common/status-badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

type StatutValue =
  | "APPROVED"
  | "REJECTED"
  | "DRAFT"
  | "IN_PROGRESS"
  | "PENDING"
  | "VERIFIED"
  | "ACTIVE"
  | "INACTIVE"
  | "COMPLETED"
  | "CANCELLED";

interface KpiItem {
  label: string;
  value: string;
  status: StatutValue;
}

interface ModuleRow {
  name: string;
  owner: string;
  unit: string;
  status: StatutValue;
  completion: number;
  updatedAt: string;
}

interface ModuleConfig {
  title: string;
  description: string;
  kpis: KpiItem[];
  rows: ModuleRow[];
  rightPanelTitle: string;
  rightPanelÉléments: Array<{ label: string; value: string }>;
}

const moduleConfigs: Record<string, ModuleConfig> = {
  "hr-reference": {
    title: "Référentiel RH",
    description: "Politiques, modèles et directives RH officielles",
    kpis: [
      { label: "Politiques publiées", value: "48", status: "ACTIVE" },
      { label: "En attente Revisions", value: "7", status: "PENDING" },
      { label: "Documents archivés", value: "113", status: "COMPLETED" },
      { label: "Mises à jour critiques", value: "2", status: "IN_PROGRESS" },
    ],
    rows: [
      { name: "Leave Policy 2026", owner: "HR Legal", unit: "HR", status: "APPROVED", completion: 100, updatedAt: "2026-02-18" },
      { name: "Performance Charter", owner: "Opérations RH", unit: "HR", status: "IN_PROGRESS", completion: 72, updatedAt: "2026-02-20" },
      { name: "Recruitment Procedure", owner: "Équipe talents", unit: "HR", status: "PENDING", completion: 64, updatedAt: "2026-02-19" },
      { name: "Compensation Grid", owner: "Paie Office", unit: "Finance", status: "APPROVED", completion: 100, updatedAt: "2026-02-12" },
    ],
    rightPanelTitle: "Santé du référentiel",
    rightPanelÉléments: [
      { label: "Documents expirant < 60 jours", value: "4" },
      { label: "Responsable non assigné", value: "1" },
      { label: "Conflits de version", value: "3" },
      { label: "Alertes conformité", value: "0" },
    ],
  },
  interns: {
    title: "Stagiaires",
    description: "Suivi des stages, tuteurs et tâches d'intégration",
    kpis: [
      { label: "Stagiaires actifs", value: "26", status: "ACTIVE" },
      { label: "Intégration en attente", value: "5", status: "PENDING" },
      { label: "Évaluations à réaliser", value: "8", status: "IN_PROGRESS" },
      { label: "Stages clôturés", value: "14", status: "COMPLETED" },
    ],
    rows: [
      { name: "Nadia Karim", owner: "A. Moreau", unit: "IT", status: "ACTIVE", completion: 82, updatedAt: "2026-02-21" },
      { name: "Louis Perrin", owner: "M. Faure", unit: "Legal", status: "PENDING", completion: 55, updatedAt: "2026-02-20" },
      { name: "Sarah Etienne", owner: "B. Noel", unit: "Finance", status: "ACTIVE", completion: 91, updatedAt: "2026-02-19" },
      { name: "Omar Diallo", owner: "C. Vial", unit: "HR", status: "IN_PROGRESS", completion: 68, updatedAt: "2026-02-20" },
    ],
    rightPanelTitle: "Pipeline des stages",
    rightPanelÉléments: [
      { label: "Validation tuteur en attente", value: "3" },
      { label: "Convention pending signature", value: "2" },
      { label: "Points de période d'essai cette semaine", value: "6" },
      { label: "Stagiaires au dossier complet", value: "19" },
    ],
  },
  contracts: {
    title: "Contrats",
    description: "Suivi centralisé de l'ensemble des contrats de travail",
    kpis: [
      { label: "Contrats actifs", value: "342", status: "ACTIVE" },
      { label: "Renouvellements à traiter", value: "19", status: "PENDING" },
      { label: "Contrats brouillon", value: "11", status: "DRAFT" },
      { label: "Résiliés", value: "34", status: "CANCELLED" },
    ],
    rows: [
      { name: "CDD - Finance Unité", owner: "Bureau des contrats", unit: "Finance", status: "PENDING", completion: 74, updatedAt: "2026-02-20" },
      { name: "CDI - HR Specialist", owner: "Admin RH", unit: "HR", status: "APPROVED", completion: 100, updatedAt: "2026-02-18" },
      { name: "Mission Contract - IT", owner: "Affaires juridiques", unit: "IT", status: "IN_PROGRESS", completion: 63, updatedAt: "2026-02-21" },
      { name: "Renewal - Procurement", owner: "Bureau des contrats", unit: "Opérations", status: "DRAFT", completion: 42, updatedAt: "2026-02-19" },
    ],
    rightPanelTitle: "Contrôle contrats",
    rightPanelÉléments: [
      { label: "Contrats without annexes", value: "7" },
      { label: "Upcoming expiries (30 days)", value: "9" },
      { label: "En attente legal review", value: "4" },
      { label: "Rejected drafts this month", value: "2" },
    ],
  },
  "org-chart": {
    title: "Organigramme",
    description: "Structure, lignes hiérarchiques et couverture managériale",
    kpis: [
      { label: "Departments", value: "18", status: "ACTIVE" },
      { label: "Manager Vacancies", value: "3", status: "PENDING" },
      { label: "Interim Managers", value: "5", status: "IN_PROGRESS" },
      { label: "Verified Unités", value: "15", status: "VERIFIED" },
    ],
    rows: [
      { name: "Finance Department", owner: "Claire Morel", unit: "HQ", status: "VERIFIED", completion: 100, updatedAt: "2026-02-17" },
      { name: "Regional HR East", owner: "Vacant", unit: "Région Est", status: "PENDING", completion: 44, updatedAt: "2026-02-20" },
      { name: "IT Services", owner: "Nicolas Blanc", unit: "HQ", status: "ACTIVE", completion: 88, updatedAt: "2026-02-21" },
      { name: "Affaires juridiques", owner: "Maya Fournier", unit: "HQ", status: "ACTIVE", completion: 96, updatedAt: "2026-02-19" },
    ],
    rightPanelTitle: "Validation hiérarchique",
    rightPanelÉléments: [
      { label: "Unassigned positions", value: "12" },
      { label: "Dual reporting conflicts", value: "2" },
      { label: "Unités pending approval", value: "4" },
      { label: "Last sync with directory", value: "Today 09:15" },
    ],
  },
  workflows: {
    title: "Workflows",
    description: "Modèles de processus et chaînes de validation",
    kpis: [
      { label: "Workflows actifs", value: "21", status: "ACTIVE" },
      { label: "Étapes bloquées", value: "6", status: "IN_PROGRESS" },
      { label: "Flux brouillon", value: "9", status: "DRAFT" },
      { label: "Terminés cette semaine", value: "37", status: "COMPLETED" },
    ],
    rows: [
      { name: "Leave Approval Chain", owner: "Opérations RH", unit: "HR", status: "ACTIVE", completion: 100, updatedAt: "2026-02-20" },
      { name: "Recruitment Validation", owner: "Équipe talents", unit: "HR", status: "IN_PROGRESS", completion: 79, updatedAt: "2026-02-21" },
      { name: "Contract Amendment", owner: "Affaires juridiques", unit: "Legal", status: "DRAFT", completion: 38, updatedAt: "2026-02-19" },
      { name: "Mission Settlement", owner: "Bureau finance", unit: "Finance", status: "PENDING", completion: 57, updatedAt: "2026-02-20" },
    ],
    rightPanelTitle: "SLA workflow",
    rightPanelÉléments: [
      { label: "Average cycle time", value: "2.8 days" },
      { label: "En retard approvals", value: "5" },
      { label: "Escalations triggered", value: "3" },
      { label: "Automation rate", value: "71%" },
    ],
  },
  tasks: {
    title: "Mes tâches",
    description: "File personnelle des validations et actions RH",
    kpis: [
      { label: "Tâches assignées", value: "32", status: "ACTIVE" },
      { label: "Échéance aujourd'hui", value: "6", status: "PENDING" },
      { label: "En retard", value: "2", status: "REJECTED" },
      { label: "Terminées", value: "24", status: "COMPLETED" },
    ],
    rows: [
      { name: "Validate leave request LR-2026-219", owner: "Vous", unit: "HR", status: "PENDING", completion: 60, updatedAt: "2026-02-21" },
      { name: "Review mission report MSN-145", owner: "Vous", unit: "Finance", status: "IN_PROGRESS", completion: 45, updatedAt: "2026-02-21" },
      { name: "Approve contract renewal CT-98", owner: "Vous", unit: "Legal", status: "PENDING", completion: 52, updatedAt: "2026-02-20" },
      { name: "Publish onboarding checklist", owner: "Vous", unit: "HR", status: "COMPLETED", completion: 100, updatedAt: "2026-02-19" },
    ],
    rightPanelTitle: "Priorités d'exécution",
    rightPanelÉléments: [
      { label: "Tasks blocked by missing docs", value: "3" },
      { label: "Tasks with SLA < 24h", value: "4" },
      { label: "Delegated tasks", value: "2" },
      { label: "Completion rate this week", value: "89%" },
    ],
  },
  "sick-leave": {
    title: "Congés maladie",
    description: "Absences médicales, certificats et contrôles de reprise",
    kpis: [
      { label: "Open Cases", value: "17", status: "IN_PROGRESS" },
      { label: "Certificates En attente", value: "4", status: "PENDING" },
      { label: "Validated Cases", value: "39", status: "APPROVED" },
      { label: "Rejected Cases", value: "2", status: "REJECTED" },
    ],
    rows: [
      { name: "Case SL-2026-071", owner: "Medical Desk", unit: "IT", status: "PENDING", completion: 48, updatedAt: "2026-02-20" },
      { name: "Case SL-2026-073", owner: "Medical Desk", unit: "Finance", status: "IN_PROGRESS", completion: 66, updatedAt: "2026-02-21" },
      { name: "Case SL-2026-069", owner: "Medical Desk", unit: "HR", status: "APPROVED", completion: 100, updatedAt: "2026-02-18" },
      { name: "Case SL-2026-062", owner: "Medical Desk", unit: "Opérations", status: "COMPLETED", completion: 100, updatedAt: "2026-02-17" },
    ],
    rightPanelTitle: "Conformité médicale",
    rightPanelÉléments: [
      { label: "Return interviews scheduled", value: "5" },
      { label: "Cas > 15 jours", value: "3" },
      { label: "Missing certificates", value: "2" },
      { label: "Escalated to HR Director", value: "1" },
    ],
  },
  payroll: {
    title: "Paie",
    description: "Paie runs, controls and payment status",
    kpis: [
      { label: "Current Paie Run", value: "FEB-2026", status: "IN_PROGRESS" },
      { label: "Agents dans le cycle", value: "1,284", status: "ACTIVE" },
      { label: "Erreurs bloquantes", value: "6", status: "REJECTED" },
      { label: "Lots validés", value: "14", status: "APPROVED" },
    ],
    rows: [
      { name: "Central HQ Batch", owner: "Paie Team A", unit: "HQ", status: "APPROVED", completion: 100, updatedAt: "2026-02-21" },
      { name: "Regional East Batch", owner: "Paie Team B", unit: "Région Est", status: "IN_PROGRESS", completion: 73, updatedAt: "2026-02-21" },
      { name: "Regional North Batch", owner: "Paie Team C", unit: "Region North", status: "PENDING", completion: 61, updatedAt: "2026-02-20" },
      { name: "Contractors Batch", owner: "Paie Control", unit: "HQ", status: "DRAFT", completion: 39, updatedAt: "2026-02-19" },
    ],
    rightPanelTitle: "Paie Control",
    rightPanelÉléments: [
      { label: "Estimated total disbursement", value: "€2.42M" },
      { label: "Unresolved anomalies", value: "6" },
      { label: "Manual adjustments", value: "14" },
      { label: "Run target close", value: "2026-02-26" },
    ],
  },
  reviews: {
    title: "Évaluations de performance",
    description: "Cycles annuels d'évaluation, objectifs et retours managers",
    kpis: [
      { label: "Reviews Planned", value: "412", status: "ACTIVE" },
      { label: "Awaiting Manager", value: "53", status: "PENDING" },
      { label: "Calibrations Ongoing", value: "18", status: "IN_PROGRESS" },
      { label: "Finalized", value: "287", status: "COMPLETED" },
    ],
    rows: [
      { name: "Cycle 2026 - Finance", owner: "Finance Leads", unit: "Finance", status: "IN_PROGRESS", completion: 78, updatedAt: "2026-02-21" },
      { name: "Cycle 2026 - RH", owner: "HR Leads", unit: "HR", status: "APPROVED", completion: 100, updatedAt: "2026-02-20" },
      { name: "Cycle 2026 - IT", owner: "IT Leads", unit: "IT", status: "PENDING", completion: 67, updatedAt: "2026-02-21" },
      { name: "Cycle 2026 - Legal", owner: "Legal Leads", unit: "Legal", status: "DRAFT", completion: 41, updatedAt: "2026-02-19" },
    ],
    rightPanelTitle: "Gouvernance des évaluations",
    rightPanelÉléments: [
      { label: "Employees without objectives", value: "22" },
      { label: "Calibration sessions pending", value: "7" },
      { label: "Appeals submitted", value: "3" },
      { label: "Completion ratio", value: "69.7%" },
    ],
  },
  documents: {
    title: "Documents",
    description: "Référentiel documentaire agent et file de vérification",
    kpis: [
      { label: "Files Stored", value: "9,842", status: "ACTIVE" },
      { label: "Verification En attente", value: "37", status: "PENDING" },
      { label: "Imports rejetés", value: "5", status: "REJECTED" },
      { label: "Vérifiés cette semaine", value: "214", status: "VERIFIED" },
    ],
    rows: [
      { name: "Identity Documents Batch", owner: "Doc Control", unit: "HR", status: "IN_PROGRESS", completion: 76, updatedAt: "2026-02-21" },
      { name: "Medical Certificates", owner: "Medical Desk", unit: "HR", status: "PENDING", completion: 58, updatedAt: "2026-02-20" },
      { name: "Contract Annexes", owner: "Affaires juridiques", unit: "Legal", status: "VERIFIED", completion: 100, updatedAt: "2026-02-19" },
      { name: "Mission Receipts", owner: "Finance Control", unit: "Finance", status: "APPROVED", completion: 100, updatedAt: "2026-02-21" },
    ],
    rightPanelTitle: "Qualité documentaire",
    rightPanelÉléments: [
      { label: "Files missing metadata", value: "11" },
      { label: "Expiring docs < 90 days", value: "23" },
      { label: "Unreadable uploads", value: "2" },
      { label: "Storage usage", value: "71%" },
    ],
  },
  settings: {
    title: "Paramètres RH",
    description: "Configuration maîtresse des politiques, validations et accès",
    kpis: [
      { label: "Active Rules", value: "84", status: "ACTIVE" },
      { label: "En attente Changes", value: "9", status: "PENDING" },
      { label: "Draft Configs", value: "6", status: "DRAFT" },
      { label: "Audit Alerts", value: "1", status: "REJECTED" },
    ],
    rows: [
      { name: "Leave Quota Matrix", owner: "Admin RH", unit: "HR", status: "APPROVED", completion: 100, updatedAt: "2026-02-20" },
      { name: "Approval Delegation Rules", owner: "Ops Admin", unit: "Opérations", status: "IN_PROGRESS", completion: 69, updatedAt: "2026-02-21" },
      { name: "Access Roles Mapping", owner: "Security", unit: "IT", status: "PENDING", completion: 54, updatedAt: "2026-02-20" },
      { name: "Notification Templates", owner: "Platform Team", unit: "IT", status: "DRAFT", completion: 37, updatedAt: "2026-02-19" },
    ],
    rightPanelTitle: "Sécurité de configuration",
    rightPanelÉléments: [
      { label: "Changes requiring dual approval", value: "4" },
      { label: "Policy conflicts detected", value: "1" },
      { label: "Role exceptions", value: "8" },
      { label: "Last backup", value: "2026-02-21 03:00" },
    ],
  },
  reports: {
    title: "Rapports",
    description: "Centre de reporting opérationnel et conformité",
    kpis: [
      { label: "Rapports planifiés", value: "62", status: "ACTIVE" },
      { label: "Exécutions en échec", value: "3", status: "REJECTED" },
      { label: "En attente Validation", value: "8", status: "PENDING" },
      { label: "Published Today", value: "14", status: "COMPLETED" },
    ],
    rows: [
      { name: "Monthly Leave Summary", owner: "People Analytics", unit: "HR", status: "APPROVED", completion: 100, updatedAt: "2026-02-21" },
      { name: "Paie Control Report", owner: "Finance Control", unit: "Finance", status: "IN_PROGRESS", completion: 71, updatedAt: "2026-02-21" },
      { name: "Compliance Deviations", owner: "Audit Office", unit: "Legal", status: "PENDING", completion: 62, updatedAt: "2026-02-20" },
      { name: "Workforce Forecast", owner: "Planning Team", unit: "HQ", status: "DRAFT", completion: 46, updatedAt: "2026-02-19" },
    ],
    rightPanelTitle: "File de publication",
    rightPanelÉléments: [
      { label: "Rapports awaiting signature", value: "6" },
      { label: "Rapports auto-distributed", value: "41" },
      { label: "Late submissions", value: "2" },
      { label: "Consumers subscribed", value: "128" },
    ],
  },
};

interface ModulePageProps {
  moduleKey: keyof typeof moduleConfigs;
}

export function ModulePage({ moduleKey }: ModulePageProps) {
  const config = moduleConfigs[moduleKey];

  return (
    <div className="p-6 space-y-6 max-w-[1440px] mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">{config.title}</h1>
          <p className="text-sm text-muted-foreground">{config.description}</p>
        </div>
        <Button className="bg-primary text-white">Créer</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {config.kpis.map((kpi) => (
          <Card key={kpi.label}>
            <CardContent className="pt-5">
              <p className="text-xs text-muted-foreground uppercase">{kpi.label}</p>
              <div className="mt-2 flex items-center justify-between">
                <p className="text-2xl font-semibold">{kpi.value}</p>
                <StatusBadge status={kpi.status} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardContent className="pt-5">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 min-w-[260px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input className="pl-9" placeholder="Rechercher..." />
            </div>
            <Select defaultValue="all-status">
              <SelectTrigger className="w-[170px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-status">Tous les statuts</SelectItem>
                <SelectItem value="pending">En attente</SelectItem>
                <SelectItem value="in-progress">En cours</SelectItem>
                <SelectItem value="approved">Approuvé</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all-units">
              <SelectTrigger className="w-[170px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-units">Toutes les unités</SelectItem>
                <SelectItem value="hr">HR</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="it">IT</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>{config.title} Éléments</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nom</TableHead>
                  <TableHead>Responsable</TableHead>
                  <TableHead>Unité</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Complétude</TableHead>
                  <TableHead>Mis à jour</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {config.rows.map((row) => (
                  <TableRow key={row.name}>
                    <TableCell className="font-medium">{row.name}</TableCell>
                    <TableCell>{row.owner}</TableCell>
                    <TableCell className="text-muted-foreground">{row.unit}</TableCell>
                    <TableCell>
                      <StatusBadge status={row.status} />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={row.completion} className="w-24" />
                        <span className="text-xs text-muted-foreground">{row.completion}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{row.updatedAt}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        Voir
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{config.rightPanelTitle}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {config.rightPanelÉléments.map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-md bg-muted p-3">
                  <span className="text-sm text-muted-foreground">{item.label}</span>
                  <span className="text-sm font-semibold">{item.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
