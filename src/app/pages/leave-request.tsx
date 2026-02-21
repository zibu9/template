import { useState } from "react";
import { ArrowLeft, Check, X } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Stepper } from "../components/common/stepper";
import { StatusBadge } from "../components/common/status-badge";
import { Timeline } from "../components/common/timeline";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Link } from "react-router";

const steps = [
  { label: "Soumission", status: "completed" as const },
  { label: "Contrôle technique", status: "completed" as const },
  { label: "Validation hiérarchique", status: "active" as const },
  { label: "DAF", status: "pending" as const },
  { label: "DG", status: "pending" as const },
  { label: "Finalisé", status: "pending" as const },
];

const processHistory = [
  {
    id: "1",
    title: "Contrôle technique validé",
    description: "Dates de congé vérifiées et suivi des absences mis à jour",
    timestamp: "2026-02-20 11:30",
    user: { name: "System", initials: "SY" },
    action: "approved" as const,
  },
  {
    id: "2",
    title: "Demande de congé soumise",
    description: "Demande de congé annuel pour 10 jours",
    timestamp: "2026-02-20 09:15",
    user: { name: "Marie Dupont", initials: "MD" },
    action: "submitted" as const,
  },
];

export function LeaveRequest() {
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [approveDialogOpen, setApproveDialogOpen] = useState(false);
  const [rejectionMotif, setRejectionMotif] = useState("");
  const [approvalComment, setApprovalComment] = useState("");
  const [isFinalized, setIsFinalized] = useState(false);

  const handleApprove = () => {
    setApproveDialogOpen(false);
    setIsFinalized(true);
  };

  const handleReject = () => {
    if (rejectionMotif.trim()) {
      setRejectDialogOpen(false);
      setIsFinalized(true);
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-semibold text-foreground">Workflow de demande de congé</h1>
          <p className="text-sm text-muted-foreground">Traiter et valider les demandes de congé</p>
        </div>
        <StatusBadge status="IN_PROGRESS" />
      </div>

      {/* Stepper */}
      <Card>
        <CardContent className="pt-6">
          <Stepper steps={steps} />
        </CardContent>
      </Card>

      {/* Status Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center justify-between">
        <div>
          <h3 className="font-medium text-blue-900">En attente de validation hiérarchique</h3>
          <p className="text-sm text-blue-700">Cette demande requiert la validation du supérieur direct</p>
        </div>
        <div className="text-sm text-blue-600">ID demande : LR-2026-00234</div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Form Section */}
        <div className="col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Détails de la demande de congé</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Agent</Label>
                  <Input value="Marie Dupont" disabled />
                </div>
                <div className="space-y-2">
                  <Label>Agent ID</Label>
                  <Input value="EMP-00001" disabled />
                </div>
                <div className="space-y-2">
                  <Label>Type de congé</Label>
                  <Select defaultValue="annual" disabled={isFinalized}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="annual">Congé annuel</SelectItem>
                      <SelectItem value="sick">Congé maladie</SelectItem>
                      <SelectItem value="maternity">Congé maternité</SelectItem>
                      <SelectItem value="paternity">Congé paternité</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Nombre de jours</Label>
                  <Input type="number" value="10" disabled />
                </div>
                <div className="space-y-2">
                  <Label>Date de début</Label>
                  <Input type="date" value="2026-03-10" disabled />
                </div>
                <div className="space-y-2">
                  <Label>Date de fin</Label>
                  <Input type="date" value="2026-03-20" disabled />
                </div>
                <div className="space-y-2">
                  <Label>Agent intérimaire</Label>
                  <Input value="Jean Martin" disabled />
                </div>
                <div className="space-y-2">
                  <Label>Contact pendant le congé</Label>
                  <Input value="+33 6 12 34 56 78" disabled />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label>Motif</Label>
                  <Textarea 
                    value="Vacances familiales prévues pendant la période de mars." 
                    disabled 
                    rows={3}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Process Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Historique du traitement</CardTitle>
            </CardHeader>
            <CardContent>
              <Timeline events={processHistory} />
            </CardContent>
          </Card>
        </div>

        {/* Validation Panel */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Actions de validation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted p-4 rounded-lg space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Jours disponibles</span>
                  <span className="font-medium">25</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Jours utilisés</span>
                  <span className="font-medium">8</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Jours restants</span>
                  <span className="font-medium text-green-600">17</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Commentaire de validation (optionnel)</Label>
                <Textarea 
                  placeholder="Ajoutez des notes ou commentaires..."
                  value={approvalComment}
                  onChange={(e) => setApprovalComment(e.target.value)}
                  disabled={isFinalized}
                  rows={4}
                />
              </div>

              <div className="flex flex-col gap-2">
                <Button 
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                  onClick={() => setApproveDialogOpen(true)}
                  disabled={isFinalized}
                >
                  <Check className="w-4 h-4 mr-2" />
                  Approuver la demande
                </Button>
                <Button 
                  variant="destructive" 
                  className="w-full"
                  onClick={() => setRejectDialogOpen(true)}
                  disabled={isFinalized}
                >
                  <X className="w-4 h-4 mr-2" />
                  Rejeter la demande
                </Button>
              </div>

              {isFinalized && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-800">
                  Action terminée. La demande a été traitée.
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Liste de contrôle</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Solde de congés suffisant</p>
                  <p className="text-xs text-muted-foreground">Agent has enough days</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Agent intérimaire Assigned</p>
                  <p className="text-xs text-muted-foreground">Continuité de service assurée</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Aucun conflit</p>
                  <p className="text-xs text-muted-foreground">Pas de chevauchement détecté</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Approve Dialog */}
      <Dialog open={approveDialogOpen} onOpenChange={setApproveDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Approuver la demande de congé</DialogTitle>
            <DialogDescription>
              Confirmez-vous l'approbation de cette demande de congé ? Cette action fera passer la demande à l'étape suivante.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setApproveDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={handleApprove} className="bg-green-600 hover:bg-green-700">
              Confirmer l'approbation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reject Dialog */}
      <Dialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rejeter la demande de congé</DialogTitle>
            <DialogDescription>
              Veuillez renseigner un motif de rejet. Ce champ est obligatoire.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Motif de rejet *</Label>
              <Textarea
                placeholder="Indiquez le motif du rejet..."
                value={rejectionMotif}
                onChange={(e) => setRejectionMotif(e.target.value)}
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectDialogOpen(false)}>
              Annuler
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleReject}
              disabled={!rejectionMotif.trim()}
            >
              Confirmer le rejet
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
