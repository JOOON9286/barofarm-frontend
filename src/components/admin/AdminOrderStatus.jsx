import React, { useState } from 'react';
import '../../styles/components/admin/AdminOrderStatus.css';
import AdminOrderDetailModal from '../../components/admin/AdminOrderDetailModal.jsx';

// 1. 원본 데이터 (필터링을 위해 이름을 변경)
const allOrderData = [
    { id: 10005, user: '박교현', date: '2025-09-01', status: '주문 완료', amount: 50000, address: '경기도 양주시' },
    { id: 10006, user: '이현욱', date: '2025-09-04', status: '배송 중', amount: 30000, address: '서울시 강남구' },
    { id: 10007, user: '김테스트', date: '2025-09-05', status: '배송 완료', amount: 75000, address: '인천시 연수구' },
];

const kpiData = { completed: 5, shipping: 1, delivered: 2, sales: 210000 };

const AdminOrderStatus = () => {
    const [showModal, setShowModal] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);

    // 2. 필터링을 위한 state 추가
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [statusFilter, setStatusFilter] = useState(''); // '상태' 드롭다운

    // 3. 화면에 표시될 데이터를 state로 관리
    const [displayedOrders, setDisplayedOrders] = useState(allOrderData);

    const handleRowClick = (order) => {
        setSelectedOrder(order);
        setShowModal(true);
    };
    const handleCloseModal = () => {
        setShowModal(false);
        setSelectedOrder(null);
    };

    // 4. '검색' 버튼 클릭 시 필터링 로직
    const handleSearch = () => {
        let filteredData = allOrderData;

        // 상태 필터
        if (statusFilter) {
            filteredData = filteredData.filter(order => order.status === statusFilter);
        }
        // 날짜 필터 (시작일)
        if (startDate) {
            filteredData = filteredData.filter(order => new Date(order.date) >= new Date(startDate));
        }
        // 날짜 필터 (종료일)
        if (endDate) {
            filteredData = filteredData.filter(order => new Date(order.date) <= new Date(endDate));
        }

        setDisplayedOrders(filteredData);
    };

    return (
        <div className="admin-order-container">
            <h2 className="admin-order-title">주문 현황</h2>

            <div className="admin-order-filter-bar">
                <button className="filter-tab-button">주문 검색</button>
                {/* 5. input/select에 state와 onChange 연결 */}
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                <span>~</span>
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                    <option value="">상태 (전체)</option>
                    <option value="주문 완료">주문 완료</option>
                    <option value="배송 중">배송 중</option>
                    <option value="배송 완료">배송 완료</option>
                </select>
                <button className="filter-search-button" onClick={handleSearch} style={{backgroundColor: '#2b8a3e'}}>검색</button>
            </div>

            <div className="admin-order-kpi-container">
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

            <div className="admin-order-table-container">
                <div className="admin-order-search-bar">
                    <input type="text" placeholder="Search..." />
                    <button>🔍</button>
                </div>

                <table className="admin-order-table">
                    <thead>
                    <tr>
                        <th>주문 번호</th>
                        <th>주문자</th>
                        <th>주문일</th>
                        <th>상태</th>
                        <th>금액</th>
                    </tr>
                    </thead>
                    <tbody>
                    {/* 6. displayedOrders를 map으로 렌더링 */}
                    {displayedOrders.map((order) => (
                        <tr key={order.id} onClick={() => handleRowClick(order)}>
                            <td>{order.id}</td>
                            <td>{order.user}</td>
                            <td>{order.date}</td>
                            <td>{order.status}</td>
                            <td>{order.amount.toLocaleString()}</td>
                        </tr>
                    ))}
                    {displayedOrders.length === 0 && (
                        <tr>
                            <td colSpan="5" style={{textAlign: 'center', padding: '20px', color: '#888'}}>
                                조회된 주문이 없습니다.
                            </td>
                        </tr>
                    )}
                    </tbody>
                </table>

                <div className="admin-order-pagination">
                    <button>&lt;</button>
                    <button className="active" style={{backgroundColor: '#2b8a3e', borderColor: '#2b8a3e'}}>1</button>
                    <button>&gt;</button>
                </div>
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