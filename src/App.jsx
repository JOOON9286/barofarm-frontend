import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";
import Home from "./pages/Main";
import Category from "./pages/Category";
import About from "./pages/About";
import Search from "./pages/Search";
import Market from "./pages/Market";
import Subscription from "./pages/Subscription";
import B2B from "./pages/B2BForm";
import B2BForm from "./pages/B2BForm";
import ProductDetail from "./pages/ProductDetail";
import FarmerDashboard from "./pages/farmer/Dashboard";
import CategoryProducts from "./pages/CategoryProducts";
import FarmerProduct from "./pages/farmer/FarmerProduct";
import RegisteredProductsPage from "./pages/farmer/RegisteredProductsPage";
import FarmerProfile from "./pages/farmer/Profile";
import SalesHistoryPage from "./pages/farmer/SalesHistoryPage";
import FarmerRouteGuard from "./components/guard/FarmerRouteGuard";
import UserRouteGuard from "./components/guard/UserRouteGuard";
import FarmerB2BRequests from "./pages/farmer/FarmerB2BRequests";

import AdminRouteGuard from "./components/guard/AdminRouteGuard";

import Success from "./pages/Pay/Success"
// import Fail from "./pages/Pay/Fail";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import MyPage from "./pages/User/MyPage";
import SettlementHistoryPage from "./pages/farmer/SettlementHistoryPage";
import Checkout from "./pages/Pay/Checkout";
import Cart from "./pages/Cart";

// .jsx 확장자 명시
import AdminLayout from "./components/layout/AdminLayout.jsx";
import AdminFarmerApproval from "./components/admin/AdminFarmerApproval.jsx";
import AdminSalesStatus from "./components/admin/AdminSalesStatus.jsx"; // No longer dashboard
import AdminDailySales from "./components/admin/AdminDailySales.jsx";
import AdminOrderStatus from "./components/admin/AdminOrderStatus.jsx";
import AdminMemberList from "./components/admin/AdminMemberList.jsx";
import AdminFarmerList from "./components/admin/AdminFarmerList.jsx";
import AdminDashboard from "./components/admin/AdminDashboard.jsx";
import AdminProductManagement from "./components/admin/AdminProductManagement.jsx";
import AdminB2BManagement from "./components/admin/AdminB2BManagement.jsx";
import CustomerService from "./components/admin/CustomerService.jsx" //고객 섭스

function App() {
    return (
        <>
            <Router>
                <Routes>
                    {/* --- Existing Routes --- */}
                    <Route path="/" element={<Home />} />
                    <Route path="/auth/login" element={<Login />} />
                    <Route path="/auth/signup" element={<Signup />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/category" element={<Category />} />
                    <Route path="/category/:category" element={<CategoryProducts />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/search" element={<Search />} />

                    <Route path="/success" element={<Success />} />
                    {/* <Route path="/fail" element={<Fail />} /> */}

                    <Route path="/market" element={<UserRouteGuard><Market /></UserRouteGuard>} />
                    <Route path="/subscription" element={<UserRouteGuard><Subscription /></UserRouteGuard>} />
                    <Route path="/b2b" element={<UserRouteGuard><B2B /></UserRouteGuard>} />
                    <Route path="/b2b/form" element={<UserRouteGuard><B2BForm /></UserRouteGuard>} />
                    <Route path="/product/:id" element={<UserRouteGuard><ProductDetail /></UserRouteGuard>} />
                    <Route path="/checkout" element={<UserRouteGuard><Checkout /></UserRouteGuard> }/>
                    <Route path="/farmer" element={<FarmerRouteGuard><FarmerDashboard /></FarmerRouteGuard>} />
                    <Route path="/farmer/product" element={<FarmerRouteGuard><FarmerProduct /></FarmerRouteGuard>} />
                    <Route path="/farmer/product/registerproductlist" element={<FarmerRouteGuard><RegisteredProductsPage /></FarmerRouteGuard>} />
                    <Route path="/farmer/profile" element={<FarmerRouteGuard><FarmerProfile /></FarmerRouteGuard>} />
                    <Route path="/farmer/sales/history" element={<FarmerRouteGuard><SalesHistoryPage /></FarmerRouteGuard>} />
                    <Route path="/farmer/settlement" element={<FarmerRouteGuard><SettlementHistoryPage /></FarmerRouteGuard>} />
                    <Route path="/mypage" element={<UserRouteGuard><MyPage /></UserRouteGuard>}/>
                    <Route path="/farmer/b2b/requests" element={<FarmerRouteGuard><FarmerB2BRequests /></FarmerRouteGuard>} />

                    {/* Admin Nested Routes */}
                    <Route path="/admin" element={<AdminRouteGuard><AdminLayout /></AdminRouteGuard>}>
                        {/* Index route uses new AdminDashboard */}
                        <Route index element={<AdminDashboard />} />
                        <Route path="order-status" element={<AdminOrderStatus />} />
                        <Route path="farmer-approval" element={<AdminFarmerApproval />} />
                        <Route path="sales-status" element={<AdminDailySales />} />
                        <Route path="member-management" element={<AdminMemberList />} />
                        <Route path="farmer-management" element={<AdminFarmerList />} />
                        {/* New Routes Added */}
                        <Route path="product-management" element={<AdminProductManagement />} />
                        <Route path="b2b-management" element={<AdminB2BManagement />} />
                        <Route path="customer-service" element={<CustomerService />} />
                    </Route>

                    {/* Catch-all route (last) */}
                    <Route path="*" element={<Navigate to="/auth/login" replace />} />

                </Routes>
            </Router>
            <ToastContainer position="top-center" autoClose={2000} />
        </>
    );
}

export default App;