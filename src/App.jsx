import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthProvider, AuthContext } from "./components/AuthContext";
import Navbar from "./components/Navbar";

// Pages
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import RestaurantList from "./pages/RestaurantList";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import OrderList from "./pages/OrderList";
import AdminPayments from "./pages/AdminPayments";

const ProtectedRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  if (!user) {
    return <Navigate to="/" replace />; // Redirect to Landing
  }
  return children;
};

const AdminRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  if (!user || user.role !== "Admin") {
    return <Navigate to="/restaurants" replace />;
  }
  return children;
};

const AppContent = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pb-20">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />

          <Route path="/restaurants" element={
            <ProtectedRoute><RestaurantList /></ProtectedRoute>
          } />

          <Route path="/restaurant/:id" element={
            <ProtectedRoute><Menu /></ProtectedRoute>
          } />

          <Route path="/cart" element={
            <ProtectedRoute><Cart /></ProtectedRoute>
          } />

          <Route path="/orders" element={
            <ProtectedRoute><OrderList /></ProtectedRoute>
          } />

          <Route path="/admin/payments" element={
            <AdminRoute><AdminPayments /></AdminRoute>
          } />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
