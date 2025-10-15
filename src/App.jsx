import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";
import Home from "./pages/Main";
import Category from "./pages/Category";
import About from "./pages/About";
import Search from "./pages/Search"
import Market from "./pages/Market";
import Subscription from "./pages/Subscription";
import B2B from "./pages/B2BForm";
import B2BForm from "./pages/B2BForm";
import ProductDetail from "./pages/ProductDetail";
import FarmerDashboard from "./pages/farmer/Dashboard";
import CategoryProducts from "./pages/CategoryProducts";
import FarmerProduct from "./pages/farmer/FarmerProduct";
import RegisteredProductsPage from "./pages/farmer/RegisteredProductsPage";
//import ProductEditPage from "./pages/farmer/ProductEditPage";
import FarmerProfile from "./pages/farmer/Profile";
import SalesHistoryPage from "./pages/farmer/SalesHistoryPage"
import FarmerRouteGuard from "./components/guard/FarmerRouteGuard";
import UserRouteGuard from "./components/guard/UserRouteGuard";
import FarmerB2BRequests from "./pages/farmer/FarmerB2BRequests";

import AdminDashboard from "./components/admin/AdminDashboard";
import AdminRouteGuard from "./components/guard/AdminRouteGuard";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import MyPage from "./pages/User/MyPage";
import SettlementHistoryPage from "./pages/farmer/SettlementHistoryPage";
import Checkout from "./pages/Pay/Checkout";
import Cart from "./pages/Cart";

function App() {
    return (
        <>
            <Router>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/auth/login" element={<Login />} />
                    <Route path="/auth/signup" element={<Signup />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/category" element={<Category />} />
                    <Route path="/category/:category" element={<CategoryProducts />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/search" element={<Search />} />
                    <Route path="/market" element={<UserRouteGuard><Market /></UserRouteGuard>} />
                    <Route path="/subscription" element={<UserRouteGuard><Subscription /></UserRouteGuard>} />
                    <Route path="/b2b" element={<UserRouteGuard><B2B /></UserRouteGuard>} />
                    <Route path="/b2b/form" element={<UserRouteGuard><B2BForm /></UserRouteGuard>} />
                    <Route path="/product/:id" element={<UserRouteGuard><ProductDetail /></UserRouteGuard>} />
                    <Route path="/checkout" element={<UserRouteGuard><Checkout /></UserRouteGuard> }/>
                    <Route path="/farmer" element={<FarmerRouteGuard><FarmerDashboard /></FarmerRouteGuard>} />
                    <Route path="/farmer/product" element={<FarmerRouteGuard><FarmerProduct /></FarmerRouteGuard>} />
                    <Route path="/farmer/product/registerproductlist" element={<FarmerRouteGuard><RegisteredProductsPage /></FarmerRouteGuard>} />
                    {/*<Route path="/farmer/product/producteditpage/:productId" element={<FarmerRouteGuard><ProductEditPage /></FarmerRouteGuard>} />*/}
                    <Route path="/farmer/profile" element={<FarmerRouteGuard><FarmerProfile /></FarmerRouteGuard>} />
                    <Route path="/farmer/sales/history" element={<FarmerRouteGuard><SalesHistoryPage /></FarmerRouteGuard>} />
                    <Route path="/farmer/settlement" element={<FarmerRouteGuard><SettlementHistoryPage /></FarmerRouteGuard>} />
                    {/* Routes 내부에 마이페이지 라우트 추가 (UserRouteGuard로 보호) */}
                    <Route path="/mypage" element={<UserRouteGuard><MyPage /></UserRouteGuard>}/>

                    <Route path="*" element={<Navigate to="/auth/login" replace />} />
                    <Route path="/farmer/b2b/requests" element={<FarmerRouteGuard><FarmerB2BRequests /></FarmerRouteGuard>} />


                    <Route path="/admin" element={<AdminRouteGuard><AdminDashboard /></AdminRouteGuard>}/>
                </Routes>
            </Router>
            <ToastContainer position="top-center" autoClose={2000} />
        </>
    );
}

export default App;
