import { FileText, Code, Columns } from "lucide-react";
import { motion } from "motion/react";

type View = "planning" | "code" | "split";

interface ViewToggleProps {
  activeView: View;
  onViewChange: (view: View) => void;
  planningBadge?: boolean;
  codeVersion?: number;
}

export function ViewToggle({ activeView, onViewChange, planningBadge, codeVersion }: ViewToggleProps) {
  const views = [
    { id: "planning" as View, label: "Planning", icon: FileText },
    { id: "code" as View, label: "Code", icon: Code },
    { id: "split" as View, label: "Split", icon: Columns },
  ];

  return (
    <div className="inline-flex items-center gap-1 p-1 bg-muted rounded-lg">
      {views.map((view) => {
        const Icon = view.icon;
        const isActive = activeView === view.id;
        
        return (
          <button
            key={view.id}
            onClick={() => onViewChange(view.id)}
            className={`relative px-4 py-2 rounded-md text-sm transition-colors ${
              isActive
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="activeViewBg"
                className="absolute inset-0 bg-background border border-border rounded-md"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <div className="relative flex items-center gap-2">
              <Icon className="w-4 h-4" />
              <span>{view.label}</span>
              
              {/* Badges */}
              {view.id === "planning" && planningBadge && (
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              )}
              {view.id === "code" && codeVersion && codeVersion > 1 && (
                <div className="px-1.5 py-0.5 bg-primary/20 text-primary text-[10px] rounded">
                  v{codeVersion}
                </div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
