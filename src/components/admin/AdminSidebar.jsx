import React from "react";
import "../../styles/components/admin/AdminSidebar.css";

const AdminSidebar = () => {
    return (
        <aside className="sidebar">
            <h2 className="logo">BAROFARM</h2>
            <ul>
                <li className="active">대시 보드</li>
                <li>회원 관리</li>
                <li>농부 관리</li>
                <li>농부 승인</li>
                <li>고객 서비스</li>
                <li>매출 현황</li>
                <li>주문 현황</li>
            </ul>
        </aside>
    );
};

export default AdminSidebar;