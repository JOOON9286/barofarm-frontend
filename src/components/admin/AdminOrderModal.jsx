import React, { useState } from "react";
import "../../styles/components/admin/AdminOrderModal.css";

const AdminOrderModal = ({ isOpen, onClose, orders = [] }) => {
    const [filterStatus, setFilterStatus] = useState("전체");
    const [searchQuery, setSearchQuery] = useState("");

    if (!isOpen) return null;

    const formatPrice = (price) => (price ? price.toLocaleString("ko-KR") : "0");

    // 검색 + 상태 필터 둘 다 적용
    const filteredOrders = orders.filter((order) => {
        const matchStatus = filterStatus === "전체" || order.status === filterStatus;
        const matchSearch =
            order.farmerName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.farmName?.toLowerCase().includes(searchQuery.toLowerCase());

        return matchStatus && matchSearch;
    });

    return (
        <div className="modal-overlay">
            <div className="modal-container">
                <h3 className="modal-title">주문 내역</h3>

                {/* 검색창 - 칩 위에 배치 */}
                <div className="modal-search-box">
                    <input
                        type="text"
                        placeholder="농부 / 농장 검색"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                {/* 배송 상태 칩 */}
                <div className="status-chip-group">
                    {["전체", "배송전", "배송중", "배송완료"].map((status) => (
                        <div
                            key={status}
                            className={`status-chip ${filterStatus === status ? "selected" : ""}`}
                            onClick={() => setFilterStatus(status)}
                        >
                            {status}
                        </div>
                    ))}
                </div>

                <table className="order-table">
                    <thead>
                    <tr>
                        <th>주문일시</th>
                        <th>농부</th>
                        <th>농장명</th>
                        <th>상품명</th>
                        <th>수량</th>
                        <th>결제금액</th>
                        <th>배송상태</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredOrders.length === 0 ? (
                        <tr>
                            <td colSpan="7" className="no-data">주문 내역이 없습니다.</td>
                        </tr>
                    ) : (
                        filteredOrders.map((order, idx) => (
                            <tr key={idx}>
                                <td>{order.date}</td>
                                <td>{order.farmerName}</td>
                                <td>{order.farmName}</td>
                                <td>{order.product}</td>
                                <td>{order.qty}</td>
                                <td>{formatPrice(order.price)}</td>
                                <td>
                                        <span className={`status-badge ${order.status}`}>
                                            {order.status}
                                        </span>
                                </td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>

                <div className="modal-footer">
                    <button className="close-btn" onClick={onClose}>닫기</button>
                </div>
            </div>
        </div>
    );
};

export default AdminOrderModal;