import React, { useState, useEffect } from 'react';
import '../../styles/components/admin/AdminDailySales.css'; // 경로 확인!
import AdminDailySaleDetailModal from '../../components/admin/AdminDailySaleDetailModal.jsx';

// --- 가짜 데이터 (원본) ---
const allDailySalesData = [
    { id: 1001, time: "14:30", user: "김철수", farmer: "김농부", product: "유기농 상추 1kg", status: "배송완료", amount: 12000, date: "2025-10-20" },
    { id: 1002, time: "11:15", user: "이영희", farmer: "이농부", product: "무농약 블루베리 500g", status: "배송완료", amount: 25000, date: "2025-10-20" },
    { id: 1003, time: "09:05", user: "박지성", farmer: "박농부", product: "GAP 인증 사과 3kg", status: "배송완료", amount: 31000, date: "2025-10-18" },
    { id: 1004, time: "10:00", user: "최현우", farmer: "김농부", product: "제주 감귤 2kg", status: "배송중", amount: 18000, date: "2025-10-17" },
    { id: 1005, time: "16:20", user: "강민지", farmer: "최농부", product: "친환경 대파 1단", status: "주문완료", amount: 4500, date: "2025-10-19" },
    { id: 1006, time: "14:30", user: "김짱구", farmer: "김농부", product: "유기농 고추 2kg", status: "배송중", amount: 12000, date: "2025-10-22" },
    { id: 1007, time: "11:15", user: "이명진", farmer: "이농부", product: "무농약 블루베리 500g", status: "배송완료", amount: 25000, date: "2025-10-22" },
    { id: 1008, time: "09:05", user: "정수빈", farmer: "박농부", product: "GAP 인증 사과 3kg", status: "배송완료", amount: 31000, date: "2025-10-22" },
    { id: 1009, time: "10:00", user: "양의지", farmer: "김농부", product: "제주 감귤 2kg", status: "배송중", amount: 18000, date: "2025-10-20" },
    { id: 1010, time: "16:20", user: "김택연", farmer: "이농부", product: "친환경 대파 1단", status: "주문완료", amount: 4500, date: "2025-10-21" },
];
const allMonthlySalesData = [
    { id: 1, month: "2025-10", orders: 150, sales: 4500000, net: 4200000 },
    { id: 2, month: "2025-09", orders: 120, sales: 3800000, net: 3500000 },
    { id: 3, month: "2025-08", orders: 110, sales: 3600000, net: 3300000 },
    { id: 4, month: "2025-07", orders: 130, sales: 4100000, net: 3700000 },
    { id: 5, month: "2025-06", orders: 100, sales: 3200000, net: 2900000 },
    { id: 6, month: "2025-05", orders: 180, sales: 8600000, net: 8000000 },
    { id: 7, month: "2025-04", orders: 140, sales: 4200000, net: 4000000 },
    { id: 8, month: "2025-03", orders: 120, sales: 3800000, net: 3300000 },
    { id: 9, month: "2025-02", orders: 130, sales: 4100000, net: 3700000 },
    { id: 10, month: "2025-01", orders: 100, sales: 3200000, net: 2900000 },
];
const allYearlySalesData = [
    { id: 1, year: "2025", orders: 1200, sales: 45000000, net: 42000000 },
    { id: 2, year: "2024", orders: 1100, sales: 41000000, net: 38000000 },
    { id: 3, year: "2023", orders: 1000, sales: 39000000, net: 35000000 },
    { id: 1, year: "2022", orders: 1500, sales: 85000000, net: 82000000 },
    { id: 2, year: "2021", orders: 1400, sales: 76000000, net: 73000000 },
    { id: 3, year: "2020", orders: 1000, sales: 39000000, net: 35000000 },
];
// --- ---

const getTodayString = (type = 'date') => {
    const d = new Date();
    if (type === 'month') return d.toISOString().slice(0, 7); // 'YYYY-MM'
    if (type === 'year') return d.getFullYear().toString(); // 'YYYY'
    return d.toISOString().split('T')[0]; // 'YYYY-MM-DD'
};

const AdminDailySales = () => {
    const [activePeriodTab, setActivePeriodTab] = useState('daily');

    const [displayDate, setDisplayDate] = useState(getTodayString('date'));
    const [selectedDate, setSelectedDate] = useState(getTodayString('date'));
    const [displayDailyData, setDisplayDailyData] = useState([]);
    const [isShowingAllDaily, setIsShowingAllDaily] = useState(false);

    const [displayMonth, setDisplayMonth] = useState(getTodayString('month'));
    const [selectedMonth, setSelectedMonth] = useState(getTodayString('month'));
    const [displayMonthlyData, setDisplayMonthlyData] = useState([]);
    const [isShowingAllMonthly, setIsShowingAllMonthly] = useState(false);

    const [displayYear, setDisplayYear] = useState(getTodayString('year'));
    const [selectedYear, setSelectedYear] = useState(getTodayString('year'));
    const [displayYearlyData, setDisplayYearlyData] = useState([]);
    const [isShowingAllYearly, setIsShowingAllYearly] = useState(false);

    const [showSaleModal, setShowSaleModal] = useState(false);
    const [selectedSale, setSelectedSale] = useState(null);

    useEffect(() => {
        if (activePeriodTab === 'daily') {
            handleDailySearch();
        } else if (activePeriodTab === 'monthly') {
            handleMonthlySearch();
        } else if (activePeriodTab === 'yearly') {
            handleYearlySearch();
        }
    }, [activePeriodTab]);

    const handleDailySearch = () => {
        const filtered = allDailySalesData.filter(d => d.date === selectedDate);
        setDisplayDailyData(filtered);
        setDisplayDate(selectedDate);
        setIsShowingAllDaily(false);
    };
    const handleMonthlySearch = () => {
        const filtered = allMonthlySalesData.filter(d => d.month === selectedMonth);
        setDisplayMonthlyData(filtered);
        setDisplayMonth(selectedMonth);
        setIsShowingAllMonthly(false);
    };
    const handleYearlySearch = () => {
        const filtered = allYearlySalesData.filter(d => d.year === selectedYear);
        setDisplayYearlyData(filtered);
        setDisplayYear(selectedYear);
        setIsShowingAllYearly(false);
    };

    const handleToggleShowAllDaily = () => {
        if (isShowingAllDaily) {
            handleDailySearch();
        } else {
            setDisplayDailyData(allDailySalesData);
            setDisplayDate("전체");
            setIsShowingAllDaily(true);
        }
    };
    const handleToggleShowAllMonthly = () => {
        if (isShowingAllMonthly) {
            handleMonthlySearch();
        } else {
            setDisplayMonthlyData(allMonthlySalesData);
            setDisplayMonth("전체");
            setIsShowingAllMonthly(true);
        }
    };
    const handleToggleShowAllYearly = () => {
        if (isShowingAllYearly) {
            handleYearlySearch();
        } else {
            setDisplayYearlyData(allYearlySalesData);
            setDisplayYear("전체");
            setIsShowingAllYearly(true);
        }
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

    const toggleChip = (tabValue) => {
        setActivePeriodTab(tabValue);
    };

    const calculateDailyTotal = () => {
        return displayDailyData.reduce((sum, sale) => sum + sale.amount, 0);
    };
    const calculateMonthlyTotal = () => {
        return displayMonthlyData.reduce((totals, sale) => {
            totals.orders += sale.orders;
            totals.sales += sale.sales;
            totals.net += sale.net;
            return totals;
        }, { orders: 0, sales: 0, net: 0 });
    };
    const calculateYearlyTotal = () => {
        return displayYearlyData.reduce((totals, sale) => {
            totals.orders += sale.orders;
            totals.sales += sale.sales;
            totals.net += sale.net;
            return totals;
        }, { orders: 0, sales: 0, net: 0 });
    };

    const renderContent = () => {
        if (activePeriodTab === 'daily') {
            const totalAmount = calculateDailyTotal();
            return (
                <>
                    <div className="admin-list-search-bar date-picker-bar">
                        <label htmlFor="sales-date">날짜 선택:</label>
                        <input type="date" id="sales-date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} />
                        <button className="search-button" onClick={handleDailySearch}>조회</button>
                        <button
                            className={`show-all-button ${isShowingAllDaily ? 'active' : ''}`}
                            onClick={handleToggleShowAllDaily}
                        >
                            {isShowingAllDaily ? '선택 보기' : '전체 보기'}
                        </button>
                    </div>
                    <div className="sales-list-wrapper">
                        <h3 className="sales-list-title">{isShowingAllDaily ? "전체 일일 판매 리스트" : `${displayDate} 판매 리스트`}</h3>
                        <table className="member-table">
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
                                    <tr key={sale.id} onClick={() => handleRowClick(sale)}>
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
                                <tr><td colSpan="7" className="no-data">데이터가 없습니다.</td></tr>
                            )}
                            </tbody>
                            {displayDailyData.length > 0 && (
                                <tfoot>
                                <tr>
                                    <td colSpan="6" style={{textAlign: 'right', fontWeight: 'bold'}}>총 합계:</td>
                                    <td style={{fontWeight: 'bold'}}>{totalAmount.toLocaleString()} 원</td>
                                </tr>
                                </tfoot>
                            )}
                        </table>
                    </div>
                </>
            );
        }
        else if (activePeriodTab === 'monthly') {
            const totals = calculateMonthlyTotal();
            return (
                <>
                    <div className="admin-list-search-bar date-picker-bar">
                        <label htmlFor="sales-month">월 선택:</label>
                        <input type="month" id="sales-month" value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)} />
                        <button className="search-button" onClick={handleMonthlySearch}>조회</button>
                        <button
                            className={`show-all-button ${isShowingAllMonthly ? 'active' : ''}`}
                            onClick={handleToggleShowAllMonthly}
                        >
                            {isShowingAllMonthly ? '선택 보기' : '전체 보기'}
                        </button>
                    </div>
                    <div className="sales-list-wrapper">
                        <h3 className="sales-list-title">{isShowingAllMonthly ? "전체 월별 매출" : `${displayMonth} 월별 매출`}</h3>
                        <table className="member-table">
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
                                <tr><td colSpan="4" className="no-data">데이터가 없습니다.</td></tr>
                            )}
                            </tbody>
                            {displayMonthlyData.length > 0 && (
                                <tfoot>
                                <tr>
                                    <td style={{textAlign: 'right', fontWeight: 'bold'}}>총 합계:</td>
                                    <td style={{fontWeight: 'bold'}}>{totals.orders}건</td>
                                    <td style={{fontWeight: 'bold'}}>{totals.sales.toLocaleString()} 원</td>
                                    <td style={{fontWeight: 'bold'}}>{totals.net.toLocaleString()} 원</td>
                                </tr>
                                </tfoot>
                            )}
                        </table>
                    </div>
                </>
            );
        }
        else if (activePeriodTab === 'yearly') {
            const totals = calculateYearlyTotal();
            return (
                <>
                    <div className="admin-list-search-bar date-picker-bar">
                        <label htmlFor="sales-year">연도 선택:</label>
                        <input type="number" id="sales-year" placeholder="YYYY" min="2020" max="2099" step="1"
                               value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)} />
                        <button className="search-button" onClick={handleYearlySearch}>조회</button>
                        <button
                            className={`show-all-button ${isShowingAllYearly ? 'active' : ''}`}
                            onClick={handleToggleShowAllYearly}
                        >
                            {isShowingAllYearly ? '선택 보기' : '전체 보기'}
                        </button>
                    </div>
                    <div className="sales-list-wrapper">
                        <h3 className="sales-list-title">{isShowingAllYearly ? "전체 연별 매출" : `${displayYear}년 연별 매출`}</h3>
                        <table className="member-table">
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
                                <tr><td colSpan="4" className="no-data">데이터가 없습니다.</td></tr>
                            )}
                            </tbody>
                            {displayYearlyData.length > 0 && (
                                <tfoot>
                                <tr>
                                    <td style={{textAlign: 'right', fontWeight: 'bold'}}>총 합계:</td>
                                    <td style={{fontWeight: 'bold'}}>{totals.orders}건</td>
                                    <td style={{fontWeight: 'bold'}}>{totals.sales.toLocaleString()} 원</td>
                                    <td style={{fontWeight: 'bold'}}>{totals.net.toLocaleString()} 원</td>
                                </tr>
                                </tfoot>
                            )}
                        </table>
                    </div>
                </>
            );
        }
    };

    return (
        <div className="admin-member-list-container">
            <h2 className="admin-member-title">매출 현황</h2>
            <div className="chip-group-container new-chip-layout">
                <div className="chip-group">
                    {['daily', 'monthly', 'yearly'].map((tab) => (
                        <div
                            key={tab}
                            className={`chip ${activePeriodTab === tab ? "selected" : ""}`}
                            onClick={() => toggleChip(tab)}
                        >
                            {tab === 'daily' ? '일일 매출' : tab === 'monthly' ? '월별 매출' : '연별 매출'}
                        </div>
                    ))}
                </div>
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