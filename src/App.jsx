// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import Login from "./pages/Auth/Login"
import Signup from "./pages/Auth/Signup"
import Home from "./pages/Main"
import Category from "./pages/Category"
import About from "./pages/About"
import Market from "./pages/Market"
import Subscription from "./pages/Subscription"
import B2B from "./pages/B2BForm"
import B2BForm from "./pages/B2BForm"
import ProductDetail from "./pages/ProductDetail"
import "./App.css"
import FarmerDashboard from "./pages/farmer/Dashboard"
import CategoryProducts from "./pages/CategoryProducts"
import FarmerProduct from "./pages/farmer/FarmerProduct"
import FarmerProductRegistration from "./pages/farmer/ProductRegistrationForm"
import RegisteredProductsPage from "./pages/farmer/RegisteredProductsPage";
import ProductEditPage from "./pages/farmer/ProductEditPage";
import FarmerProfile from "./pages/farmer/Profile"

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/auth/login" element={<Login />} />
                <Route path="/auth/signup" element={<Signup />} />
                <Route path="/category" element={<Category />} />
                <Route path="/category/:category" element={<CategoryProducts />} />
                <Route path="/about" element={<About />} />
                <Route path="/market" element={<Market />} />
                <Route path="/subscription" element={<Subscription />} />
                <Route path="/b2b" element={<B2B />} />
                <Route path="/b2b/form" element={<B2BForm />} />
                <Route path="/product/:id" element={<ProductDetail />} />

                {/* 농부 페이지 라우터 추가 */}
                <Route path="/farmer" element={<FarmerDashboard />} />
                <Route path="/farmer/product" element={<FarmerProduct />} />
                <Route path="/farmer/product/register" element={<FarmerProductRegistration />} />
                <Route path="/farmer/product/registerproductlist" element={<RegisteredProductsPage />} />
                <Route path="/farmer/product/producteditpage/:productId" element={<ProductEditPage />} />
                <Route path="/farmer/profile" element={<FarmerProfile />} />

                    {/* 잘못된 경로 접근 시 로그인으로 리디렉트 */}
                <Route path="*" element={<Navigate to="/auth/login" replace />} />
            </Routes>
        </Router>
    )
}

export default App
