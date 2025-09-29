import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Studies from "./pages/Studies";
import NotFound from "./pages/NotFound";
import { MyDay } from "./pages/MyDay";
import { MyDayProvider } from "@/hooks/useMyDayTasks"; 

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
    <MyDayProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/studies" element={<Studies />} />
            <Route path="/day" element={<MyDay />} />
            <Route path="/planning" element={<div>Em desenvolvimento...</div>} />
            <Route path="/goals" element={<div>Em desenvolvimento...</div>} />
            <Route path="/time" element={<div>Em desenvolvimento...</div>} />
            <Route path="/reports" element={<div>Em desenvolvimento...</div>} />
            <Route path="/settings" element={<div>Em desenvolvimento...</div>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
      </MyDayProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
