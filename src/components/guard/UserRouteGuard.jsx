import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function UserRouteGuard({ children }) {
    const navigate = useNavigate();
    const alreadyRedirected = useRef(false);

    useEffect(() => {
        if (alreadyRedirected.current) return;

        const token = localStorage.getItem("accessToken");

        if (token) {
            try {
                const payload = JSON.parse(atob(token.split(".")[1]));
                const role = payload.role;

                if (role === "ROLE_FARMER") {
                    alreadyRedirected.current = true;
                    toast.warn("사용자 전용 페이지입니다.");
                    navigate("/farmer/profile");
                }
            } catch (e) {
                alreadyRedirected.current = true;
                toast.error("유효하지 않은 토큰입니다.");
                navigate("/auth/login");
            }
        }

        // 비회원은 접근 허용
    }, []);

    return children;
}

export default UserRouteGuard;