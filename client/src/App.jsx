// client/src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import RestaurantDetail from "./pages/RestaurantDetail";
import BookingForm from "./pages/BookingForm";
import MyPage from "./pages/MyPage";
import CouponList from "./pages/CouponList";
import NotificationCenter from "./pages/NotificationCenter";
import ReviewSubmission from "./pages/ReviewSubmission";
import NotFound from "./pages/NotFound";
import StoreDashboard from "./pages/store/StoreDashboard";
import StoreMenuEdit from "./pages/store/StoreMenuEdit";
import AdminDashboard from "./pages/admin/AdminDashboard";
import MyBookings from "./pages/MyBookings";
import MyFavorites from "./pages/MyFavorites";
import MySettings from "./pages/MySettings";
import AdminRestaurants from "./pages/admin/AdminRestaurants";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminReviews from "./pages/admin/AdminReviews";
import StoreReservations from "./pages/store/StoreReservations";
import StoreAnalytics from "./pages/store/StoreAnalytics";
import StoreSupport from "./pages/store/StoreSupport";
import AdminSupport from "./pages/admin/AdminSupport";
import AdminSettings from "./pages/admin/AdminSettings";

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-center" toastOptions={{ duration: 3000 }} />
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/restaurant/:id" element={<RestaurantDetail />} />

        {/* User */}
        <Route
          path="/booking/:restaurantId"
          element={
            <ProtectedRoute roles={["user", "store_owner", "admin"]}>
              <BookingForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my"
          element={
            <ProtectedRoute roles={["user", "store_owner", "admin"]}>
              <MyPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my/coupons"
          element={
            <ProtectedRoute roles={["user", "store_owner", "admin"]}>
              <CouponList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my/notifications"
          element={
            <ProtectedRoute roles={["user", "store_owner", "admin"]}>
              <NotificationCenter />
            </ProtectedRoute>
          }
        />
        <Route
          path="/review/:restaurantId"
          element={
            <ProtectedRoute roles={["user", "store_owner", "admin"]}>
              <ReviewSubmission />
            </ProtectedRoute>
          }
        />

        {/* Store Owner */}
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
        <Route
          path="/store/reservations"
          element={
            <ProtectedRoute roles={["store_owner", "admin"]}>
              <StoreReservations />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/analytics"
          element={
            <ProtectedRoute roles={["store_owner", "admin"]}>
              <StoreAnalytics />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store/support"
          element={
            <ProtectedRoute roles={["store_owner", "admin"]}>
              <StoreSupport />
            </ProtectedRoute>
          }
        />

        {/* Admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/restaurants"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminRestaurants />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/reviews"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminReviews />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my/bookings"
          element={
            <ProtectedRoute roles={["user", "store_owner", "admin"]}>
              <MyBookings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my/favorites"
          element={
            <ProtectedRoute roles={["user", "store_owner", "admin"]}>
              <MyFavorites />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my/settings"
          element={
            <ProtectedRoute roles={["user", "store_owner", "admin"]}>
              <MySettings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/support"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminSupport />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminSettings />
            </ProtectedRoute>
          }
        />
        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
