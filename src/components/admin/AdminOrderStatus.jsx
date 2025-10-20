import React, { useState } from 'react';
import '../../styles/components/admin/AdminOrderStatus.css'; // 경로 확인!
import AdminOrderDetailModal from './AdminOrderDetailModal.jsx';

const allOrderData = [
    { id: 10005, user: '박교현', farmer: '김농부', date: '2025-09-01', time: '10:30', status: '주문 완료', amount: 50000, address: '경기도 양주시' },
    { id: 10006, user: '이현욱', farmer: '이농부', date: '2025-09-04', time: '15:12', status: '배송 중', amount: 30000, address: '서울시 강남구' },
    { id: 10007, user: '김테스트', farmer: '박농부', date: '2025-09-05', time: '09:00', status: '배송 완료', amount: 75000, address: '인천시 연수구' },
    { id: 10008, user: '최민준', farmer: '김농부', date: '2025-09-05', time: '11:20', status: '주문 완료', amount: 22000, address: '부산시 해운대구' },
    { id: 10009, user: '정소라', farmer: '최농부', date: '2025-09-06', time: '16:45', status: '배송 중', amount: 48000, address: '대구시 수성구' },
];

const kpiData = { completed: 5, shipping: 1, delivered: 2, sales: 210000 };

const AdminOrderStatus = () => {
    const [showModal, setShowModal] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [displayedOrders, setDisplayedOrders] = useState(allOrderData);

    const handleRowClick = (order) => {
        setSelectedOrder(order);
        setShowModal(true);
    };
    const handleCloseModal = () => {
        setShowModal(false);
        setSelectedOrder(null);
    };
    const handleSearch = () => {
        let filteredData = allOrderData;
        if (statusFilter) {
            filteredData = filteredData.filter(order => order.status === statusFilter);
        }
        if (startDate) {
            filteredData = filteredData.filter(order => new Date(order.date) >= new Date(startDate));
        }
        if (endDate) {
            filteredData = filteredData.filter(order => new Date(order.date) <= new Date(endDate));
        }
        setDisplayedOrders(filteredData);
    };

    return (
        // 컨테이너 클래스 변경
        <div className="admin-member-list-container">
            {/* 제목 클래스 변경 */}
            <h2 className="admin-member-title">주문 현황</h2>

            {/* 필터 바 스타일 클래스 변경 */}
            <div className="admin-order-filter-bar admin-list-search-bar"> {/* 회원목록 스타일 적용 위해 클래스 추가 */}
                <span className="filter-label">주문 검색</span> {/* 텍스트 레이블 추가 */}
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                <span>~</span>
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                    <option value="">상태 (전체)</option>
                    <option value="주문 완료">주문 완료</option>
                    <option value="배송 중">배송 중</option>
                    <option value="배송 완료">배송 완료</option>
                </select>
                <button className="search-button" onClick={handleSearch}>검색</button> {/* 검색 버튼 클래스 통일 */}
            </div>

            <div className="admin-order-kpi-container">
                {/* ... KPI 카드들 ... */}
                <div className="admin-order-kpi-card">
                    <span className="kpi-value">{kpiData.completed}</span>
                    <span className="kpi-label">주문 완료</span>
                </div>
                <div className="admin-order-kpi-card">
                    <span className="kpi-value">{kpiData.shipping}</span>
                    <span className="kpi-label">배송 중</span>
                </div>
                <div className="admin-order-kpi-card">
                    <span className="kpi-value">{kpiData.delivered}</span>
                    <span className="kpi-label">배송 완료</span>
                </div>
                <div className="admin-order-kpi-card sales">
                    <span className="kpi-value">₩{kpiData.sales.toLocaleString()}</span>
                    <span className="kpi-label">매출</span>
                </div>
            </div>

            {/* 테이블 스타일 적용 */}
            <div className="admin-order-table-wrapper"> {/* wrapper 추가 */}
                <div className="admin-order-search-inner"> {/* 내부 검색창 */}
                    <input type="text" placeholder="Search..." />
                    <button>🔍</button>
                </div>
                <table className="member-table"> {/* 테이블 클래스 변경 */}
                    <thead>
                    <tr>
                        <th>주문 번호</th>
                        <th>주문자</th>
                        <th>농부</th>
                        <th>주문일</th>
                        <th>주문 시간</th>
                        <th>상태</th>
                        <th>금액</th>
                    </tr>
                    </thead>
                    <tbody>
                    {displayedOrders.map((order) => (
                        <tr key={order.id} onClick={() => handleRowClick(order)}>
                            <td>{order.id}</td>
                            <td>{order.user}</td>
                            <td>{order.farmer}</td>
                            <td>{order.date}</td>
                            <td>{order.time}</td>
                            <td>{order.status}</td>
                            <td>{order.amount.toLocaleString()}</td>
                        </tr>
                    ))}
                    {displayedOrders.length === 0 && (
                        <tr>
                            <td colSpan="7" className="no-data"> {/* 클래스 적용 */}
                                조회된 주문이 없습니다.
                            </td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>

            {/* 페이지네이션 스타일 적용 */}
            <div className="admin-list-pagination"> {/* 클래스 변경 */}
                <button>&lt;</button>
                <button className="active">1</button>
                <button>&gt;</button>
            </div>

            <AdminOrderDetailModal
                show={showModal}
                order={selectedOrder}
                onClose={handleCloseModal}
            />
        </div>
    );
};

export default AdminOrderStatus;