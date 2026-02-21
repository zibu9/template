import { useState } from "react";
import { ArrowLeft, Upload, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { StatusBadge } from "../components/common/status-badge";
import { FileUploader } from "../components/common/file-uploader";
import { Progress } from "../components/ui/progress";
import { Link } from "react-router";

const requiredDocuments = [
  { id: "1", name: "Ordre de mission", status: "completed" },
  { id: "2", name: "Autorisation de déplacement", status: "completed" },
  { id: "3", name: "Validation budgétaire", status: "completed" },
  { id: "4", name: "Réservation d'hébergement", status: "completed" },
];

const reportDocuments = [
  { id: "1", name: "Rapport de mission", required: true, uploaded: false },
  { id: "2", name: "État des frais", required: true, uploaded: false },
  { id: "3", name: "Justificatifs", required: true, uploaded: false },
  { id: "4", name: "Compte-rendu de réunion", required: false, uploaded: false },
];

export function MissionWorkflow() {
  const [uploadedReports, setUploadedReports] = useState<string[]>([]);

  const handleReportUpload = (docId: string) => {
    setUploadedReports([...uploadedReports, docId]);
  };

  const requiredUploaded = reportDocuments
    .filter((doc) => doc.required)
    .filter((doc) => uploadedReports.includes(doc.id)).length;
  const totalRequired = reportDocuments.filter((doc) => doc.required).length;
  const uploadProgress = (requiredUploaded / totalRequired) * 100;

  return (
    <div className="p-6 space-y-6 max-w-[1440px] mx-auto">
      <div className="flex items-center gap-4">
        <Link to="/">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-semibold text-foreground">Workflow mission</h1>
          <p className="text-sm text-muted-foreground">Suivre et gérer l'avancement des missions</p>
        </div>
        <StatusBadge status="IN_PROGRESS" />
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-4 gap-6">
            <div>
              <label className="text-xs font-medium text-muted-foreground uppercase">ID mission</label>
              <p className="text-base font-semibold mt-1">MSN-2026-00145</p>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground uppercase">Agent</label>
              <p className="text-base mt-1">Marie Dupont</p>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground uppercase">Destination</label>
              <p className="text-base mt-1">Paris, France</p>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground uppercase">Objet</label>
              <p className="text-base mt-1">Réunion de revue budgétaire</p>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground uppercase">Date de début</label>
              <p className="text-base mt-1">25 février 2026</p>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground uppercase">Date de fin</label>
              <p className="text-base mt-1">27 février 2026</p>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground uppercase">Durée</label>
              <p className="text-base mt-1">3 jours</p>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground uppercase">Statut</label>
              <div className="mt-1">
                <StatusBadge status="IN_PROGRESS" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Synthèse financière</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-muted p-4 rounded-lg space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Hébergement</span>
                    <span className="text-sm font-medium">€450.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Transport</span>
                    <span className="text-sm font-medium">€200.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Per diem (3 jours × €80)</span>
                    <span className="text-sm font-medium">€240.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Divers</span>
                    <span className="text-sm font-medium">€110.00</span>
                  </div>
                  <div className="pt-3 border-t border-border">
                    <div className="flex justify-between">
                      <span className="font-medium">Budget total</span>
                      <span className="font-semibold text-lg">€1,000.00</span>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-blue-900">Avance versée (80%)</span>
                    <span className="text-sm font-medium text-blue-900">€800.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-blue-900">Retenue (20%)</span>
                    <span className="text-sm font-medium text-blue-900">€200.00</span>
                  </div>
                  <p className="text-xs text-blue-700 mt-2">
                    20% retenus jusqu'au dépôt du rapport de mission
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Documents obligatoires</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {requiredDocuments.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-3 bg-muted rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-sm font-medium">{doc.name}</span>
                    </div>
                    <span className="text-xs text-green-600 font-medium">Terminé</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Dépôt du rapport de mission</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-900">Action requise</p>
                  <p className="text-xs text-yellow-700 mt-1">
                    Veuillez déposer tous les documents obligatoires pour clôturer la mission et débloquer le solde (20%).
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {reportDocuments.map((doc) => {
                  const isUploaded = uploadedReports.includes(doc.id);
                  return (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between p-3 border border-border rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        {isUploaded ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : doc.required ? (
                          <Clock className="w-5 h-5 text-orange-600" />
                        ) : (
                          <Clock className="w-5 h-5 text-gray-400" />
                        )}
                        <div>
                          <p className="text-sm font-medium">{doc.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {doc.required ? "Obligatoire" : "Optionnel"}
                          </p>
                        </div>
                      </div>
                      {!isUploaded && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleReportUpload(doc.id)}
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Déposer
                        </Button>
                      )}
                      {isUploaded && (
                        <span className="text-xs text-green-600 font-medium">Déposé</span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="pt-4">
                <FileUploader />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Statut mission</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center py-4">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-3">
                  <Clock className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold">En cours</h3>
                <p className="text-sm text-muted-foreground mt-1">Mission en cours</p>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Date de début</span>
                  <span className="font-medium">25 fév. 2026</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Fin prévue</span>
                  <span className="font-medium">27 fév. 2026</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Jours écoulés</span>
                  <span className="font-medium">2 sur 3</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Statut de paiement</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm">Avance payée</span>
                  </div>
                  <span className="text-sm font-medium">€800.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-orange-600" />
                    <span className="text-sm">Solde en attente</span>
                  </div>
                  <span className="text-sm font-medium">€200.00</span>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-2">Progression du dépôt</p>
                <Progress value={uploadProgress} className="h-2" />
                <p className="text-xs text-muted-foreground mt-2">
                  {requiredUploaded} sur {totalRequired} documents obligatoires déposés
                </p>
              </div>

              {uploadProgress === 100 && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <p className="text-xs text-green-800">
                    Tous les documents obligatoires sont déposés. Le solde sera traité sous 5 jours ouvrables.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Actions rapides</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start" size="sm">
                Voir l'ordre de mission
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                Télécharger le formulaire de frais
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                Contacter le support
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
