import React from "react";
import { NavLink } from "react-router-dom";
import "../../styles/components/admin/AdminSidebar.css";

const AdminSidebar = () => {

    const getNavLinkClass = ({ isActive }) => {
        return isActive ? "active" : "";
    };

    return (
        <aside className="sidebar">
            <NavLink to="/admin" className="logo-link">
                <h2 className="logo">BAROFARM</h2>
            </NavLink>

            <ul>
                <li>
                    <NavLink to="/admin" className={getNavLinkClass} end>
                        대시 보드
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/admin/member-management" className={getNavLinkClass}>
                        회원 관리
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/admin/farmer-management" className={getNavLinkClass}>
                        농부 관리
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/admin/farmer-approval" className={getNavLinkClass}>
                        농부 승인
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/admin/customer-service" className={getNavLinkClass}>
                        고객 서비스
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/admin/sales-status" className={getNavLinkClass}>
                        매출 현황
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/admin/order-status" className={getNavLinkClass}>
                        주문 현황
                    </NavLink>
                </li>
            </ul>
        </aside>
    );
};

export default AdminSidebar;