import React, { useState } from 'react';
import '../../styles/pages/admin/AdminDailySales.css'; // 경로 확인!
import AdminDailySaleDetailModal from '../../components/admin/AdminDailySaleDetailModal.jsx';

// --- 가짜 데이터 (원본) ---
// 1. 데이터를 5개 정도로 조정
const allDailySalesData = [
    { id: 1001, time: "14:30", user: "김철수", farmer: "김농부", product: "유기농 상추 1kg", status: "배송완료", amount: 12000, date: "2025-10-19" },
    { id: 1002, time: "11:15", user: "이영희", farmer: "이농부", product: "무농약 블루베리 500g", status: "배송완료", amount: 25000, date: "2025-10-19" },
    { id: 1003, time: "09:05", user: "박지성", farmer: "박농부", product: "GAP 인증 사과 3kg", status: "배송완료", amount: 31000, date: "2025-10-18" },
    { id: 1004, time: "10:00", user: "최현우", farmer: "김농부", product: "제주 감귤 2kg", status: "배송중", amount: 18000, date: "2025-10-17" },
    { id: 1005, time: "16:20", user: "강민지", farmer: "최농부", product: "친환경 대파 1단", status: "주문완료", amount: 4500, date: "2025-10-19" },
];
const allMonthlySalesData = [
    { id: 1, month: "2025-10", orders: 150, sales: 4500000, net: 4200000 },
    { id: 2, month: "2025-09", orders: 120, sales: 3800000, net: 3500000 },
    { id: 3, month: "2025-08", orders: 110, sales: 3600000, net: 3300000 },
    { id: 4, month: "2025-07", orders: 130, sales: 4100000, net: 3700000 },
    { id: 5, month: "2025-06", orders: 100, sales: 3200000, net: 2900000 },
];
const allYearlySalesData = [
    { id: 1, year: "2025", orders: 1200, sales: 45000000, net: 42000000 },
    { id: 2, year: "2024", orders: 1100, sales: 41000000, net: 38000000 },
    { id: 3, year: "2023", orders: 1000, sales: 39000000, net: 35000000 },
];
// --- ---

const getTodayString = (type = 'date') => {
    const d = new Date();
    if (type === 'month') return d.toISOString().slice(0, 7);
    if (type === 'year') return d.getFullYear().toString();
    return d.toISOString().split('T')[0];
};

const AdminDailySales = () => {
    const [activePeriodTab, setActivePeriodTab] = useState('daily');
    const [selectedDate, setSelectedDate] = useState(getTodayString('date'));
    const [displayDailyData, setDisplayDailyData] = useState(allDailySalesData.filter(d => d.date === getTodayString('date')));
    const [selectedMonth, setSelectedMonth] = useState(getTodayString('month'));
    const [displayMonthlyData, setDisplayMonthlyData] = useState(allMonthlySalesData.filter(d => d.month === getTodayString('month')));
    const [selectedYear, setSelectedYear] = useState(getTodayString('year'));
    const [displayYearlyData, setDisplayYearlyData] = useState(allYearlySalesData.filter(d => d.year === getTodayString('year')));
    const [showSaleModal, setShowSaleModal] = useState(false);
    const [selectedSale, setSelectedSale] = useState(null);

    const handleDailySearch = () => {
        const filtered = allDailySalesData.filter(d => d.date === selectedDate);
        setDisplayDailyData(filtered);
    };
    const handleMonthlySearch = () => {
        const filtered = allMonthlySalesData.filter(d => d.month === selectedMonth);
        setDisplayMonthlyData(filtered);
    };
    const handleYearlySearch = () => {
        const filtered = allYearlySalesData.filter(d => d.year === selectedYear);
        setDisplayYearlyData(filtered);
    };
    const handleRowClick = (sale) => {
        if (activePeriodTab === 'daily') {
            setSelectedSale(sale);
            setShowSaleModal(true);
        }
    };
    const handleCloseSaleModal = () => {
        setShowSaleModal(false);
        setSelectedSale(null);
    };

    const renderContent = () => {
        if (activePeriodTab === 'daily') {
            return (
                <>
                    <div className="date-picker-bar">
                        <label htmlFor="sales-date">날짜 선택:</label>
                        <input type="date" id="sales-date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} />
                        <button className="search-button" onClick={handleDailySearch} style={{backgroundColor: '#2b8a3e'}}>조회</button>
                    </div>
                    <div className="sales-list-container">
                        <h3 className="sales-list-title">{selectedDate} 판매 리스트</h3>
                        <table className="sales-list-table">
                            <thead>
                            <tr>
                                <th>주문번호</th>
                                <th>주문시간</th>
                                <th>주문자</th>
                                <th>농부</th>
                                <th>상품명</th>
                                <th>상태</th>
                                <th>금액</th>
                            </tr>
                            </thead>
                            <tbody>
                            {displayDailyData.length > 0 ? (
                                displayDailyData.map(sale => (
                                    <tr key={sale.id} onClick={() => handleRowClick(sale)} style={{cursor: 'pointer'}}>
                                        <td>{sale.id}</td>
                                        <td>{sale.time}</td>
                                        <td>{sale.user}</td>
                                        <td>{sale.farmer}</td>
                                        <td>{sale.product}</td>
                                        <td>{sale.status}</td>
                                        <td>{sale.amount.toLocaleString()} 원</td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan="7" style={{textAlign: 'center', padding: '20px', color: '#888'}}>데이터가 없습니다.</td></tr>
                            )}
                            </tbody>
                        </table>
                    </div>
                </>
            );
        }
        else if (activePeriodTab === 'monthly') {
            return (
                <>
                    <div className="date-picker-bar">
                        <label htmlFor="sales-month">월 선택:</label>
                        <input type="month" id="sales-month" value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)} />
                        <button className="search-button" onClick={handleMonthlySearch} style={{backgroundColor: '#2b8a3e'}}>조회</button>
                    </div>
                    <div className="sales-list-container">
                        <h3 className="sales-list-title">{selectedMonth} 월별 매출</h3>
                        <table className="sales-list-table">
                            <thead>
                            <tr>
                                <th>월</th>
                                <th>주문수</th>
                                <th>총 매출</th>
                                <th>순 매출</th>
                            </tr>
                            </thead>
                            <tbody>
                            {displayMonthlyData.length > 0 ? (
                                displayMonthlyData.map(sale => (
                                    <tr key={sale.id}>
                                        <td>{sale.month}</td>
                                        <td>{sale.orders}건</td>
                                        <td>{sale.sales.toLocaleString()} 원</td>
                                        <td>{sale.net.toLocaleString()} 원</td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan="4" style={{textAlign: 'center', padding: '20px', color: '#888'}}>데이터가 없습니다.</td></tr>
                            )}
                            </tbody>
                        </table>
                    </div>
                </>
            );
        }
        else if (activePeriodTab === 'yearly') {
            return (
                <>
                    <div className="date-picker-bar">
                        <label htmlFor="sales-year">연도 선택:</label>
                        <input type="number" id="sales-year" placeholder="YYYY" min="2020" max="2099" step="1"
                               value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)} />
                        <button className="search-button" onClick={handleYearlySearch} style={{backgroundColor: '#2b8a3e'}}>조회</button>
                    </div>
                    <div className="sales-list-container">
                        <h3 className="sales-list-title">{selectedYear}년 연별 매출</h3>
                        <table className="sales-list-table">
                            <thead>
                            <tr>
                                <th>연도</th>
                                <th>주문수</th>
                                <th>총 매출</th>
                                <th>순 매출</th>
                            </tr>
                            </thead>
                            <tbody>
                            {displayYearlyData.length > 0 ? (
                                displayYearlyData.map(sale => (
                                    <tr key={sale.id}>
                                        <td>{sale.year}</td>
                                        <td>{sale.orders}건</td>
                                        <td>{sale.sales.toLocaleString()} 원</td>
                                        <td>{sale.net.toLocaleString()} 원</td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan="4" style={{textAlign: 'center', padding: '20px', color: '#888'}}>데이터가 없습니다.</td></tr>
                            )}
                            </tbody>
                        </table>
                    </div>
                </>
            );
        }
    };

    return (
        <div className="daily-sales-container">
            <h2 className="daily-sales-title">매출 현황</h2>

            <div className="admin-dailysales-tabs">
                <button
                    className={`admin-dailysales-tab ${activePeriodTab === 'daily' ? 'active' : ''}`}
                    onClick={() => setActivePeriodTab('daily')}
                >
                    일일 매출
                </button>
                <button
                    className={`admin-dailysales-tab ${activePeriodTab === 'monthly' ? 'active' : ''}`}
                    onClick={() => setActivePeriodTab('monthly')}
                >
                    월별 매출
                </button>
                <button
                    className={`admin-dailysales-tab ${activePeriodTab === 'yearly' ? 'active' : ''}`}
                    onClick={() => setActivePeriodTab('yearly')}
                >
                    연별 매출
                </button>
            </div>

            {renderContent()}

            <AdminDailySaleDetailModal
                show={showSaleModal}
                sale={selectedSale}
                onClose={handleCloseSaleModal}
            />
        </div>
    );
};

export default AdminDailySales;