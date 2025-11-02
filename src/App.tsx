import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Points from "./pages/Points";
import Rewards from "./pages/Rewards";
import Events from "./pages/Events";
import Login from "./pages/backoffice/Login";
import Dashboard from "./pages/backoffice/Dashboard";
import Products from "./pages/backoffice/Products";
import Redemptions from "./pages/backoffice/Redemptions";
import Members from "./pages/backoffice/Members";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAdmin = localStorage.getItem("isAdmin") === "true";
  return isAdmin ? <>{children}</> : <Navigate to="/backoffice/login" replace />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* User Routes */}
          <Route path="/" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/points" element={<Points />} />
          <Route path="/rewards" element={<Rewards />} />
          <Route path="/events" element={<Events />} />
          
          {/* Admin Routes */}
          <Route path="/backoffice/login" element={<Login />} />
          <Route path="/backoffice/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/backoffice/products" element={<ProtectedRoute><Products /></ProtectedRoute>} />
          <Route path="/backoffice/redemptions" element={<ProtectedRoute><Redemptions /></ProtectedRoute>} />
          <Route path="/backoffice/members" element={<ProtectedRoute><Members /></ProtectedRoute>} />
          
          {/* Redirect /backoffice to login */}
          <Route path="/backoffice" element={<Navigate to="/backoffice/login" replace />} />
          
          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
