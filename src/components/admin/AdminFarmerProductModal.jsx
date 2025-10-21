import React, { useState } from "react";
import "../../styles/components/admin/AdminFarmerProductModal.css";

const AdminFarmerProductModal = ({ isOpen, onClose, farmerName, products }) => {
    const [activeStatus, setActiveStatus] = useState("전체");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    if (!isOpen) return null;

    const filteredProducts = products.filter((p) => {
        const matchStatus = activeStatus === "전체" || p.status === activeStatus;
        const matchDate =
            (!startDate || new Date(p.date) >= new Date(startDate)) &&
            (!endDate || new Date(p.date) <= new Date(endDate));
        return matchStatus && matchDate;
    });

    return (
        <div className="farmer-product-modal-overlay" onClick={onClose}>
            <div className="farmer-product-modal-container" onClick={(e) => e.stopPropagation()}>
                <h3 className="farmer-product-modal-title">{farmerName}님의 상품 목록</h3>

                {/* 필터 */}
                <div className="farmer-product-filter-bar">
                    <div className="farmer-product-status-chip-group">
                        {["전체", "판매중", "품절", "숨김"].map((status) => (
                            <div
                                key={status}
                                className={`farmer-product-status-chip ${
                                    activeStatus === status ? "selected" : ""
                                }`}
                                onClick={() => setActiveStatus(status)}
                            >
                                {status}
                            </div>
                        ))}
                    </div>

                    <div className="farmer-product-date-filter">
                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                        />
                        <span className="farmer-product-date-sep">~</span>
                        <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                        />
                    </div>
                </div>

                {/* 테이블 */}
                <table className="farmer-product-table">
                    <thead>
                    <tr>
                        <th>이미지</th>
                        <th>상품명</th>
                        <th>카테고리</th>
                        <th>가격</th>
                        <th>재고</th>
                        <th>상태</th>
                        <th>등록일</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredProducts.length === 0 ? (
                        <tr>
                            <td colSpan="7" className="farmer-product-no-data">
                                조건에 맞는 상품이 없습니다.
                            </td>
                        </tr>
                    ) : (
                        filteredProducts.map((p, i) => (
                            <tr key={i}>
                                <td>
                                    <img
                                        src={p.image}
                                        alt={p.name}
                                        className="farmer-product-thumb"
                                    />
                                </td>
                                <td>{p.name}</td>
                                <td>{p.category}</td>
                                <td>{p.price.toLocaleString()} 원</td>
                                <td>{p.stock}</td>
                                <td>
                                        <span
                                            className={`farmer-product-status-badge ${p.status}`}
                                        >
                                            {p.status}
                                        </span>
                                </td>
                                <td>{p.date}</td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>

                <div className="farmer-product-footer">
                    <button className="farmer-product-close-btn" onClick={onClose}>
                        닫기
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminFarmerProductModal;