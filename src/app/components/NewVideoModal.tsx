import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { Badge } from "./ui/badge";
import { Sparkles } from "lucide-react";

interface NewVideoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onStart: (config: VideoConfig) => void;
}

export interface VideoConfig {
  topic: string;
  audience: string;
  length: string;
  style: string;
  model: string;
  template?: string;
}

const TEMPLATES = [
  { id: "scratch", label: "From scratch", icon: "✨" },
  { id: "math", label: "Math proof", icon: "📐" },
  { id: "science", label: "Science concept", icon: "🔬" },
  { id: "algorithm", label: "Algorithm walkthrough", icon: "💻" },
];

export function NewVideoModal({ open, onOpenChange, onStart }: NewVideoModalProps) {
  const [topic, setTopic] = useState("");
  const [audience, setAudience] = useState("high-school");
  const [length, setLength] = useState("medium");
  const [style, setStyle] = useState("clean");
  const [model, setModel] = useState("gpt-4");
  const [selectedTemplate, setSelectedTemplate] = useState("scratch");

  const handleStart = () => {
    onStart({
      topic,
      audience,
      length,
      style,
      model,
      template: selectedTemplate,
    });
  };

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId);
    
    // Pre-fill based on template
    switch (templateId) {
      case "math":
        setTopic(topic || "e.g., The Pythagorean Theorem");
        setStyle("technical");
        break;
      case "science":
        setTopic(topic || "e.g., How photosynthesis works");
        setStyle("colorful");
        break;
      case "algorithm":
        setTopic(topic || "e.g., Binary Search Algorithm");
        setStyle("technical");
        setAudience("undergraduate");
        break;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Create New Video
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Template Quick Select */}
          <div>
            <Label className="text-sm mb-3 block">Start from template</Label>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {TEMPLATES.map((template) => (
                <Button
                  key={template.id}
                  variant={selectedTemplate === template.id ? "default" : "outline"}
                  onClick={() => handleTemplateSelect(template.id)}
                  className={`flex-shrink-0 ${
                    selectedTemplate === template.id
                      ? "bg-primary text-primary-foreground"
                      : ""
                  }`}
                >
                  <span className="mr-2">{template.icon}</span>
                  {template.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Topic Input */}
          <div>
            <Label htmlFor="topic">What would you like to explain?</Label>
            <Input
              id="topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., The Pythagorean Theorem, How photosynthesis works..."
              className="mt-2"
              maxLength={200}
            />
            <div className="flex justify-between items-center mt-1">
              <p className="text-xs text-muted-foreground">
                Be specific about what you want to teach
              </p>
              <span className="text-xs text-muted-foreground">
                {topic.length}/200
              </span>
            </div>
          </div>

          {/* Advanced Options */}
          <Accordion type="single" collapsible>
            <AccordionItem value="advanced" className="border-none">
              <AccordionTrigger className="text-sm hover:no-underline py-2">
                Advanced Options
              </AccordionTrigger>
              <AccordionContent className="space-y-4 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="audience">Target Audience</Label>
                    <Select value={audience} onValueChange={setAudience}>
                      <SelectTrigger id="audience" className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="middle-school">Middle School</SelectItem>
                        <SelectItem value="high-school">High School</SelectItem>
                        <SelectItem value="undergraduate">Undergraduate</SelectItem>
                        <SelectItem value="general">General Audience</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="length">Video Length</Label>
                    <Select value={length} onValueChange={setLength}>
                      <SelectTrigger id="length" className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="short">Short (2-3 min)</SelectItem>
                        <SelectItem value="medium">Medium (5-7 min)</SelectItem>
                        <SelectItem value="detailed">Detailed (10+ min)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="style">Visual Style</Label>
                    <Select value={style} onValueChange={setStyle}>
                      <SelectTrigger id="style" className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="clean">Clean & Minimal</SelectItem>
                        <SelectItem value="colorful">Colorful & Engaging</SelectItem>
                        <SelectItem value="technical">Technical & Precise</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="model">Model</Label>
                    <Select value={model} onValueChange={setModel}>
                      <SelectTrigger id="model" className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="gpt-4">
                          <div className="flex items-center justify-between w-full">
                            <span>GPT-4</span>
                            <div className="flex gap-2 ml-4">
                              <Badge variant="outline" className="text-[10px] px-1 py-0">
                                Best Quality
                              </Badge>
                              <Badge variant="outline" className="text-[10px] px-1 py-0">
                                Slower
                              </Badge>
                            </div>
                          </div>
                        </SelectItem>
                        <SelectItem value="gpt-3.5">
                          <div className="flex items-center justify-between w-full">
                            <span>GPT-3.5</span>
                            <div className="flex gap-2 ml-4">
                              <Badge variant="outline" className="text-[10px] px-1 py-0">
                                Good Quality
                              </Badge>
                              <Badge variant="outline" className="text-[10px] px-1 py-0">
                                Faster
                              </Badge>
                            </div>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 pt-4 border-t border-border">
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleStart}
            disabled={!topic.trim()}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            Start Generation →
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
