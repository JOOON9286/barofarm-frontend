import React, { useState } from 'react';
import '../../styles/components/admin/AdminSalesStatus.css';

// '매출 현황' 탭의 상세 테이블 데이터 (하드코딩)
const complexSalesData = [
    { date: '2025-12-16', orders: 3, total: 142200, coupon: 120000, points: 15100, shipping: 0, refund: 1000, net: 0, margin: 2100 },
    { date: '2025-12-15', orders: 0, total: 170000, coupon: 0, points: 25000, shipping: 57000, refund: 0, net: 0, margin: 57000 },
    { date: '2025-12-14', orders: 2, total: 33100, coupon: 0, points: 5100, shipping: 1100, refund: 0, net: 1100, margin: 25900 },
    { date: '2025-12-13', orders: 3, total: 30000, coupon: 0, points: 10000, shipping: 0, refund: 0, net: 0, margin: 20000 },
];
// 합계 데이터
const complexSalesTotal = {
    orders: 23, total: 509400, coupon: 326000, points: 54100, shipping: 62100, refund: 1000, net: 2200, margin: 145000
};


// '매출 현황' 탭 컴포넌트
const TabSalesSummary = () => (
    <>
        {/* KPI 카드 */}
        <div className="admin-sales-kpi-container">
            <div className="admin-sales-kpi-card">
                <h3>일매출</h3>
                <p>650,000 원</p>
            </div>
            <div className="admin-sales-kpi-card">
                <h3>월매출</h3>
                <p>12,300,000 원</p>
            </div>
            <div className="admin-sales-kpi-card">
                <h3>주문수</h3>
                <p>18 건</p>
            </div>
            <div className="admin-sales-kpi-card">
                <h3>방문자수</h3>
                <p>3,621 명</p>
            </div>
        </div>

        {/* 카테고리 필터 */}
        <div className="admin-sales-filters">
            <select defaultValue="">
                <option value="" disabled>카테고리</option>
                <option value="fruit">과일</option>
                <option value="veg">채소</option>
            </select>
            <select defaultValue="">
                <option value="" disabled>SubCategory</option>
                <option value="apple">사과</option>
                <option value="lettuce">상추</option>
            </select>
        </div>

        {/* 상세 매출 테이블 */}
        <div className="admin-sales-table-container">
            <table className="admin-sales-complex-table">
                <thead>
                <tr>
                    <th>주문일</th>
                    <th>주문량</th>
                    <th>총주문액</th>
                    <th>쿠폰</th>
                    <th>포인트</th>
                    <th>배송비</th>
                    <th>환불금액</th>
                    <th>실결제금액</th>
                    <th>순매출</th>
                    <th>매출이익</th>
                </tr>
                </thead>
                <tbody>
                {complexSalesData.map(item => (
                    <tr key={item.date}>
                        <td>{item.date}</td>
                        <td>{item.orders.toLocaleString()}</td>
                        <td>{item.total.toLocaleString()}</td>
                        <td>{item.coupon.toLocaleString()}</td>
                        <td>{item.points.toLocaleString()}</td>
                        <td>{item.shipping.toLocaleString()}</td>
                        <td className="text-danger">{item.refund.toLocaleString()}</td>
                        <td>{item.net.toLocaleString()}</td>
                        <td>{item.net.toLocaleString()}</td>
                        <td className="text-danger">{item.margin.toLocaleString()}</td>
                    </tr>
                ))}
                </tbody>
                <tfoot>
                <tr>
                    <td>합계</td>
                    <td>{complexSalesTotal.orders.toLocaleString()}</td>
                    <td>{complexSalesTotal.total.toLocaleString()}</td>
                    <td>{complexSalesTotal.coupon.toLocaleString()}</td>
                    <td>{complexSalesTotal.points.toLocaleString()}</td>
                    <td>{complexSalesTotal.shipping.toLocaleString()}</td>
                    <td className="text-danger">{complexSalesTotal.refund.toLocaleString()}</td>
                    <td>{complexSalesTotal.net.toLocaleString()}</td>
                    <td>{complexSalesTotal.net.toLocaleString()}</td>
                    <td className="text-danger">{complexSalesTotal.margin.toLocaleString()}</td>
                </tr>
                </tfoot>
            </table>
        </div>
    </>
);

// '실시간 총 매출 현황' 탭 컴포넌트
const TabRealtimeSales = () => {

    // 1. 원본 데이터
    const allRealtimeSalesData = [
        { id: 10005, user: '박교현', date: '2025-09-01', status: '주문 완료', amount: 50000 },
        { id: 10006, user: '이현욱', date: '2025-09-04', status: '배송 중', amount: 30000 },
        { id: 10007, user: '김테스트', date: '2025-09-05', status: '주문 완료', amount: 75000 },
    ];

    // 2. 필터링을 위한 state 추가
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [statusFilter, setStatusFilter] = useState('');

    // 3. 화면에 표시될 데이터를 state로 관리
    const [displayedSales, setDisplayedSales] = useState(allRealtimeSalesData);

    // 4. '검색' 버튼 클릭 시 필터링 로직
    const handleSearch = () => {
        let filteredData = allRealtimeSalesData;

        if (statusFilter) {
            filteredData = filteredData.filter(order => order.status === statusFilter);
        }
        if (startDate) {
            filteredData = filteredData.filter(order => new Date(order.date) >= new Date(startDate));
        }
        if (endDate) {
            filteredData = filteredData.filter(order => new Date(order.date) <= new Date(endDate));
        }

        setDisplayedSales(filteredData);
    };

    return (
        <>
            {/* 검색/필터 바 */}
            <div className="admin-sales-search-bar">
                {/* 5. input/select에 state와 onChange 연결 */}
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                <span>~</span>
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                    <option value="">상태 (전체)</option>
                    <option value="주문 완료">주문 완료</option>
                    <option value="배송 중">배송 중</option>
                </select>
                <button className="search-button" onClick={handleSearch} style={{backgroundColor: '#2b8a3e'}}>검색</button>
            </div>

            {/* 실시간 매출 테이블 */}
            <div className="admin-sales-table-container">
                <table className="admin-sales-simple-table">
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
                    {/* 6. displayedSales를 map으로 렌더링 */}
                    {displayedSales.map(item => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.user}</td>
                            <td>{item.date}</td>
                            <td>{item.status}</td>
                            <td>{item.amount.toLocaleString()}</td>
                        </tr>
                    ))}
                    {displayedSales.length === 0 && (
                        <tr>
                            <td colSpan="5" style={{textAlign: 'center', padding: '20px', color: '#888'}}>
                                조회된 주문이 없습니다.
                            </td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>

            {/* 페이지네이션 */}
            <div className="admin-sales-pagination">
                <button>&lt;</button>
                <button className="active" style={{backgroundColor: '#2b8a3e', borderColor: '#2b8a3e'}}>1</button>
                <button>&gt;</button>
            </div>
        </>
    );
};


// 메인 컴포넌트
const AdminSalesStatus = () => {
    const [activeTab, setActiveTab] = useState('summary'); // 'summary' 또는 'realtime'

    return (
        <div className="admin-sales-container">
            <h2 className="admin-sales-title">매출 현황</h2>

            {/* 탭 버튼 */}
            <div className="admin-sales-tabs">
                <button
                    className={`admin-sales-tab ${activeTab === 'summary' ? 'active' : ''}`}
                    onClick={() => setActiveTab('summary')}
                >
                    매출 현황
                </button>
                <button
                    className={`admin-sales-tab ${activeTab === 'realtime' ? 'active' : ''}`}
                    onClick={() => setActiveTab('realtime')}
                >
                    실시간 총 매출 현황
                </button>
            </div>

            {/* 탭 콘텐츠 */}
            <div className="admin-sales-tab-content">
                {activeTab === 'summary' ? <TabSalesSummary /> : <TabRealtimeSales />}
            </div>
        </div>
    );
};

export default AdminSalesStatus;