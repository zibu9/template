import { Avatar, AvatarFallback } from "../ui/avatar";

interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  user: {
    name: string;
    initials: string;
  };
  action: "approved" | "rejected" | "submitted" | "updated" | "commented";
}

interface TimelineProps {
  events: TimelineEvent[];
}

export function Timeline({ events }: TimelineProps) {
  const getActionColor = (action: TimelineEvent["action"]) => {
    switch (action) {
      case "approved":
        return "bg-green-500";
      case "rejected":
        return "bg-red-500";
      case "submitted":
        return "bg-blue-500";
      case "updated":
        return "bg-yellow-500";
      case "commented":
        return "bg-gray-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="space-y-6">
      {events.map((event, index) => (
        <div key={event.id} className="flex gap-4">
          <div className="flex flex-col items-center">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-primary text-white text-xs">
                {event.user.initials}
              </AvatarFallback>
            </Avatar>
            {index < events.length - 1 && (
              <div className="w-0.5 flex-1 bg-border my-2"></div>
            )}
          </div>
          <div className="flex-1 pb-6">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-medium text-sm">{event.user.name}</span>
              <span className={`w-2 h-2 rounded-full ${getActionColor(event.action)}`}></span>
            </div>
            <p className="text-sm text-foreground">{event.title}</p>
            <p className="text-xs text-muted-foreground mt-1">{event.description}</p>
            <span className="text-xs text-muted-foreground">{event.timestamp}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
