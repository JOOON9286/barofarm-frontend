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

// import AdminDashboard from "./components/admin/AdminDashboard"; // 기존 대시보드 (사용 안 함)
import AdminRouteGuard from "./components/guard/AdminRouteGuard";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import MyPage from "./pages/User/MyPage";
import SettlementHistoryPage from "./pages/farmer/SettlementHistoryPage";
import Checkout from "./pages/Pay/Checkout";
import Cart from "./pages/Cart";

// .jsx 확장자 명시
import AdminLayout from "./components/layout/AdminLayout.jsx";
import AdminFarmerApproval from "./pages/admin/AdminFarmerApproval.jsx";
import AdminSalesStatus from "./pages/admin/AdminSalesStatus.jsx"; // '대시보드' 역할
import AdminDailySales from "./pages/admin/AdminDailySales.jsx"; // '매출 현황' 역할
import AdminOrderStatus from "./components/admin/AdminOrderStatus.jsx";
import AdminMemberList from "./components/admin/AdminMemberList"; // 회원관리
import AdminFarmerList from "./components/admin/AdminFarmerList"; // 회원관리
import CustomerService from "./pages/admin/CustomerService.jsx" //고객 섭스


function App() {
    return (
        <>
            <Router>
                <Routes>
                    {/* --- 기존 라우트들 --- */}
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
                    <Route path="/farmer/profile" element={<FarmerRouteGuard><FarmerProfile /></FarmerRouteGuard>} />
                    <Route path="/farmer/sales/history" element={<FarmerRouteGuard><SalesHistoryPage /></FarmerRouteGuard>} />
                    <Route path="/farmer/settlement" element={<FarmerRouteGuard><SettlementHistoryPage /></FarmerRouteGuard>} />
                    <Route path="/mypage" element={<UserRouteGuard><MyPage /></UserRouteGuard>}/>
                    <Route path="/farmer/b2b/requests" element={<FarmerRouteGuard><FarmerB2BRequests /></FarmerRouteGuard>} />

                    {/* ⬇️ 관리자 중첩 라우트 */}
                    <Route path="/admin" element={<AdminRouteGuard><AdminLayout /></AdminRouteGuard>}>
                        {/* '대시 보드' 클릭 시 (index) -> AdminSalesStatus 렌더링 */}
                        <Route index element={<AdminSalesStatus />} />
                        <Route path="order-status" element={<AdminOrderStatus />} />
                        <Route path="farmer-approval" element={<AdminFarmerApproval />} />
                        {/* '매출 현황' 클릭 시 (sales-status) -> AdminDailySales 렌더링 */}
                        <Route path="sales-status" element={<AdminDailySales />} />
                        {/*회원 관리*/}
                        <Route path="member-management" element={<AdminMemberList />} />
                        {/*농부 관리*/}
                        <Route path="farmer-management" element={<AdminFarmerList />} />
                        <Route path="customer-service" element={<CustomerService />} />
                    </Route>

                    {/* ⬇️ path="*" 라우트 (맨 마지막에 위치) */}
                    <Route path="*" element={<Navigate to="/auth/login" replace />} />

                </Routes>
            </Router>
            <ToastContainer position="top-center" autoClose={2000} />
        </>
    );
}

export default App;