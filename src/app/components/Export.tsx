import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ArrowLeft, Download, Share2, Copy, Youtube, Play, Pause, SkipBack, SkipForward, Maximize, Clock } from "lucide-react";
import { Slider } from "./ui/slider";
import { toast } from "sonner";

const MOCK_SCENES = [
  { id: "1", title: "Introduction", duration: "0:00" },
  { id: "2", title: "Core Concept", duration: "0:15" },
  { id: "3", title: "Mathematical Proof", duration: "0:45" },
  { id: "4", title: "Visual Demonstration", duration: "1:30" },
  { id: "5", title: "Conclusion", duration: "2:15" },
];

export function Export() {
  const { runId } = useParams();
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [resolution, setResolution] = useState("1080p");

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard!");
  };

  const handleDownload = () => {
    toast.success(`Downloading video in ${resolution}...`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(`/chat/${runId}`)}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-xl text-foreground">Pythagorean Theorem</h1>
              <p className="text-sm text-muted-foreground">Export & Share</p>
            </div>
          </div>
          <Badge className="bg-[#0F9D58] text-white">Complete</Badge>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Video Player */}
          <div className="lg:col-span-2 space-y-6">
            {/* Player */}
            <Card className="overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-[#4285F4] to-[#0F9D58] relative group">
                {/* Video placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button
                    size="icon"
                    variant="ghost"
                    className="w-20 h-20 rounded-full bg-black/30 hover:bg-black/50 text-white"
                    onClick={() => setIsPlaying(!isPlaying)}
                  >
                    {isPlaying ? <Pause className="w-10 h-10" /> : <Play className="w-10 h-10 ml-2" />}
                  </Button>
                </div>

                {/* Controls */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Slider defaultValue={[33]} max={100} step={1} className="mb-4" />
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-2">
                      <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                        <SkipBack className="w-4 h-4" />
                      </Button>
                      <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </Button>
                      <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                        <SkipForward className="w-4 h-4" />
                      </Button>
                      <span className="text-sm ml-2">1:24 / 2:45</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Select value={String(playbackSpeed)} onValueChange={(v) => setPlaybackSpeed(Number(v))}>
                        <SelectTrigger className="w-20 h-8 bg-transparent border-none text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0.5">0.5x</SelectItem>
                          <SelectItem value="1">1x</SelectItem>
                          <SelectItem value="1.5">1.5x</SelectItem>
                          <SelectItem value="2">2x</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                        <Maximize className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Scene Chapters */}
              <div className="p-4 border-t border-border">
                <h3 className="text-sm mb-3">Chapters</h3>
                <div className="space-y-2">
                  {MOCK_SCENES.map((scene) => (
                    <button
                      key={scene.id}
                      className="w-full flex items-center justify-between p-2 rounded hover:bg-accent/50 text-left transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <Play className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">{scene.title}</span>
                      </div>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {scene.duration}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </Card>

            {/* Actions */}
            <Tabs defaultValue="download" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="download">Download</TabsTrigger>
                <TabsTrigger value="share">Share</TabsTrigger>
                <TabsTrigger value="youtube">YouTube</TabsTrigger>
              </TabsList>

              <TabsContent value="download" className="space-y-4">
                <Card className="p-6">
                  <div className="space-y-4">
                    <div>
                      <Label>Resolution</Label>
                      <Select value={resolution} onValueChange={setResolution}>
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="720p">720p (HD)</SelectItem>
                          <SelectItem value="1080p">1080p (Full HD)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-3">
                      <Button onClick={handleDownload} className="flex-1 bg-primary hover:bg-primary/90">
                        <Download className="w-4 h-4 mr-2" />
                        Download MP4
                      </Button>
                      <Button variant="outline" className="flex-1">
                        <Download className="w-4 h-4 mr-2" />
                        Download SRT
                      </Button>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="share" className="space-y-4">
                <Card className="p-6">
                  <div className="space-y-4">
                    <div>
                      <Label>Share Link</Label>
                      <div className="flex gap-2 mt-2">
                        <Input
                          readOnly
                          value={`https://manim.app/v/${runId}`}
                          className="flex-1"
                        />
                        <Button onClick={handleCopyLink} variant="outline">
                          <Copy className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <div>
                      <Label>Description (optional)</Label>
                      <Textarea
                        placeholder="Add a description..."
                        className="mt-2"
                        rows={4}
                        defaultValue="An animated explanation of the Pythagorean theorem, showing the mathematical proof and visual demonstrations."
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1">
                        <Share2 className="w-4 h-4 mr-2" />
                        Twitter
                      </Button>
                      <Button variant="outline" className="flex-1">
                        <Share2 className="w-4 h-4 mr-2" />
                        LinkedIn
                      </Button>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="youtube" className="space-y-4">
                <Card className="p-6">
                  <div className="space-y-4">
                    <div>
                      <Label>Title</Label>
                      <Input
                        className="mt-2"
                        defaultValue="Pythagorean Theorem - Animated Proof"
                      />
                    </div>
                    <div>
                      <Label>Description</Label>
                      <Textarea
                        className="mt-2"
                        rows={4}
                        defaultValue="An animated explanation of the Pythagorean theorem, showing the mathematical proof and visual demonstrations. Perfect for students learning geometry!"
                      />
                    </div>
                    <div>
                      <Label>Visibility</Label>
                      <Select defaultValue="unlisted">
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="public">Public</SelectItem>
                          <SelectItem value="unlisted">Unlisted</SelectItem>
                          <SelectItem value="private">Private</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button className="w-full bg-[#DB4437] hover:bg-[#DB4437]/90 text-white">
                      <Youtube className="w-4 h-4 mr-2" />
                      Publish to YouTube
                    </Button>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-sm mb-4">Video Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Model</span>
                  <span className="text-foreground">GPT-4</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="text-foreground">2:45</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Scenes</span>
                  <span className="text-foreground">5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Resolution</span>
                  <span className="text-foreground">1920x1080</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-sm mb-4">Generation Stats</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Tokens</span>
                  <span className="text-foreground">4,250</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Render Time</span>
                  <span className="text-foreground">3m 42s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Retries</span>
                  <span className="text-foreground">1</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Created</span>
                  <span className="text-foreground">2 hours ago</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Completed</span>
                  <span className="text-foreground">1 hour ago</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
