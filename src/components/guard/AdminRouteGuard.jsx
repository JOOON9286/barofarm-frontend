import { Navigate } from "react-router-dom";

const AdminRouteGuard = ({ children }) => {
    // const token = localStorage.getItem("accessToken");
    // const role = localStorage.getItem("userRole");

    // if (!token || role !== "ROLE_ADMIN") {
    //     return <Navigate to="/auth/login" replace />;
    // }

    const token = localStorage.getItem("accessToken");
    const role = localStorage.getItem("userRole");

    // 토큰이 없으면 로그인으로 보냄
    if (!token) {
        return <Navigate to="/auth/login" replace />;
    }

    // if (role !== "ROLE_ADMIN" && role !== "ROLE_USER") {
    //     return <Navigate to="/auth/login" replace />;
    // }



    return children;
};

export default AdminRouteGuard;
