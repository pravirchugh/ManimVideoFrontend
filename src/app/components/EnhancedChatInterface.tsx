import { useState, useEffect } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { ScrollArea } from "./ui/scroll-area";
import { ChevronDown, CheckCircle, Loader, ArrowLeft, Activity, Zap, Pause, XCircle } from "lucide-react";
import { motion } from "motion/react";
import { ViewToggle } from "./ViewToggle";
import { PlanningView } from "./PlanningView";
import Editor from "@monaco-editor/react";

type GenerationStatus = "planning" | "generating" | "rendering" | "complete" | "error";
type View = "planning" | "code" | "split";

const MOCK_SCENES = [
  { id: "1", title: "Introduction", status: "complete", subPlansComplete: 3, subPlansTotal: 3 },
  { id: "2", title: "Core Concept", status: "planning", subPlansComplete: 2, subPlansTotal: 3 },
  { id: "3", title: "Mathematical Proof", status: "pending", subPlansComplete: 0, subPlansTotal: 3 },
  { id: "4", title: "Visual Demonstration", status: "pending", subPlansComplete: 0, subPlansTotal: 3 },
  { id: "5", title: "Conclusion", status: "pending", subPlansComplete: 0, subPlansTotal: 3 },
];

const MOCK_CODE = `from manim import *

class Scene2(Scene):
    def construct(self):
        # Create right triangle
        triangle = Polygon(
            ORIGIN, 3*RIGHT, 3*RIGHT + 4*UP,
            color=WHITE, stroke_width=3
        )
        
        self.play(Create(triangle))
        self.wait()`;

export function EnhancedChatInterface() {
  const { runId } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [status, setStatus] = useState<GenerationStatus>("planning");
  const [progress, setProgress] = useState(40);
  const [activeView, setActiveView] = useState<View>((searchParams.get("view") as View) || "planning");
  const [expandedScene, setExpandedScene] = useState<string>("2");

  useEffect(() => {
    setSearchParams({ view: activeView });
  }, [activeView, setSearchParams]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "complete":
        return <CheckCircle className="w-4 h-4 text-[#0F9D58]" />;
      case "planning":
        return <Loader className="w-4 h-4 text-primary animate-spin" />;
      default:
        return <div className="w-4 h-4 rounded-full border-2 border-border" />;
    }
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="h-16 border-b border-border bg-card px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h2 className="text-foreground">Pythagorean Theorem</h2>
            <p className="text-xs text-muted-foreground">Run #{runId}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <ViewToggle
            activeView={activeView}
            onViewChange={setActiveView}
            planningBadge={status === "planning"}
            codeVersion={2}
          />

          <Badge className="bg-primary text-primary-foreground">
            <Loader className="w-3 h-3 mr-1 animate-spin" />
            {status === "planning" ? "Planning" : "Generating"}
          </Badge>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel: Scene Navigator */}
        <div className="w-72 border-r border-border bg-card p-4">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm mb-1">Scene Outline</h3>
              <p className="text-xs text-muted-foreground">
                {MOCK_SCENES.filter((s) => s.status === "complete").length}/{MOCK_SCENES.length} scenes complete
              </p>
            </div>
            <div className="flex gap-1">
              <Button variant="ghost" size="sm" className="h-6 text-xs">
                Expand all
              </Button>
            </div>
          </div>
          
          <ScrollArea className="h-[calc(100vh-250px)]">
            <div className="space-y-2">
              {MOCK_SCENES.map((scene) => (
                <div key={scene.id}>
                  <button
                    onClick={() => setExpandedScene(expandedScene === scene.id ? "" : scene.id)}
                    className={`w-full text-left p-3 rounded-lg border transition-colors ${
                      expandedScene === scene.id
                        ? "bg-accent border-primary"
                        : "bg-background border-border hover:bg-accent/50"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm">{scene.title}</span>
                      {getStatusIcon(scene.status)}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Scene {scene.id}</span>
                      {scene.status !== "pending" && (
                        <span className="text-xs text-muted-foreground">
                          {scene.subPlansComplete}/{scene.subPlansTotal} subplans
                        </span>
                      )}
                    </div>
                  </button>

                  {expandedScene === scene.id && scene.status !== "pending" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="ml-4 mt-2 space-y-1"
                    >
                      <div className="flex items-center gap-2 text-xs text-muted-foreground py-1">
                        <CheckCircle className="w-3 h-3 text-[#0F9D58]" />
                        Vision & Storyboard
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground py-1">
                        {scene.status === "planning" && scene.id === "2" ? (
                          <>
                            <Loader className="w-3 h-3 text-primary animate-spin" />
                            <span className="text-primary">Technical Plan...</span>
                          </>
                        ) : (
                          <>
                            <CheckCircle className="w-3 h-3 text-[#0F9D58]" />
                            Technical Implementation
                          </>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground py-1">
                        <div className="w-3 h-3 rounded-full border-2 border-border" />
                        Animation & Narration
                      </div>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
              <span>Overall Progress</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>

        {/* Center Panel: Planning/Code View */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {activeView === "planning" && <PlanningView />}
          
          {activeView === "code" && (
            <>
              <div className="p-4 border-b border-border bg-card flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span>Scene 2: The Core Theorem</span>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm" className="h-7 text-xs">
                      v0
                    </Button>
                    <Button variant="default" size="sm" className="h-7 text-xs bg-primary">
                      v1 (current)
                    </Button>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>84 lines</span>
                  <span>•</span>
                  <span>1,250 tokens</span>
                </div>
              </div>
              
              <div className="flex-1 overflow-hidden">
                <Editor
                  height="100%"
                  defaultLanguage="python"
                  value={MOCK_CODE}
                  theme="vs-light"
                  options={{
                    readOnly: true,
                    minimap: { enabled: false },
                    fontSize: 14,
                    lineNumbers: "on",
                    scrollBeyondLastLine: false,
                    wordWrap: "on",
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                />
              </div>
            </>
          )}

          {activeView === "split" && (
            <div className="flex-1 flex">
              <div className="flex-1 border-r border-border">
                <div className="p-3 border-b border-border bg-muted/20">
                  <h3 className="text-sm">📋 Planning</h3>
                </div>
                <PlanningView />
              </div>
              <div className="flex-1">
                <div className="p-3 border-b border-border bg-muted/20">
                  <h3 className="text-sm">💻 Code</h3>
                </div>
                <Editor
                  height="100%"
                  defaultLanguage="python"
                  value={MOCK_CODE}
                  theme="vs-light"
                  options={{
                    readOnly: true,
                    minimap: { enabled: false },
                    fontSize: 13,
                    lineNumbers: "on",
                    scrollBeyondLastLine: false,
                    wordWrap: "on",
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Right Panel: Agent Status */}
        <div className="w-80 border-l border-border bg-card p-4">
          <Card className="p-4 mb-4 bg-muted/20">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Activity className="w-4 h-4 text-primary-foreground" />
              </div>
              <h3 className="text-sm">Agent Status</h3>
            </div>
            
            <div className="space-y-3">
              <div>
                <div className="text-xs text-muted-foreground mb-1">Currently</div>
                <div className="text-sm">Planning Scene 2</div>
              </div>

              <div className="h-px bg-border" />

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs">
                  <CheckCircle className="w-3 h-3 text-[#0F9D58]" />
                  <span>Analyzing visual structure</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <Loader className="w-3 h-3 text-primary animate-spin" />
                  <span className="text-primary">Mapping Manim components</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="w-3 h-3 rounded-full border-2 border-border" />
                  <span>Scripting narration</span>
                </div>
              </div>

              <div className="h-px bg-border" />

              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Model</span>
                  <span>gpt-4o</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tokens used</span>
                  <span>3,847</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Elapsed</span>
                  <span>2m 34s</span>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-4 mb-4 bg-muted/20">
            <h4 className="text-sm mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              Live Activity
            </h4>
            <ScrollArea className="h-40">
              <div className="space-y-3 text-xs">
                <div>
                  <div className="text-muted-foreground mb-1">2:34 PM</div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-3 h-3 text-[#0F9D58]" />
                    <span>Scene 1 planning complete</span>
                  </div>
                </div>
                <div>
                  <div className="text-muted-foreground mb-1">2:35 PM</div>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <ArrowLeft className="w-3 h-3 rotate-180 text-muted-foreground" />
                      <span>Starting Scene 2 planning</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-[#0F9D58]" />
                      <span>Vision storyboard complete</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Loader className="w-3 h-3 text-primary animate-spin" />
                      <span className="text-primary">Technical plan streaming...</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollArea>
          </Card>

          <div className="space-y-2">
            <Button variant="outline" className="w-full justify-start text-[#F4B400] border-[#F4B400]/20 hover:bg-[#F4B400]/10">
              <Pause className="w-4 h-4 mr-2" />
              Pause Generation
            </Button>
            <Button variant="outline" className="w-full justify-start text-destructive border-destructive/20 hover:bg-destructive/10">
              <XCircle className="w-4 h-4 mr-2" />
              Cancel Run
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
