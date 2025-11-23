import { Routes, Route } from "react-router-dom";

import RoleSelect from "./pages/RoleSelect";
import Signup from "./pages/Signup";
import Login from "./pages/login";

// Core redirect
import RoleRedirect from "./components/RoleRedirect.jsx";

// Dashboards
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import RetailerDashboard from "./pages/retailer/RetailerDashboard";
import WholesalerDashboard from "./pages/wholesaler/WholesalerDashboard";

// Retailer pages
import AddProductRetailer from "./pages/retailer/AddProduct";
import RetailerOrders from "./pages/retailer/RetailerOrders";
import RetailerOrderDetails from "./pages/retailer/RetailerOrderDetails";
import WholesaleProducts from "./pages/retailer/WholesaleProducts";
import WholesaleProductDetails from "./pages/retailer/WholesaleProductDetails";

// Customer pages
import ProductDetails from "./pages/customer/ProductDetails";
import CartPage from "./pages/customer/CartPage";
import CheckoutPage from "./pages/customer/CheckoutPage";
import CustomerOrders from "./pages/customer/CustomerOrders";

// Wholesaler pages
import AddProductWholesaler from "./pages/wholesaler/AddProduct";
import WholesaleCart from "./pages/retailer/WholesaleCart.jsx";
import PlaceWholesaleOrder from "./pages/retailer/PlaceWholesaleOrder.jsx";   // ⭐ FIXED
import WholesaleOrders from "./pages/wholesaler/WholesaleOrders.jsx";           // ⭐ FIXED

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<RoleSelect />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />

      {/* After login */}
      <Route path="/redirect" element={<RoleRedirect />} />

      {/* Dashboards */}
      <Route path="/customer" element={<CustomerDashboard />} />
      <Route path="/retailer" element={<RetailerDashboard />} />
      <Route path="/wholesaler" element={<WholesalerDashboard />} />

      {/* Customer Routes */}
      <Route path="/customer/product/:id" element={<ProductDetails />} />
      <Route path="/customer/cart" element={<CartPage />} />
      <Route path="/customer/checkout" element={<CheckoutPage />} />
      <Route path="/customer/orders" element={<CustomerOrders />} />

      {/* Retailer Routes */}
      <Route path="/retailer/orders" element={<RetailerOrders />} />
      <Route path="/retailer/orders/:id" element={<RetailerOrderDetails />} />
      <Route
        path="/retailer/wholesale-products"
        element={<WholesaleProducts />}
      />
      <Route
        path="/retailer/wholesale/product/:id"
        element={<WholesaleProductDetails />}
      />

      {/* Wholesaler Routes */}
      <Route path="/wholesaler/add-product" element={<AddProductWholesaler />} />
      <Route path="/wholesaler/wholesale-cart" element={<WholesaleCart />} />
      <Route
        path="/wholesaler/place-wholesale-order"
        element={<PlaceWholesaleOrder />}
      />
      <Route path="/wholesaler/orders" element={<WholesaleOrders />} />

      {/* Retailer Add Product */}
      <Route path="/retailer/add-product" element={<AddProductRetailer />} />
    </Routes>
  );
}
