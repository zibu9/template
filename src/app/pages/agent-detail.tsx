import { useParams } from "react-router";
import { ArrowLeft, Calendar, Plane, FileText, User } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { StatusBadge } from "../components/common/status-badge";
import { Timeline } from "../components/common/timeline";
import { FileUploader } from "../components/common/file-uploader";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Link } from "react-router";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { AlertCircle, CheckCircle, Clock } from "lucide-react";

const contracts = [
  {
    id: "1",
    type: "Contrat permanent",
    startDate: "2020-01-15",
    endDate: "N/A",
    status: "ACTIVE" as const,
  },
  {
    id: "2",
    type: "Affectation temporaire",
    startDate: "2019-06-01",
    endDate: "2019-12-31",
    status: "COMPLETED" as const,
  },
];

const leaveRecords = [
  {
    id: "1",
    type: "Congé annuel",
    startDate: "2026-03-10",
    endDate: "2026-03-20",
    days: 10,
    status: "APPROVED" as const,
  },
  {
    id: "2",
    type: "Congé maladie",
    startDate: "2026-01-15",
    endDate: "2026-01-17",
    days: 3,
    status: "APPROVED" as const,
  },
  {
    id: "3",
    type: "Congé annuel",
    startDate: "2025-12-20",
    endDate: "2026-01-05",
    days: 15,
    status: "APPROVED" as const,
  },
];

const missions = [
  {
    id: "1",
    destination: "Paris",
    purpose: "Réunion de revue budgétaire",
    startDate: "2026-02-25",
    endDate: "2026-02-27",
    status: "IN_PROGRESS" as const,
  },
  {
    id: "2",
    destination: "Lyon",
    purpose: "Conférence régionale",
    startDate: "2026-01-10",
    endDate: "2026-01-12",
    status: "COMPLETED" as const,
  },
];

const documents = [
  {
    id: "1",
    name: "Carte nationale d'identité",
    uploadDate: "2023-05-12",
    expiryDate: "2028-05-12",
    status: "VERIFIED" as const,
  },
  {
    id: "2",
    name: "Certificat médical",
    uploadDate: "2025-12-01",
    expiryDate: "2026-12-01",
    status: "VERIFIED" as const,
  },
  {
    id: "3",
    name: "Diplôme",
    uploadDate: "2023-01-20",
    expiryDate: "N/A",
    status: "VERIFIED" as const,
  },
  {
    id: "4",
    name: "Contrôle d'antécédents",
    uploadDate: "2026-01-15",
    expiryDate: "2027-01-15",
    status: "PENDING" as const,
  },
];

const auditLog = [
  {
    id: "1",
    title: "Profil mis à jour",
    description: "Les informations de contact ont été mises à jour",
    timestamp: "2026-02-20 14:30",
    user: { name: "Administrateur", initials: "AU" },
    action: "updated" as const,
  },
  {
    id: "2",
    title: "Demande de congé approuvée",
    description: "Le congé annuel du 10 au 20 mars a été approuvé",
    timestamp: "2026-02-19 10:15",
    user: { name: "Responsable RH", initials: "HM" },
    action: "approved" as const,
  },
  {
    id: "3",
    title: "Document ajouté",
    description: "Le document de contrôle d'antécédents a été ajouté",
    timestamp: "2026-01-15 16:45",
    user: { name: "Marie Dupont", initials: "MD" },
    action: "submitted" as const,
  },
  {
    id: "4",
    title: "Mission démarrée",
    description: "La mission à Paris a été lancée",
    timestamp: "2026-02-25 08:00",
    user: { name: "System", initials: "SY" },
    action: "updated" as const,
  },
];

export function AgentDetail() {
  const { id } = useParams();

  const getDocumentIcon = (status: string) => {
    switch (status) {
      case "VERIFIED":
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "PENDING":
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case "REJECTED":
        return <AlertCircle className="w-4 h-4 text-red-600" />;
      default:
        return null;
    }
  };

  const isExpiringSoon = (expiryDate: string) => {
    if (expiryDate === "N/A") return false;
    const expiry = new Date(expiryDate);
    const today = new Date();
    const daysUntilExpiry = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry <= 90 && daysUntilExpiry > 0;
  };

  return (
    <div className="p-6 space-y-6 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/agents">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-semibold text-foreground">Profil agent</h1>
          <p className="text-sm text-muted-foreground">Consulter et gerer les informations agent</p>
        </div>
      </div>

      {/* Agent Summary Card */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="w-20 h-20">
                <AvatarFallback className="bg-primary text-white text-xl">
                  <User className="w-10 h-10" />
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-xl font-semibold">Marie Dupont</h2>
                <p className="text-sm text-muted-foreground">Analyste senior</p>
                <p className="text-sm text-muted-foreground">Département Finance</p>
                <div className="mt-2">
                  <StatusBadge status="ACTIVE" />
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Calendar className="w-4 h-4 mr-2" />
                Creer un conge
              </Button>
              <Button variant="outline" size="sm">
                <Plane className="w-4 h-4 mr-2" />
                Creer une mission
              </Button>
              <Button variant="outline" size="sm">
                <FileText className="w-4 h-4 mr-2" />
                Creer un contrat
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Email</label>
              <p className="text-sm mt-1">marie.dupont@gov.fr</p>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Téléphone</label>
              <p className="text-sm mt-1">+33 1 23 45 67 89</p>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Matricule</label>
              <p className="text-sm mt-1">EMP-{id?.padStart(5, "0")}</p>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Date d'embauche</label>
              <p className="text-sm mt-1">15 janvier 2020</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="profile">Profil</TabsTrigger>
          <TabsTrigger value="contracts">Contrats</TabsTrigger>
          <TabsTrigger value="leave">Conges et absences</TabsTrigger>
          <TabsTrigger value="missions">Missions</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="audit">Journal d'audit</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Informations personnelles</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Nom complet</label>
                  <p className="text-base mt-1">Marie Dupont</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Date de naissance</label>
                  <p className="text-base mt-1">15 mars 1985</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Nationalite</label>
                  <p className="text-base mt-1">Française</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Situation familiale</label>
                  <p className="text-base mt-1">Mariée</p>
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-medium text-muted-foreground">Adresse</label>
                  <p className="text-base mt-1">45 Rue de la République, 75001 Paris, France</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Details d'emploi</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Poste</label>
                  <p className="text-base mt-1">Analyste senior</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Département</label>
                  <p className="text-base mt-1">Département Finance</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Grade</label>
                  <p className="text-base mt-1">Grade A - Niveau 3</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Superviseur</label>
                  <p className="text-base mt-1">Jean Martin</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contracts">
          <Card>
            <CardHeader>
              <CardTitle>Historique des contrats</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Date de debut</TableHead>
                    <TableHead>Date de fin</TableHead>
                    <TableHead>Statut</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {contracts.map((contract) => (
                    <TableRow key={contract.id}>
                      <TableCell className="font-medium">{contract.type}</TableCell>
                      <TableCell>{contract.startDate}</TableCell>
                      <TableCell>{contract.endDate}</TableCell>
                      <TableCell>
                        <StatusBadge status={contract.status} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="leave">
          <Card>
            <CardHeader>
              <CardTitle>Historique des congés</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Date de debut</TableHead>
                    <TableHead>Date de fin</TableHead>
                    <TableHead>Jours</TableHead>
                    <TableHead>Statut</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leaveRecords.map((leave) => (
                    <TableRow key={leave.id}>
                      <TableCell className="font-medium">{leave.type}</TableCell>
                      <TableCell>{leave.startDate}</TableCell>
                      <TableCell>{leave.endDate}</TableCell>
                      <TableCell>{leave.days}</TableCell>
                      <TableCell>
                        <StatusBadge status={leave.status} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="missions">
          <Card>
            <CardHeader>
              <CardTitle>Historique des missions</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Destination</TableHead>
                    <TableHead>Objet</TableHead>
                    <TableHead>Date de debut</TableHead>
                    <TableHead>Date de fin</TableHead>
                    <TableHead>Statut</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {missions.map((mission) => (
                    <TableRow key={mission.id}>
                      <TableCell className="font-medium">{mission.destination}</TableCell>
                      <TableCell>{mission.purpose}</TableCell>
                      <TableCell>{mission.startDate}</TableCell>
                      <TableCell>{mission.endDate}</TableCell>
                      <TableCell>
                        <StatusBadge status={mission.status} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Ajouter des documents</CardTitle>
            </CardHeader>
            <CardContent>
              <FileUploader />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Liste des documents</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nom du document</TableHead>
                    <TableHead>Date d'ajout</TableHead>
                    <TableHead>Date d'expiration</TableHead>
                    <TableHead>Statut</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {documents.map((doc) => (
                    <TableRow key={doc.id}>
                      <TableCell className="font-medium flex items-center gap-2">
                        {getDocumentIcon(doc.status)}
                        {doc.name}
                      </TableCell>
                      <TableCell>{doc.uploadDate}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {doc.expiryDate}
                          {isExpiringSoon(doc.expiryDate) && (
                            <AlertCircle className="w-4 h-4 text-orange-600" />
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={doc.status} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit">
          <Card>
            <CardHeader>
              <CardTitle>Chronologie des activités</CardTitle>
            </CardHeader>
            <CardContent>
              <Timeline events={auditLog} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}