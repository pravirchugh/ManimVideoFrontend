import { useState } from "react";
import { Plus, Play, CheckCircle, Loader, XCircle, Clock } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { NewVideoModal, type VideoConfig } from "./NewVideoModal";

const MOCK_RUNS = [
  {
    id: "1",
    title: "Pythagorean Theorem",
    status: "complete",
    model: "GPT-4",
    timestamp: "2 hours ago",
    thumbnail: "linear-gradient(135deg, #4285F4 0%, #0F9D58 100%)"
  },
  {
    id: "2",
    title: "Fourier Transform",
    status: "rendering",
    model: "GPT-4",
    timestamp: "5 minutes ago",
    thumbnail: "linear-gradient(135deg, #F4B400 0%, #DB4437 100%)"
  },
  {
    id: "3",
    title: "Binary Search Tree",
    status: "failed",
    model: "GPT-3.5",
    timestamp: "1 day ago",
    thumbnail: "linear-gradient(135deg, #DB4437 0%, #3E2723 100%)"
  },
  {
    id: "4",
    title: "Calculus Derivatives",
    status: "complete",
    model: "GPT-4",
    timestamp: "3 days ago",
    thumbnail: "linear-gradient(135deg, #0F9D58 0%, #4285F4 100%)"
  },
];

const getStatusConfig = (status: string) => {
  switch (status) {
    case "complete":
      return {
        label: "Complete",
        variant: "default" as const,
        icon: CheckCircle,
        className: "bg-[#0F9D58] text-white hover:bg-[#0F9D58]/90"
      };
    case "rendering":
      return {
        label: "Rendering",
        variant: "secondary" as const,
        icon: Loader,
        className: "bg-[#F4B400] text-[#3E2723] hover:bg-[#F4B400]/90 animate-pulse"
      };
    case "failed":
      return {
        label: "Failed",
        variant: "destructive" as const,
        icon: XCircle,
        className: "bg-[#DB4437] text-white hover:bg-[#DB4437]/90"
      };
    default:
      return {
        label: "Pending",
        variant: "outline" as const,
        icon: Clock,
        className: ""
      };
  }
};

export function Dashboard() {
  const navigate = useNavigate();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [showNewVideoModal, setShowNewVideoModal] = useState(false);

  const handleStartVideo = (config: VideoConfig) => {
    setShowNewVideoModal(false);
    navigate("/chat/new", { state: { config } });
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl text-foreground mb-2">Your Videos</h1>
          <p className="text-muted-foreground">Manage your Manim video generations</p>
        </div>
        <Button
          onClick={() => setShowNewVideoModal(true)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
        >
          <Plus className="w-5 h-5" />
          New Video
        </Button>
      </div>

      {MOCK_RUNS.length === 0 ? (
        <Card className="p-16 flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
            <Play className="w-12 h-12 text-muted-foreground" />
          </div>
          <h3 className="text-xl mb-2">No videos yet</h3>
          <p className="text-muted-foreground mb-6 max-w-sm">
            Get started by creating your first animated explainer video
          </p>
          <Button
            onClick={() => setShowNewVideoModal(true)}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            Create your first video
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_RUNS.map((run, index) => {
            const statusConfig = getStatusConfig(run.status);
            const StatusIcon = statusConfig.icon;

            return (
              <motion.div
                key={run.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onHoverStart={() => setHoveredId(run.id)}
                onHoverEnd={() => setHoveredId(null)}
              >
                <Card
                  className="overflow-hidden cursor-pointer transition-all hover:shadow-lg border border-border/50"
                  onClick={() => navigate(`/chat/${run.id}`)}
                >
                  <div
                    className="h-40 relative"
                    style={{ background: run.thumbnail }}
                  >
                    {hoveredId === run.id && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 bg-black/40 flex items-center justify-center"
                      >
                        <div className="text-white text-sm px-4 py-2 bg-black/50 rounded-lg">
                          Open
                        </div>
                      </motion.div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="mb-2 text-foreground">{run.title}</h3>
                    <div className="flex items-center justify-between mb-3">
                      <Badge className={statusConfig.className}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {statusConfig.label}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{run.model}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{run.timestamp}</p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      <NewVideoModal
        open={showNewVideoModal}
        onOpenChange={setShowNewVideoModal}
        onStart={handleStartVideo}
      />
    </div>
  );
}