import { useAppMode } from "@/contexts/AppModeContext";
import { Badge } from "@/components/ui/badge";
import { User, UserCheck, ShieldCheck } from "lucide-react";

export function ModeIndicator() {
  const { mode, isCreatorMode, isSubscriberMode, isAdminMode } = useAppMode();

  const getModeIcon = () => {
    if (isCreatorMode) return <User className="h-4 w-4" />;
    if (isSubscriberMode) return <UserCheck className="h-4 w-4" />;
    if (isAdminMode) return <ShieldCheck className="h-4 w-4" />;
    return <User className="h-4 w-4" />;
  };

  const getModeColor = () => {
    if (isCreatorMode) return "bg-purple-600 text-white";
    if (isSubscriberMode) return "bg-blue-600 text-white";
    if (isAdminMode) return "bg-red-600 text-white";
    return "bg-purple-600 text-white";
  };

  const getModeLabel = () => {
    if (isCreatorMode) return "Creator View";
    if (isSubscriberMode) return "Subscriber View";
    if (isAdminMode) return "Admin View";
    return "Creator View";
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Badge className={`${getModeColor()} px-3 py-2 font-medium text-sm flex items-center gap-2 shadow-lg border-0`}>
        {getModeIcon()}
        {getModeLabel()}
      </Badge>
    </div>
  );
}