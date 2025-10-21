import React, { useState } from "react";
import "../../styles/components/admin/AdminFarmerSalesModal.css";
import { MdBarChart } from "react-icons/md";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

const AdminFarmerSalesModal = ({ isOpen, onClose, farmerName, sales }) => {
    const [activeStatus, setActiveStatus] = useState("전체");
    const [activeView, setActiveView] = useState("전체보기");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    if (!isOpen) return null;

    //  필터
    const filteredSales = sales.filter((s) => {
        const matchStatus = activeStatus === "전체" || s.status === activeStatus;
        const matchDate =
            (!startDate || new Date(s.date) >= new Date(startDate)) &&
            (!endDate || new Date(s.date) <= new Date(endDate));
        return matchStatus && matchDate;
    });

    //  그룹화
    const groupBy = (array, keyFn) =>
        array.reduce((acc, item) => {
            const key = keyFn(item);
            if (!acc[key]) acc[key] = [];
            acc[key].push(item);
            return acc;
        }, {});

    //  요약 데이터
    let groupedSales = {};
    if (activeView === "일별") groupedSales = groupBy(filteredSales, (s) => s.date);
    else if (activeView === "월별") groupedSales = groupBy(filteredSales, (s) => s.date.slice(0, 7));
    else if (activeView === "연별") groupedSales = groupBy(filteredSales, (s) => s.date.slice(0, 4));

    const summaryRows = Object.entries(groupedSales).map(([period, items]) => {
        const totalQty = items.reduce((sum, i) => sum + i.qty, 0);
        const totalSales = items.reduce((sum, i) => sum + i.total, 0);
        return { period, totalQty, totalSales };
    });

    //  그래프 데이터
    let chartData =
        ["일별", "월별", "연별"].includes(activeView)
            ? summaryRows.map((r) => ({
                name: r.period,
                매출액: r.totalSales,
            }))
            : [];

    // 데이터 1건일 경우 더미 추가
    if (chartData.length === 1) {
        const base = chartData[0].name;
        let prev;
        if (activeView === "월별") {
            const current = new Date(base + "-01");
            const prevMonth = new Date(current.setMonth(current.getMonth() - 1));
            prev = `${prevMonth.getFullYear()}-${String(prevMonth.getMonth() + 1).padStart(2, "0")}`;
        } else if (activeView === "연별") {
            prev = `${parseInt(base) - 1}`;
        } else {
            const current = new Date(base);
            current.setDate(current.getDate() - 1);
            prev = current.toISOString().slice(0, 10);
        }
        chartData.unshift({
            name: prev,
            매출액: Math.floor(chartData[0].매출액 * 0.8),
        });
    }

    //  X축 데이터 많을 때 스크롤 처리용 width 계산
    const chartWidth = chartData.length > 12 ? chartData.length * 70 : "100%";

    return (
        <div className="farmer-sales-modal-overlay" onClick={onClose}>
            <div className="farmer-sales-modal-container" onClick={(e) => e.stopPropagation()}>
                <h3 className="farmer-sales-modal-title">{farmerName}님의 매출 내역</h3>

                {/* 보기 모드 */}
                <div className="sales-view-chip-group">
                    {["전체보기", "일별", "월별", "연별"].map((view) => (
                        <div
                            key={view}
                            className={`sales-view-chip ${activeView === view ? "selected" : ""}`}
                            onClick={() => setActiveView(view)}
                        >
                            {view}
                        </div>
                    ))}
                </div>

                {/* 필터 */}
                <div className="farmer-sales-filter-bar">
                    <div className="farmer-sales-chip-group">
                        {["전체", "입금대기", "입금완료", "배송중", "배송완료"].map((status) => (
                            <div
                                key={status}
                                className={`farmer-sales-chip ${
                                    activeStatus === status ? "selected" : ""
                                }`}
                                onClick={() => setActiveStatus(status)}
                            >
                                {status}
                            </div>
                        ))}
                    </div>

                    <div className="farmer-sales-date-filter">
                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                        />
                        <span className="farmer-sales-date-sep">~</span>
                        <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                        />
                    </div>
                </div>

                {/*  전체보기  */}
                {activeView === "전체보기" && (
                    <table className="farmer-sales-table">
                        <thead>
                        <tr>
                            <th>날짜</th>
                            <th>상품명</th>
                            <th>판매수량</th>
                            <th>판매금액</th>
                            <th>배송상태</th>
                            <th>구매자</th>
                        </tr>
                        </thead>
                        <tbody>
                        {filteredSales.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="farmer-sales-no-data">
                                    데이터 없음
                                </td>
                            </tr>
                        ) : (
                            filteredSales.map((s, i) => (
                                <tr key={i}>
                                    <td>{s.date}</td>
                                    <td>{s.product}</td>
                                    <td>{s.qty}</td>
                                    <td>{s.total.toLocaleString()} 원</td>
                                    <td>{s.status}</td>
                                    <td>{s.customer}</td>
                                </tr>
                            ))
                        )}
                        </tbody>
                    </table>
                )}


                {["일별", "월별", "연별"].includes(activeView) && (
                    <>

                        {chartData.length > 0 && (
                            <div className="sales-chart-section">
                                <div className="sales-chart-header">
                                    <h4 className="sales-chart-title">
                                        <MdBarChart className="chart-icon" />
                                        {activeView} 매출 추이
                                    </h4>
                                    <div className="sales-chart-summary">
                                        <span>
                                            총 판매수량:{" "}
                                            <strong>{summaryRows.reduce((s, r) => s + r.totalQty, 0)}</strong>
                                        </span>
                                        <span className="divider">|</span>
                                        <span>
                                            총 매출액:{" "}
                                            <strong>
                                                {summaryRows.reduce((s, r) => s + r.totalSales, 0).toLocaleString()}원
                                            </strong>
                                        </span>
                                    </div>
                                </div>

                                <div style={{ width: "100%", overflowX: chartData.length > 12 ? "auto" : "hidden" }}>
                                    <div style={{ width: chartWidth, height: 300 }}>
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                                <XAxis
                                                    dataKey="name"
                                                    tick={{ fill: "#444", fontSize: 12 }}
                                                    interval={0}
                                                    angle={chartData.length > 10 ? -30 : 0}
                                                    textAnchor={chartData.length > 10 ? "end" : "middle"}
                                                />
                                                <YAxis tick={{ fill: "#444", fontSize: 12 }} />
                                                <Tooltip
                                                    formatter={(v) => `${v.toLocaleString()}원`}
                                                    contentStyle={{
                                                        background: "#fff",
                                                        border: "1px solid #ddd",
                                                        borderRadius: "8px",
                                                        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                                                        fontSize: "13px",
                                                        padding: "8px 12px",
                                                    }}
                                                />
                                                <Bar
                                                    dataKey="매출액"
                                                    fill="#5dbb82"
                                                    radius={[6, 6, 0, 0]}
                                                    barSize={40}
                                                />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/*  표*/}
                        <table className="farmer-sales-table" style={{ marginTop: "24px" }}>
                            <thead>
                            <tr>
                                <th>{activeView}</th>
                                <th>총 판매수량</th>
                                <th>총 매출액</th>
                            </tr>
                            </thead>
                            <tbody>
                            {summaryRows.length === 0 ? (
                                <tr>
                                    <td colSpan="3" className="farmer-sales-no-data">데이터 없음</td>
                                </tr>
                            ) : (
                                summaryRows.map((r, i) => (
                                    <tr key={i}>
                                        <td>{r.period}</td>
                                        <td>{r.totalQty}</td>
                                        <td>{r.totalSales.toLocaleString()} 원</td>
                                    </tr>
                                ))
                            )}
                            </tbody>
                        </table>
                    </>
                )}

                <div className="farmer-sales-footer">
                    <button className="farmer-sales-close-btn" onClick={onClose}>닫기</button>
                </div>
            </div>
        </div>
    );
};

export default AdminFarmerSalesModal;