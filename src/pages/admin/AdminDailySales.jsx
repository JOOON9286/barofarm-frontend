import React, { useState } from 'react';
import '../../styles/pages/admin/AdminDailySales.css';

// 하드코딩된 일별 판매 데이터
const dailySalesData = [
    { id: 1001, time: "14:30", user: "김철수", product: "유기농 상추 1kg", status: "배송완료", amount: 12000 },
    { id: 1002, time: "11:15", user: "이영희", product: "무농약 블루베리 500g", status: "배송완료", amount: 25000 },
    { id: 1003, time: "09:05", user: "박지성", product: "GAP 인증 사과 3kg", status: "배송완료", amount: 31000 },
];

// 오늘 날짜를 YYYY-MM-DD 형식으로 반환하는 함수
const getTodayString = () => {
    return new Date().toISOString().split('T')[0];
};

const AdminDailySales = () => {
    // selectedDate: input에 표시되는 날짜
    const [selectedDate, setSelectedDate] = useState(getTodayString());
    // displayDate: '조회' 버튼을 눌렀을 때 확정되어 리스트 제목에 표시될 날짜
    const [displayDate, setDisplayDate] = useState(getTodayString());

    // '조회' 버튼 클릭 핸들러
    const handleSearch = () => {
        // 선택된 날짜로 displayDate를 업데이트
        setDisplayDate(selectedDate);
        // (나중에 백엔드 연동 시: 여기서 selectedDate로 API를 호출합니다)
        alert(`${selectedDate}의 매출 데이터를 조회합니다.`);
    };

    return (
        <div className="daily-sales-container">
            <h2 className="daily-sales-title">매출 현황 (일별 리스트)</h2>

            {/* 날짜 선택 바 */}
            <div className="date-picker-bar">
                <label htmlFor="sales-date">날짜 선택:</label>
                <input
                    type="date"
                    id="sales-date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                />
                <button className="search-button" onClick={handleSearch}>조회</button>
            </div>

            {/* 선택한 날짜의 판매 리스트 */}
            <div className="sales-list-container">
                {/* 제목(h3)이 displayDate 상태를 사용 */}
                <h3 className="sales-list-title">{displayDate} 판매 리스트</h3>
                <table className="sales-list-table">
                    <thead>
                    <tr>
                        <th>주문번호</th>
                        <th>주문시간</th>
                        <th>주문자</th>
                        <th>상품명</th>
                        <th>상태</th>
                        <th>금액</th>
                    </tr>
                    </thead>
                    <tbody>
                    {dailySalesData.map(sale => (
                        <tr key={sale.id}>
                            <td>{sale.id}</td>
                            <td>{sale.time}</td>
                            <td>{sale.user}</td>
                            <td>{sale.product}</td>
                            <td>{sale.status}</td>
                            <td>{sale.amount.toLocaleString()} 원</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminDailySales;