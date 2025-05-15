import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";
import Home from "./pages/Main";
import Category from "./pages/Category";
import About from "./pages/About";
import Market from "./pages/Market";
import Subscription from "./pages/Subscription";
import B2B from "./pages/B2BForm";
import B2BForm from "./pages/B2BForm";
import ProductDetail from "./pages/ProductDetail";
import FarmerDashboard from "./pages/farmer/Dashboard";
import CategoryProducts from "./pages/CategoryProducts";
import FarmerProduct from "./pages/farmer/FarmerProduct";
import RegisteredProductsPage from "./pages/farmer/RegisteredProductsPage";
import ProductEditPage from "./pages/farmer/ProductEditPage";
import FarmerProfile from "./pages/farmer/Profile";

import FarmerRouteGuard from "./components/guard/FarmerRouteGuard";
import UserRouteGuard from "./components/guard/UserRouteGuard";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
    return (
        <>
            <Router>
                <Routes>
                    {/* 사용자 페이지 (비회원도 OK, 농부만 차단) */}
                    <Route path="/" element={<Home />} />
                    <Route path="/auth/login" element={<Login />} />
                    <Route path="/auth/signup" element={<Signup />} />
                    <Route path="/category" element={<Category />} />
                    <Route path="/category/:category" element={<CategoryProducts />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/market" element={<UserRouteGuard><Market /></UserRouteGuard>} />
                    <Route path="/subscription" element={<UserRouteGuard><Subscription /></UserRouteGuard>} />
                    <Route path="/b2b" element={<UserRouteGuard><B2B /></UserRouteGuard>} />
                    <Route path="/b2b/form" element={<UserRouteGuard><B2BForm /></UserRouteGuard>} />
                    <Route path="/product/:id" element={<UserRouteGuard><ProductDetail /></UserRouteGuard>} />

                    {/* 농부 페이지 (ROLE_FARMER만 접근 가능) */}
                    <Route path="/farmer" element={<FarmerRouteGuard><FarmerDashboard /></FarmerRouteGuard>} />
                    <Route path="/farmer/product" element={<FarmerRouteGuard><FarmerProduct /></FarmerRouteGuard>} />
                    <Route path="/farmer/product/registerproductlist" element={<FarmerRouteGuard><RegisteredProductsPage /></FarmerRouteGuard>} />
                    <Route path="/farmer/product/producteditpage/:productId" element={<FarmerRouteGuard><ProductEditPage /></FarmerRouteGuard>} />
                    <Route path="/farmer/profile" element={<FarmerRouteGuard><FarmerProfile /></FarmerRouteGuard>} />

                    {/* 잘못된 경로 접근 시 로그인으로 리디렉트 */}
                    <Route path="*" element={<Navigate to="/auth/login" replace />} />
                </Routes>
            </Router>

            {/* toast 알림창 */}
            <ToastContainer position="top-center" autoClose={2000} />
        </>
    );
}

export default App;
