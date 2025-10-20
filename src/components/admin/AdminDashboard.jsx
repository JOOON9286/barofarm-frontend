import React from 'react';
import { Link } from 'react-router-dom';
import { Bar, Line } from 'react-chartjs-2';
// 1. 필요한 아이콘 import 수정
import {
    AiOutlineUser, AiOutlineTeam, AiOutlineMessage, AiOutlineCheckCircle,
    AiOutlineShopping, AiOutlineApartment // 상품, B2B 아이콘 추가
} from "react-icons/ai";
import { FiChevronRight } from "react-icons/fi";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import '../../styles/components/admin/AdminDashboard.css'; // 경로 확인!

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    Title,
    Tooltip,
    Legend
);

// 차트 데이터 정의
const salesData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    datasets: [
        {
            label: '매출 (만원)',
            data: [12, 19, 13, 15, 12, 13],
            backgroundColor: 'rgba(43, 138, 62, 0.6)',
            borderColor: 'rgba(43, 138, 62, 1)',
            borderWidth: 1,
        },
    ],
};
const signupData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    datasets: [
        {
            label: '신규 가입자 수',
            data: [5, 8, 6, 10, 7],
            fill: false,
            borderColor: 'rgb(75, 192, 192)',
            tension: 0.1,
        },
    ],
};
const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: { position: 'top' },
        title: { display: false },
    },
};

const AdminDashboard = () => {
    return (
        <div className="admin-main-dashboard-container">
            {/* 빠른 이동 버튼 */}
            <div className="quick-access-buttons six-items">
                <Link to="/admin/member-management" className="quick-access-button">
                    <span><AiOutlineUser size={20} style={{ marginRight: "8px", verticalAlign: 'middle' }}/> 회원 관리</span>
                    <FiChevronRight size={18} />
                </Link>
                <Link to="/admin/farmer-management" className="quick-access-button">
                    <span><AiOutlineTeam size={20} style={{ marginRight: "8px", verticalAlign: 'middle' }}/> 농부 관리</span>
                    <FiChevronRight size={18} />
                </Link>
                {/* 2. 상품 관리 아이콘 변경 */}
                <Link to="/admin/product-management" className="quick-access-button">
                    <span><AiOutlineShopping size={20} style={{ marginRight: "8px", verticalAlign: 'middle' }}/> 상품 관리</span>
                    <FiChevronRight size={18} />
                </Link>
                {/* 3. B2B 관리 아이콘 변경 */}
                <Link to="/admin/b2b-management" className="quick-access-button">
                    <span><AiOutlineApartment size={20} style={{ marginRight: "8px", verticalAlign: 'middle' }}/> B2B 관리</span>
                    <FiChevronRight size={18} />
                </Link>
                <Link to="/admin/customer-service" className="quick-access-button">
                    <span><AiOutlineMessage size={20} style={{ marginRight: "8px", verticalAlign: 'middle' }}/> 고객 서비스</span>
                    <FiChevronRight size={18} />
                </Link>
                <Link to="/admin/farmer-approval" className="quick-access-button">
                    <span><AiOutlineCheckCircle size={20} style={{ marginRight: "8px", verticalAlign: 'middle' }}/> 농부 승인</span>
                    <FiChevronRight size={18} />
                </Link>
            </div>

            <div className="dashboard-charts">
                {/* 전체 농부 매출 현황 */}
                <Link to="/admin/sales-status" className="dashboard-card-link">
                    <div className="dashboard-card chart-card">
                        <h3 className="card-title">전체 농부 매출 현황</h3>
                        <div className="chart-wrapper">
                            <Bar options={chartOptions} data={salesData}/>
                        </div>
                    </div>
                </Link>

                {/* 신규 회원가입 추이 */}
                <div className="dashboard-card chart-card">
                    <h3 className="card-title">신규 회원가입 추이</h3>
                    <div className="chart-wrapper">
                        <Line options={chartOptions} data={signupData} />
                    </div>
                </div>
            </div>

            {/* 주문 현황 요약 */}
            <Link to="/admin/order-status" className="dashboard-card-link">
                <div className="dashboard-card order-summary-card">
                    <h3 className="card-title">주문현황</h3>
                    <div className="order-summary-content">
                        <div className="summary-item">
                            <span className="summary-label">주문완료</span>
                            <span className="summary-value">1</span>
                        </div>
                        <div className="summary-item">
                            <span className="summary-label">배송중</span>
                            <span className="summary-value">0</span>
                        </div>
                        <div className="summary-item">
                            <span className="summary-label">배송완료</span>
                            <span className="summary-value">1</span>
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    );
};

export default AdminDashboard;