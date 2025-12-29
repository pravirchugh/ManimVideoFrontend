import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { motion } from "motion/react";
import { Send, Loader } from "lucide-react";
import type { VideoConfig } from "./NewVideoModal";

interface Message {
  role: "agent" | "user";
  content: string;
  timestamp: Date;
}

const QUESTIONS = [
  "What's the most important concept you want viewers to understand by the end?",
  "Are there any specific examples you'd like me to include?",
  "What prerequisites should viewers have before watching this?",
];

export function PreGenerationChat() {
  const navigate = useNavigate();
  const location = useLocation();
  const config = (location.state as { config?: VideoConfig })?.config;

  // Redirect if no config
  useEffect(() => {
    if (!config) {
      navigate("/dashboard");
    }
  }, [config, navigate]);

  if (!config) {
    return null;
  }

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial greeting
    setTimeout(() => {
      addAgentMessage(
        `I'll help you create an animated video about **${config.topic}**. Before I start planning, let me ask a few questions to make sure I understand exactly what you need.`
      );
      
      setTimeout(() => {
        addAgentMessage(QUESTIONS[0]);
      }, 1500);
    }, 500);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const addAgentMessage = (content: string) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "agent", content, timestamp: new Date() },
      ]);
      setIsTyping(false);
    }, 800);
  };

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    setMessages((prev) => [
      ...prev,
      { role: "user", content: input, timestamp: new Date() },
    ]);

    const newAnswers = [...userAnswers, input];
    setUserAnswers(newAnswers);
    setInput("");

    // Move to next question or show confirmation
    if (currentQuestion < QUESTIONS.length - 1) {
      setTimeout(() => {
        addAgentMessage(QUESTIONS[currentQuestion + 1]);
        setCurrentQuestion((prev) => prev + 1);
      }, 1000);
    } else {
      // Show confirmation
      setTimeout(() => {
        const summary = `Here's what I'll create for you:

**Topic**: ${config.topic}
**Audience**: ${config.audience.replace("-", " ")}
**Key concepts**: ${newAnswers[0]}
**Examples**: ${newAnswers[1] || "General examples"}
**Prerequisites**: ${newAnswers[2] || "Basic understanding"}
**Estimated length**: 5-6 scenes (~${config.length === "short" ? "3" : config.length === "medium" ? "6" : "12"} minutes)

Does this look right?`;
        
        addAgentMessage(summary);
        setShowConfirmation(true);
      }, 1000);
    }
  };

  const handleConfirm = () => {
    // Navigate to chat interface
    const runId = `run_${Date.now()}`;
    navigate(`/chat/${runId}?view=planning`, {
      state: { config, answers: userAnswers }
    });
  };

  const handleAdjust = () => {
    setInput("I'd like to adjust: ");
    setShowConfirmation(false);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-3xl"
      >
        <Card className="p-8">
          <div className="space-y-6 mb-6 max-h-[60vh] overflow-y-auto">
            {messages.map((message, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-4 ${
                  message.role === "user" ? "flex-row-reverse" : ""
                }`}
              >
                {message.role === "agent" && (
                  <Avatar className="w-10 h-10 flex-shrink-0 bg-primary">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      <div className="w-6 h-6 border-2 border-primary-foreground rounded-sm rotate-45" />
                    </AvatarFallback>
                  </Avatar>
                )}
                
                <div
                  className={`flex-1 max-w-[80%] ${
                    message.role === "user" ? "text-right" : ""
                  }`}
                >
                  <div
                    className={`inline-block p-4 rounded-lg ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-card border border-border"
                    }`}
                  >
                    <div className="whitespace-pre-wrap markdown-content">
                      {message.content.split("**").map((part, i) =>
                        i % 2 === 0 ? (
                          part
                        ) : (
                          <strong key={i} className="font-semibold">
                            {part}
                          </strong>
                        )
                      )}
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 px-2">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </div>

                {message.role === "user" && (
                  <Avatar className="w-10 h-10 flex-shrink-0">
                    <AvatarFallback className="bg-secondary text-secondary-foreground">
                      U
                    </AvatarFallback>
                  </Avatar>
                )}
              </motion.div>
            ))}

            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-4"
              >
                <Avatar className="w-10 h-10 bg-primary">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <div className="w-6 h-6 border-2 border-primary-foreground rounded-sm rotate-45" />
                  </AvatarFallback>
                </Avatar>
                <div className="bg-card border border-border p-4 rounded-lg">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {showConfirmation ? (
            <div className="flex gap-2 justify-center">
              <Button
                onClick={handleConfirm}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Looks good, start planning!
              </Button>
              <Button variant="outline" onClick={handleAdjust}>
                Let me adjust something
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  setInput("Add more detail about ");
                }}
              >
                Add more detail about...
              </Button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                    handleSend();
                  }
                }}
                placeholder="Type your answer..."
                className="flex-1 min-h-[80px]"
                disabled={isTyping}
              />
              <Button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                size="icon"
                className="h-auto bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isTyping ? (
                  <Loader className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </Button>
            </div>
          )}

          <p className="text-xs text-muted-foreground text-center mt-2">
            Press ⌘ Enter to send
          </p>
        </Card>
      </motion.div>
    </div>
  );
}