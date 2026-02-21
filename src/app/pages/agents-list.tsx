import { useState } from "react";
import { Search, Filter, Eye, FileText, Plane } from "lucide-react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { StatusBadge } from "../components/common/status-badge";
import { Progress } from "../components/ui/progress";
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
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../components/ui/sheet";
import { Link } from "react-router";

interface Agent {
  id: string;
  name: string;
  position: string;
  unit: string;
  contractStatus: "ACTIVE" | "INACTIVE";
  fileCompleteness: number;
  email: string;
  phone: string;
}

const agents: Agent[] = [
  {
    id: "1",
    name: "Marie Dupont",
    position: "Senior Analyst",
    unit: "Finance Department",
    contractStatus: "ACTIVE",
    fileCompleteness: 95,
    email: "marie.dupont@gov.fr",
    phone: "+33 1 23 45 67 89",
  },
  {
    id: "2",
    name: "Jean Martin",
    position: "HR Specialist",
    unit: "Human Resources",
    contractStatus: "ACTIVE",
    fileCompleteness: 100,
    email: "jean.martin@gov.fr",
    phone: "+33 1 23 45 67 90",
  },
  {
    id: "3",
    name: "Sophie Bernard",
    position: "Project Manager",
    unit: "IT Department",
    contractStatus: "ACTIVE",
    fileCompleteness: 78,
    email: "sophie.bernard@gov.fr",
    phone: "+33 1 23 45 67 91",
  },
  {
    id: "4",
    name: "Pierre Dubois",
    position: "Legal Advisor",
    unit: "Legal Department",
    contractStatus: "INACTIVE",
    fileCompleteness: 65,
    email: "pierre.dubois@gov.fr",
    phone: "+33 1 23 45 67 92",
  },
  {
    id: "5",
    name: "Claire Lefebvre",
    position: "Communications Officer",
    unit: "Communications",
    contractStatus: "ACTIVE",
    fileCompleteness: 88,
    email: "claire.lefebvre@gov.fr",
    phone: "+33 1 23 45 67 93",
  },
];

export function AgentsList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);

  const filteredAgents = agents.filter((agent) => {
    const matchesSearch =
      agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || agent.contractStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 space-y-6 max-w-[1440px] mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Agents</h1>
          <p className="text-sm text-muted-foreground">Gérez tous les agents et leurs dossiers</p>
        </div>
        <Button className="bg-primary text-white">Ajouter un agent</Button>
      </div>

      {/* Filter Bar */}
      <div className="flex gap-4 items-center bg-card p-4 rounded-lg border border-border">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher par nom ou poste..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Statut du contrat" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les statuts</SelectItem>
            <SelectItem value="ACTIVE">Actif</SelectItem>
            <SelectItem value="INACTIVE">Inactif</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="icon">
          <Filter className="w-4 h-4" />
        </Button>
      </div>

      {/* Agents Table */}
      <div className="bg-card rounded-lg border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nom</TableHead>
              <TableHead>Poste</TableHead>
              <TableHead>Unité</TableHead>
              <TableHead>Statut du contrat</TableHead>
              <TableHead>Complétude du dossier</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAgents.map((agent) => (
              <TableRow
                key={agent.id}
                className="cursor-pointer hover:bg-accent"
                onClick={() => setSelectedAgent(agent)}
              >
                <TableCell className="font-medium">{agent.name}</TableCell>
                <TableCell>{agent.position}</TableCell>
                <TableCell className="text-muted-foreground">{agent.unit}</TableCell>
                <TableCell>
                  <StatusBadge status={agent.contractStatus} />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Progress value={agent.fileCompleteness} className="w-24" />
                    <span className="text-xs text-muted-foreground">{agent.fileCompleteness}%</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Link to={`/agents/${agent.id}`}>
                      <Button variant="ghost" size="icon" title="Voir le détail">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button variant="ghost" size="icon" title="Créer un contrat">
                      <FileText className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" title="Démarrer une mission">
                      <Plane className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Right-side drawer preview */}
      <Sheet open={!!selectedAgent} onOpenChange={() => setSelectedAgent(null)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Aperçu agent</SheetTitle>
          </SheetHeader>
          {selectedAgent && (
            <div className="mt-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Nom</label>
                <p className="text-base">{selectedAgent.name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Poste</label>
                <p className="text-base">{selectedAgent.position}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Unité</label>
                <p className="text-base">{selectedAgent.unit}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">E-mail</label>
                <p className="text-base">{selectedAgent.email}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Téléphone</label>
                <p className="text-base">{selectedAgent.phone}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Statut du contrat</label>
                <div className="mt-1">
                  <StatusBadge status={selectedAgent.contractStatus} />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Complétude du dossier</label>
                <div className="mt-2 flex items-center gap-2">
                  <Progress value={selectedAgent.fileCompleteness} className="flex-1" />
                  <span className="text-sm">{selectedAgent.fileCompleteness}%</span>
                </div>
              </div>
              <div className="pt-4">
                <Link to={`/agents/${selectedAgent.id}`}>
                  <Button className="w-full">Voir le profil complet</Button>
                </Link>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
