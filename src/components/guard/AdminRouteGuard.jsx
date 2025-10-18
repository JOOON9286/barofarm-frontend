import { Navigate } from "react-router-dom";

const AdminRouteGuard = ({ children }) => {
    // const token = localStorage.getItem("accessToken");
    // const role = localStorage.getItem("userRole");

    // if (!token || role !== "ROLE_ADMIN") {
    //     return <Navigate to="/auth/login" replace />;
    // }

    // --- 프론트엔드 작업을 위해 임시로 모든 검사 로직을 주석 처리 ---

    // const token = localStorage.getItem("accessToken");
    // const role = localStorage.getItem("userRole");

    // // 토큰이 없으면 로그인으로 보냄
    // if (!token) {
    //     return <Navigate to="/auth/login" replace />;
    // }

    // if (role !== "ROLE_ADMIN" && role !== "ROLE_USER") {
    //     return <Navigate to="/auth/login" replace />;
    // }

    // -----------------------------------------------------------


    // 모든 검사를 통과하고 무조건 children을 반환
    return children;
};

export default AdminRouteGuard;