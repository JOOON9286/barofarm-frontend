// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import Login from "./pages/Auth/Login"
import Signup from "./pages/Auth/Signup"
import Home from "./pages/Main"
import "./App.css"

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/auth/login" element={<Login />} />
                <Route path="/auth/signup" element={<Signup />} />
                {/* 잘못된 경로 접근 시 로그인으로 리디렉트 */}
                <Route path="*" element={<Navigate to="/auth/login" replace />} />
            </Routes>
        </Router>
    )
}

export default App
