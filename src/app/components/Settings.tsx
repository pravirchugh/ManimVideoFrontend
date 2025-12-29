import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Switch } from "./ui/switch";

export function Settings() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl text-foreground mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="api">API Keys</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card className="p-6">
            <h2 className="text-xl mb-6">Profile Settings</h2>
            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <Avatar className="w-20 h-20">
                  <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                    JD
                  </AvatarFallback>
                </Avatar>
                <div>
                  <Button variant="outline">Change Avatar</Button>
                  <p className="text-xs text-muted-foreground mt-2">
                    Upload a JPG or PNG. Max 2MB.
                  </p>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" defaultValue="John Doe" />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue="john@example.com" />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="organization">Organization (optional)</Label>
                  <Input id="organization" placeholder="Your company or institution" />
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <Button variant="outline">Cancel</Button>
                <Button className="bg-primary hover:bg-primary/90">Save Changes</Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="api">
          <Card className="p-6">
            <h2 className="text-xl mb-6">API Keys</h2>
            <div className="space-y-6">
              <div>
                <Label htmlFor="openai">OpenAI API Key</Label>
                <div className="flex gap-2 mt-2">
                  <Input
                    id="openai"
                    type="password"
                    placeholder="sk-..."
                    className="flex-1 font-mono"
                  />
                  <Button variant="outline">Update</Button>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Used for GPT-4 and other OpenAI models
                </p>
              </div>

              <div>
                <Label htmlFor="anthropic">Anthropic API Key (optional)</Label>
                <div className="flex gap-2 mt-2">
                  <Input
                    id="anthropic"
                    type="password"
                    placeholder="sk-ant-..."
                    className="flex-1 font-mono"
                  />
                  <Button variant="outline">Update</Button>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  For Claude models
                </p>
              </div>

              <div className="pt-4 border-t border-border">
                <h3 className="text-sm mb-3">Connected Accounts</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#DB4437] rounded flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                        </svg>
                      </div>
                      <div>
                        <div className="text-sm">YouTube</div>
                        <div className="text-xs text-muted-foreground">Connected</div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Disconnect</Button>
                  </div>

                  <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-muted rounded flex items-center justify-center">
                        <span className="text-muted-foreground text-xs">G</span>
                      </div>
                      <div>
                        <div className="text-sm">Google Drive</div>
                        <div className="text-xs text-muted-foreground">Not connected</div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Connect</Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="preferences">
          <Card className="p-6">
            <h2 className="text-xl mb-6">Preferences</h2>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Default Model</Label>
                  <p className="text-sm text-muted-foreground">
                    Model used for new generations
                  </p>
                </div>
                <select className="border border-border rounded-md px-3 py-2 bg-background">
                  <option>GPT-4</option>
                  <option>GPT-3.5</option>
                  <option>Claude 3</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Default Resolution</Label>
                  <p className="text-sm text-muted-foreground">
                    Video output resolution
                  </p>
                </div>
                <select className="border border-border rounded-md px-3 py-2 bg-background">
                  <option>1080p</option>
                  <option>720p</option>
                  <option>4K</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto-save Drafts</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically save work in progress
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive updates about your renders
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Show Code Preview</Label>
                  <p className="text-sm text-muted-foreground">
                    Display generated code in chat view
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="pt-4 border-t border-border">
                <h3 className="text-sm text-destructive mb-2">Danger Zone</h3>
                <Button variant="destructive" className="bg-destructive hover:bg-destructive/90">
                  Delete Account
                </Button>
                <p className="text-xs text-muted-foreground mt-2">
                  This action cannot be undone. All your data will be permanently deleted.
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
