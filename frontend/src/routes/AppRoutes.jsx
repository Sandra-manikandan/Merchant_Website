import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Product from "../pages/Product";
import Cart from "../pages/Cart";
import Order from "../pages/Order";
import Profile from "../pages/Profile";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Success from "../pages/Success";

/* ========================================================
   Corrected Admin Imports mapping to your exact file names
   ======================================================== */
import Dashboard from "../pages/admin/Dashboard";
import ManageOrders from "../pages/admin/ManageOrders";
import ManageProducts from "../pages/admin/ManageProducts"; 
import UpdatePrice from "../pages/admin/UpdatePrice";
import UpdateStock from "../pages/admin/UpdateStock";

function AppRoutes() {
  return (
    <Routes>
      {/* Retail Customer Navigation Paths */}
      <Route path="/" element={<Home />} />
      <Route path="/product" element={<Product />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/order" element={<Order />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/success" element={<Success />} />

      {/* Authorized Merchant Dashboard Paths (Updated to match exact PascalCase URLs) */}
      <Route path="/admin/Dashboard" element={<Dashboard />} />
      <Route path="/admin/ManageOrders" element={<ManageOrders />} />
      <Route path="/admin/ManageProducts" element={<ManageProducts />} />
      <Route path="/admin/UpdatePrice" element={<UpdatePrice />} />
      <Route path="/admin/UpdateStock" element={<UpdateStock />} />
    </Routes>
  );
}

export default AppRoutes;