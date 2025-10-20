import React from 'react';
import { Link } from 'react-router-dom';
// 1. Chart.js 관련 import 추가
import { Bar, Line } from 'react-chartjs-2';
import { AiOutlineUser, AiOutlineTeam, AiOutlineMessage, AiOutlineCheckCircle } from "react-icons/ai";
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
import '../../styles/components/admin/AdminDashboard.css';

// 2. Chart.js 모듈 등록 (이걸 해줘야 차트가 그려져요)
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

// 임시 아이콘
const IconPlaceholder = ({ text }) => <span style={{ marginRight: '8px' }}>{text}</span>;

// 3. 차트 데이터 정의 (하드코딩)
const salesData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], // 가로축 레이블
    datasets: [
        {
            label: '매출 (만원)', // 그래프 제목
            data: [12, 19, 13, 15, 12, 13], // 실제 막대 값
            backgroundColor: 'rgba(43, 138, 62, 0.6)', // 바 색상 (메인 컬러 투명하게)
            borderColor: 'rgba(43, 138, 62, 1)', // 바 테두리 색상
            borderWidth: 1,
        },
    ],
};

const signupData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], // 가로축 레이블
    datasets: [
        {
            label: '신규 가입자 수', // 그래프 제목
            data: [5, 8, 6, 10, 7], // 실제 꺾은선 값 (요청하신 값)
            fill: false, // 선 아래 영역 채우지 않음
            borderColor: 'rgb(75, 192, 192)', // 선 색상
            tension: 0.1, // 선의 부드러움 정도
        },
    ],
};

// 4. 차트 옵션 (선택사항 - 제목 등을 표시할 수 있음)
const chartOptions = {
    responsive: true,
    maintainAspectRatio: false, // 이걸 false로 해야 높이 조절이 잘 돼요
    plugins: {
        legend: {
            position: 'top', // 범례 위치
        },
        title: {
            display: false, // 차트 자체 제목은 숨김 (카드 제목이 있으니)
            // text: '차트 제목',
        },
    },
};


const AdminDashboard = () => {
    return (
        <div className="admin-main-dashboard-container">
            {/* 빠른 이동 버튼 */}
            <div className="quick-access-buttons">
                <Link to="/admin/member-management" className="quick-access-button">
                    <AiOutlineUser size={20} style={{marginRight: "8px"}}/> 회원 관리 <FiChevronRight size={18}/>
                </Link>
                <Link to="/admin/farmer-management" className="quick-access-button">
                    <AiOutlineTeam size={20} style={{marginRight: "8px"}}/> 농부 관리 <FiChevronRight size={18}/>
                </Link>
                <Link to="/admin/customer-service" className="quick-access-button">
                    <AiOutlineMessage size={20} style={{marginRight: "8px"}}/> 고객 서비스 <FiChevronRight size={18}/>
                </Link>
                <Link to="/admin/farmer-approval" className="quick-access-button">
                    <AiOutlineCheckCircle size={20} style={{marginRight: "8px"}}/> 농부 승인 <FiChevronRight size={18}/>
                </Link>
            </div>

            <div className="dashboard-charts">
                {/* 전체 농부 매출 현황 */}
                <Link to="/admin/sales-status" className="dashboard-card-link">
                    <div className="dashboard-card chart-card">
                        <h3 className="card-title">전체 농부 매출 현황</h3>
                        {/* 5. Bar 차트 컴포넌트로 교체 */}
                        <div className="chart-wrapper">
                            <Bar options={chartOptions} data={salesData}/>
                        </div>
                    </div>
                </Link>

                {/* 신규 회원가입 추이 */}
                <div className="dashboard-card chart-card">
                    <h3 className="card-title">신규 회원가입 추이</h3>
                    {/* 6. Line 차트 컴포넌트로 교체 */}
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