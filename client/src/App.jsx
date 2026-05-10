import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import RestaurantDetail from "./pages/RestaurantDetail";
import BookingForm from "./pages/BookingForm";
import StoreDashboard from "./pages/store/StoreDashboard";
import StoreMenuEdit from "./pages/store/StoreMenuEdit";

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-center" />
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/restaurant/:id" element={<RestaurantDetail />} />

        {/* User only */}
        <Route
          path="/booking/:restaurantId"
          element={
            <ProtectedRoute roles={["user", "store_owner", "admin"]}>
              <BookingForm />
            </ProtectedRoute>
          }
        />

        {/* Store owner only */}
        <Route
          path="/store/dashboard"
          element={
            <ProtectedRoute roles={["store_owner", "admin"]}>
              <StoreDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/menu"
          element={
            <ProtectedRoute roles={["store_owner", "admin"]}>
              <StoreMenuEdit />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
