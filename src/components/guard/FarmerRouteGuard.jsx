import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function FarmerRouteGuard({ children }) {
    const navigate = useNavigate();
    const alreadyRedirected = useRef(false);

    useEffect(() => {
        if (alreadyRedirected.current) return;

        const token = localStorage.getItem("accessToken");
        if (!token) {
            alreadyRedirected.current = true;
            toast.warn("로그인이 필요합니다.");
            navigate("/auth/login");
            return;
        }

        try {
            const payload = JSON.parse(atob(token.split(".")[1]));
            const role = payload.role;

            if (role !== "ROLE_FARMER") {
                alreadyRedirected.current = true;
                toast.warn("농부 전용 페이지입니다.");
                navigate("/");
            }
        } catch (e) {
            alreadyRedirected.current = true;
            toast.error("유효하지 않은 토큰입니다.");
            navigate("/auth/login");
        }
    }, []);

    return children;
}

export default FarmerRouteGuard;