import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";
import { Login } from "./components/Login";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/Dashboard";
import { Templates } from "./components/Templates";
import { Settings } from "./components/Settings";
import { EnhancedChatInterface } from "./components/EnhancedChatInterface";
import { Export } from "./components/Export";
import { PreGenerationChat } from "./components/PreGenerationChat";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  if (!isAuthenticated) {
    return (
      <>
        <Login onLogin={() => setIsAuthenticated(true)} />
        <Toaster position="bottom-right" />
      </>
    );
  }

  return (
    <BrowserRouter>
      <div className="flex h-screen overflow-hidden bg-background">
        <Routes>
          <Route path="/login" element={<Navigate to="/dashboard" />} />
          <Route
            path="/chat/:runId/export"
            element={<Export />}
          />
          <Route
            path="/chat/new"
            element={<PreGenerationChat />}
          />
          <Route
            path="/*"
            element={
              <>
                <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
                <main className="flex-1 overflow-auto">
                  <Routes>
                    <Route path="/" element={<Navigate to="/dashboard" />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/dashboard/templates" element={<Templates />} />
                    <Route path="/dashboard/settings" element={<Settings />} />
                    <Route path="/chat/:runId" element={<EnhancedChatInterface />} />
                  </Routes>
                </main>
              </>
            }
          />
        </Routes>
      </div>
      <Toaster position="bottom-right" />
    </BrowserRouter>
  );
}

export default App;