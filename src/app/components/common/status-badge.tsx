import { Badge } from "../ui/badge";

type StatusType = 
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

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

const statusConfig: Record<StatusType, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  APPROVED: { label: "Approuvé", variant: "default" },
  REJECTED: { label: "Rejeté", variant: "destructive" },
  DRAFT: { label: "Brouillon", variant: "secondary" },
  IN_PROGRESS: { label: "En cours", variant: "outline" },
  PENDING: { label: "En attente", variant: "outline" },
  VERIFIED: { label: "Vérifié", variant: "default" },
  ACTIVE: { label: "Actif", variant: "default" },
  INACTIVE: { label: "Inactif", variant: "secondary" },
  COMPLETED: { label: "Terminé", variant: "default" },
  CANCELLED: { label: "Annulé", variant: "destructive" },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  
  const getVariantClasses = () => {
    switch (config.variant) {
      case "default":
        return "bg-green-100 text-green-800 border-green-200";
      case "destructive":
        return "bg-red-100 text-red-800 border-red-200";
      case "secondary":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "outline":
        return "bg-blue-50 text-blue-800 border-blue-200";
      default:
        return "";
    }
  };

  return (
    <Badge 
      variant={config.variant} 
      className={`${getVariantClasses()} ${className}`}
    >
      {config.label}
    </Badge>
  );
}
