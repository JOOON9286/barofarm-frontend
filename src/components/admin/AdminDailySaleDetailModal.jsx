import React from 'react';
import '../../styles/components/admin/AdminDailySaleDetailModal.css';

const AdminDailySaleDetailModal = ({ show, sale, onClose }) => {
    if (!show || !sale) {
        return null;
    }

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div className="admin-sale-modal-backdrop" onClick={handleBackdropClick}>
            <div className="admin-sale-modal-content" onClick={e => e.stopPropagation()}>
                <h3 className="admin-sale-modal-title">매출 상세</h3>

                <div className="admin-sale-modal-details">
                    <div className="detail-row">
                        <span className="detail-label">주문 번호</span>
                        <span className="detail-value">{sale.id}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">주문 시간</span>
                        <span className="detail-value">{sale.time}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">주문자</span>
                        <span className="detail-value">{sale.user}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">농부</span>
                        <span className="detail-value">{sale.farmer}</span> {/* 농부 이름 추가 */}
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">상품명</span>
                        <span className="detail-value">{sale.product}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">상태</span>
                        <span className="detail-value">{sale.status}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">금액</span>
                        <span className="detail-value">{sale.amount.toLocaleString()} 원</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">주문일</span>
                        <span className="detail-value">{sale.date}</span>
                    </div>
                </div>

                <button className="admin-sale-modal-button" onClick={onClose} style={{backgroundColor: '#2b8a3e'}}>
                    확인
                </button>
            </div>
        </div>
    );
};

export default AdminDailySaleDetailModal;