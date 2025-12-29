import { useState, useEffect } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Copy, Maximize, RefreshCw, Palette, Code, Film } from "lucide-react";

interface SubPlan {
  id: string;
  type: "vision" | "technical" | "narration";
  title: string;
  content: string;
  status: "complete" | "streaming" | "pending";
  tokens?: number;
  duration?: string;
}

interface Scene {
  id: string;
  title: string;
  subPlans: SubPlan[];
}

const MOCK_SCENE: Scene = {
  id: "2",
  title: "The Core Theorem",
  subPlans: [
    {
      id: "vision",
      type: "vision",
      title: "Vision & Storyboard",
      status: "complete",
      tokens: 847,
      duration: "1.2s",
      content: `## Visual Concept

The scene opens on a dark canvas. A glowing right triangle fades in at center, with the right angle marked by a small square indicator. The sides are initially unlabeled, creating a sense of mystery.

## Key Visual Elements

- Right triangle (white stroke, 3px)
- Side labels (a, b, c) appearing sequentially
- Squares growing from each side
- Color coding: a=blue, b=green, c=red

## Storyboard Beats

1. Triangle appears (0-2s)
2. Labels animate in (2-4s)
3. Squares grow from sides (4-8s)
4. Equation appears (8-10s)

## Camera Movement

Static camera throughout, but use zooms for emphasis:
- Slight zoom in when labels appear
- Zoom out to show full squares
- Final zoom focuses on equation`,
    },
    {
      id: "technical",
      type: "technical",
      title: "Technical Implementation",
      status: "streaming",
      content: `## Manim Objects Required

\`\`\`python
# Primary objects
- Polygon (for triangle)
- Square (3 instances for a², b², c²)
- MathTex (for labels and equation)
- VGroup (for grouping related elements)
\`\`\`

## Animation Sequence

\`\`\`python
# Step 1: Triangle Creation
triangle = Polygon(
    ORIGIN, 3*RIGHT, 3*RIGHT + 4*UP,
    color=WHITE, stroke_width=3
)
self.play(Create(triangle), run_time=2)

# Step 2: Labels
label_a = MathTex("a", color=BLUE).next_to(triangle, DOWN)
label_b = MathTex("b", color=GREEN).next_to(triangle, RIGHT)`,
    },
    {
      id: "narration",
      type: "narration",
      title: "Animation & Narration",
      status: "pending",
      content: "",
    },
  ],
};

const getSubPlanIcon = (type: string) => {
  switch (type) {
    case "vision":
      return Palette;
    case "technical":
      return Code;
    case "narration":
      return Film;
    default:
      return Code;
  }
};

export function PlanningView() {
  const [scene] = useState(MOCK_SCENE);
  const [expandedSubPlans, setExpandedSubPlans] = useState<string[]>(["vision", "technical"]);
  const [streamingContent, setStreamingContent] = useState("");

  useEffect(() => {
    // Simulate streaming for technical subplan
    const technical = scene.subPlans.find((sp) => sp.id === "technical");
    if (technical && technical.status === "streaming") {
      const fullContent = technical.content;
      let currentIndex = 0;

      const interval = setInterval(() => {
        if (currentIndex < fullContent.length) {
          setStreamingContent(fullContent.substring(0, currentIndex + 20));
          currentIndex += 20;
        } else {
          clearInterval(interval);
        }
      }, 50);

      return () => clearInterval(interval);
    }
  }, [scene]);

  const toggleSubPlan = (id: string) => {
    setExpandedSubPlans((prev) =>
      prev.includes(id) ? prev.filter((spId) => spId !== id) : [...prev, id]
    );
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F0E8] p-6">
      <div className="max-w-4xl mx-auto space-y-4">
        {scene.subPlans.map((subPlan) => {
          const Icon = getSubPlanIcon(subPlan.type);
          const isExpanded = expandedSubPlans.includes(subPlan.id);
          const displayContent =
            subPlan.status === "streaming" ? streamingContent : subPlan.content;

          return (
            <motion.div
              key={subPlan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              layout
            >
              <Card className="overflow-hidden border-border/50">
                {/* Header */}
                <button
                  onClick={() => toggleSubPlan(subPlan.id)}
                  className="w-full flex items-center justify-between p-4 hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-muted-foreground" />
                    <span className="font-medium">{subPlan.title}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    {subPlan.status === "complete" && (
                      <Badge variant="outline" className="bg-[#0F9D58]/10 text-[#0F9D58] border-[#0F9D58]/20">
                        ✓
                      </Badge>
                    )}
                    {subPlan.status === "streaming" && (
                      <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                        <div className="w-2 h-2 bg-primary rounded-full animate-pulse mr-2" />
                        Streaming
                      </Badge>
                    )}
                    {subPlan.status === "pending" && (
                      <Badge variant="outline" className="bg-muted text-muted-foreground">
                        Pending
                      </Badge>
                    )}
                    
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-5 h-5 text-muted-foreground" />
                    </motion.div>
                  </div>
                </button>

                {/* Content */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="border-t border-border/50"
                    >
                      {subPlan.status === "pending" ? (
                        <div className="p-8">
                          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center bg-muted/20">
                            <div className="text-sm text-muted-foreground">
                              Waiting for previous subplans to complete
                            </div>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="p-6 prose prose-sm max-w-none">
                            {displayContent.split("\n\n").map((paragraph, i) => {
                              if (paragraph.startsWith("## ")) {
                                return (
                                  <h3 key={i} className="text-base font-semibold mt-4 mb-2">
                                    {paragraph.replace("## ", "")}
                                  </h3>
                                );
                              } else if (paragraph.startsWith("```")) {
                                const code = paragraph.replace(/```python\n?|```/g, "");
                                return (
                                  <pre key={i} className="bg-[#3E2723] text-[#F5F0E8] p-4 rounded-lg overflow-x-auto font-mono text-xs my-3">
                                    <code>{code}</code>
                                  </pre>
                                );
                              } else if (paragraph.startsWith("- ")) {
                                const items = paragraph.split("\n- ").map((item) => item.replace(/^- /, ""));
                                return (
                                  <ul key={i} className="list-disc list-inside space-y-1 my-2">
                                    {items.map((item, j) => (
                                      <li key={j} className="text-sm">{item}</li>
                                    ))}
                                  </ul>
                                );
                              } else if (paragraph.match(/^\d+\./)) {
                                const items = paragraph.split("\n").filter(Boolean);
                                return (
                                  <ol key={i} className="list-decimal list-inside space-y-1 my-2">
                                    {items.map((item, j) => (
                                      <li key={j} className="text-sm">{item.replace(/^\d+\.\s*/, "")}</li>
                                    ))}
                                  </ol>
                                );
                              } else {
                                return (
                                  <p key={i} className="text-sm my-2">
                                    {paragraph}
                                    {subPlan.status === "streaming" &&
                                      i === displayContent.split("\n\n").length - 1 && (
                                        <span className="inline-block w-1 h-4 bg-primary ml-1 animate-pulse" />
                                      )}
                                  </p>
                                );
                              }
                            })}
                          </div>

                          {/* Footer with metadata and actions */}
                          {subPlan.status === "complete" && (
                            <div className="border-t border-border/50 px-6 py-3 bg-muted/20 flex items-center justify-between">
                              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                {subPlan.duration && <span>Generated in {subPlan.duration}</span>}
                                {subPlan.tokens && (
                                  <>
                                    <span>•</span>
                                    <span>{subPlan.tokens} tokens</span>
                                  </>
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-7 text-xs"
                                >
                                  <Copy className="w-3 h-3 mr-1" />
                                  Copy
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-7 text-xs"
                                >
                                  <Maximize className="w-3 h-3 mr-1" />
                                  Expand
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-7 text-xs"
                                >
                                  <RefreshCw className="w-3 h-3 mr-1" />
                                  Regenerate
                                </Button>
                              </div>
                            </div>
                          )}
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
