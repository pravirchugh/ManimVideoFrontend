import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { ScrollArea } from "./ui/scroll-area";
import { ChevronDown, CheckCircle, Loader, Play, Code, FileText, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import Editor from "@monaco-editor/react";

type GenerationStatus = "planning" | "generating" | "rendering" | "complete" | "error";

const MOCK_SCENES = [
  { id: "1", title: "Introduction", status: "complete" },
  { id: "2", title: "Core Concept", status: "complete" },
  { id: "3", title: "Mathematical Proof", status: "generating" },
  { id: "4", title: "Visual Demonstration", status: "pending" },
  { id: "5", title: "Conclusion", status: "pending" },
];

const MOCK_CODE = `from manim import *

class PythagoreanTheorem(Scene):
    def construct(self):
        # Title
        title = Text("Pythagorean Theorem", font_size=48)
        self.play(Write(title))
        self.wait()
        self.play(FadeOut(title))
        
        # Create right triangle
        triangle = Polygon(
            ORIGIN, RIGHT * 3, RIGHT * 3 + UP * 4,
            color=BLUE, fill_opacity=0.3
        )
        
        # Add labels
        a_label = MathTex("a", color=YELLOW).next_to(triangle, LEFT)
        b_label = MathTex("b", color=GREEN).next_to(triangle, DOWN)
        c_label = MathTex("c", color=RED).move_to(triangle.get_center() + RIGHT * 1.8 + UP * 2.2)
        
        self.play(Create(triangle))
        self.play(Write(a_label), Write(b_label), Write(c_label))
        self.wait()
        
        # Show the theorem
        theorem = MathTex("a^2", "+", "b^2", "=", "c^2")
        theorem.to_edge(UP)
        self.play(Write(theorem))
        self.wait(2)`;

export function ChatInterface() {
  const { runId } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<GenerationStatus>("generating");
  const [progress, setProgress] = useState(60);
  const [expandedScene, setExpandedScene] = useState<string | null>("3");

  useEffect(() => {
    // Simulate progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setStatus("complete");
          return 100;
        }
        return prev + 1;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "complete":
        return <CheckCircle className="w-4 h-4 text-[#0F9D58]" />;
      case "generating":
        return <Loader className="w-4 h-4 text-[#F4B400] animate-spin" />;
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
        <div className="flex items-center gap-3">
          <Badge className="bg-[#F4B400] text-[#3E2723] hover:bg-[#F4B400]/90">
            <Loader className="w-3 h-3 mr-1 animate-spin" />
            Generating
          </Badge>
          {status === "complete" && (
            <Button
              onClick={() => navigate(`/chat/${runId}/export`)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              View Export
            </Button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel: Scene Navigator */}
        <div className="w-72 border-r border-border bg-card p-4">
          <div className="mb-4">
            <h3 className="text-sm mb-1">Scene Outline</h3>
            <p className="text-xs text-muted-foreground">4/6 scenes complete</p>
          </div>
          <ScrollArea className="h-[calc(100vh-200px)]">
            <div className="space-y-2">
              {MOCK_SCENES.map((scene) => (
                <button
                  key={scene.id}
                  onClick={() => setExpandedScene(scene.id)}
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
                  <span className="text-xs text-muted-foreground">Scene {scene.id}</span>
                </button>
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

        {/* Center Panel: Code Generation */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-border bg-card flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Code className="w-5 h-5 text-muted-foreground" />
              <span>Code Generation</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>342 lines</span>
              <span>•</span>
              <span>2,450 tokens</span>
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
              }}
            />
          </div>

          <div className="border-t border-border">
            <Accordion type="single" collapsible>
              <AccordionItem value="logs" className="border-none">
                <AccordionTrigger className="px-4 py-2 hover:no-underline hover:bg-accent/50">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    <span className="text-sm">Generation Log</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                  <ScrollArea className="h-32">
                    <div className="space-y-2 text-xs font-mono">
                      <div className="text-muted-foreground">[12:34:12] Starting code generation...</div>
                      <div className="text-[#0F9D58]">[12:34:15] ✓ Scene 1 generated successfully</div>
                      <div className="text-[#0F9D58]">[12:34:18] ✓ Scene 2 generated successfully</div>
                      <div className="text-[#F4B400]">[12:34:22] ⟳ Generating Scene 3...</div>
                    </div>
                  </ScrollArea>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        {/* Right Panel: Preview */}
        <div className="w-80 border-l border-border bg-card p-4">
          <h3 className="text-sm mb-4">Live Preview</h3>
          
          {status === "rendering" && (
            <Card className="p-8 flex flex-col items-center justify-center text-center bg-muted/20">
              <Loader className="w-12 h-12 text-primary animate-spin mb-4" />
              <p className="text-sm mb-2">Rendering Scene 3...</p>
              <p className="text-xs text-muted-foreground">Est. 2 minutes remaining</p>
            </Card>
          )}

          {status === "generating" && (
            <Card className="aspect-video bg-gradient-to-br from-[#4285F4]/10 to-[#0F9D58]/10 flex items-center justify-center">
              <Play className="w-16 h-16 text-muted-foreground/50" />
            </Card>
          )}

          {status === "complete" && (
            <div className="space-y-4">
              <Card className="aspect-video bg-gradient-to-br from-[#4285F4] to-[#0F9D58] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity">
                <Play className="w-16 h-16 text-white" />
              </Card>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Play className="w-4 h-4 mr-2" />
                  Scene 1: Introduction
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Play className="w-4 h-4 mr-2" />
                  Scene 2: Core Concept
                </Button>
              </div>
            </div>
          )}

          <div className="mt-6">
            <h4 className="text-sm mb-3">Scene Context</h4>
            <Card className="p-3 text-xs space-y-2 bg-muted/20">
              <p className="text-muted-foreground">
                This scene introduces the Pythagorean theorem using an animated right triangle with labeled sides.
              </p>
              <div className="pt-2 border-t border-border">
                <details>
                  <summary className="cursor-pointer text-muted-foreground hover:text-foreground">
                    Debug Info
                  </summary>
                  <div className="mt-2 space-y-1 font-mono text-[10px] text-muted-foreground">
                    <div>Trace ID: abc123def456</div>
                    <div>Model: GPT-4</div>
                    <div>Tokens: 850</div>
                  </div>
                </details>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
