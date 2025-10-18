import React from "react"
import "../../styles/components/admin/AdminDashboard.css"
// 1. AdminSidebar import를 삭제합니다.
// import AdminSidebar from "./AdminSidebar"

const AdminDashboard = () => {
    return (
        // 2. <AdminSidebar />와 그것을 감싸던 <div className="admin-dashboard">를 삭제합니다.

        // 3. <main> 태그를 <div>로 변경합니다. (레이아웃에 <main>이 이미 있기 때문)
        <div className="dashboard-main">
            <h2 className="dashboard-title">관리자 대시보드</h2>

            <div className="dashboard-cards">
                <div className="dashboard-user-card">회원 관리</div>
                <div className="dashboard-farmer-card">농부 관리</div>
                <div className="dashboard-service-card">고객 서비스</div>
                <div className="dashboard-approve-card">농부 승인</div>
            </div>

            <div className="dashboard-graph-cards">
                <div className="dashboard-sales-card">
                    전체 농부 매출 현황 (그래프 자리)
                </div>
                <div className="dashboard-signup-card">
                    신규 회원가입 추이 (그래프 자리)
                </div>
                <div className="dashboard-order-card">
                    <h4>주문 현황</h4>
                    <table>
                        <thead>
                        <tr>
                            <th>주문완료</th>
                            <th>배송중</th>
                            <th>배송완료</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td>10</td>
                            <td>5</td>
                            <td>20</td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default AdminDashboard