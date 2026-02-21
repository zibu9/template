import { KPICard } from "../components/common/kpi-card";
import { StatusBadge } from "../components/common/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { 
  Users, 
  Clock, 
  Plane, 
  DollarSign, 
  FolderOpen 
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";

const leaveData = [
  { type: "Annuel", count: 45 },
  { type: "Maladie", count: 12 },
  { type: "Maternité", count: 8 },
  { type: "Paternité", count: 5 },
  { type: "Sans solde", count: 3 },
];

const recentActivities = [
  {
    id: "1",
    agent: "Marie Dupont",
    action: "Demande de congé soumise",
    type: "Congé annuel",
    date: "2026-02-20",
    status: "PENDING" as const,
  },
  {
    id: "2",
    agent: "Jean Martin",
    action: "Rapport de mission approuvé",
    type: "Mission à Paris",
    date: "2026-02-20",
    status: "APPROVED" as const,
  },
  {
    id: "3",
    agent: "Sophie Bernard",
    action: "Contrat créé",
    type: "Contrat permanent",
    date: "2026-02-19",
    status: "DRAFT" as const,
  },
  {
    id: "4",
    agent: "Pierre Dubois",
    action: "Demande de congé rejetée",
    type: "Congé maladie",
    date: "2026-02-19",
    status: "REJECTED" as const,
  },
  {
    id: "5",
    agent: "Claire Lefebvre",
    action: "Mission démarrée",
    type: "Mission à Lyon",
    date: "2026-02-18",
    status: "IN_PROGRESS" as const,
  },
];

export function Dashboard() {
  return (
    <div className="p-6 space-y-6 max-w-[1440px] mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Tableau de bord RH</h1>
          <p className="text-sm text-muted-foreground">Vue d'ensemble des indicateurs et activités RH</p>
        </div>
        <div className="text-sm text-muted-foreground">
          Dernière mise à jour : {new Date().toLocaleString("fr-FR", { 
            month: "short", 
            day: "numeric", 
            year: "numeric", 
            hour: "2-digit", 
            minute: "2-digit" 
          })}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <KPICard
          title="Contrats actifs"
          value={342}
          icon={Users}
          trend={{ value: "+12 ce mois", isPositive: true }}
          color="text-blue-600"
        />
        <KPICard
          title="Validations en attente"
          value={23}
          icon={Clock}
          trend={{ value: "5 urgentes", isPositive: false }}
          color="text-orange-600"
        />
        <KPICard
          title="Missions en cours"
          value={18}
          icon={Plane}
          trend={{ value: "+3 cette semaine", isPositive: true }}
          color="text-green-600"
        />
        <KPICard
          title="Cycles de paie"
          value="€2.4M"
          icon={DollarSign}
          color="text-purple-600"
        />
        <KPICard
          title="Dossiers incomplets"
          value={45}
          icon={FolderOpen}
          trend={{ value: "-8 vs mois dernier", isPositive: true }}
          color="text-red-600"
        />
      </div>

      {/* Charts and Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leave Distribution Chart */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Répartition des congés</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={leaveData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="type" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#1e3a8a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Latest HR Activities */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Dernières activités RH</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Agent</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Statut</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentActivities.map((activity) => (
                  <TableRow key={activity.id}>
                    <TableCell className="font-medium">{activity.agent}</TableCell>
                    <TableCell>{activity.action}</TableCell>
                    <TableCell className="text-muted-foreground">{activity.type}</TableCell>
                    <TableCell className="text-muted-foreground">{activity.date}</TableCell>
                    <TableCell>
                      <StatusBadge status={activity.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
