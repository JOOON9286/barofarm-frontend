import React from 'react';
// 1. CSS 경로 수정 (components 폴더 기준으로 styles 폴더 접근)
import '../../styles/components/admin/AdminOrderDetailModal.css';

const AdminOrderDetailModal = ({ show, order, onClose }) => {
    if (!show || !order) {
        return null;
    }

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div className="admin-order-modal-backdrop" onClick={handleBackdropClick}>
            <div className="admin-order-modal-content" onClick={e => e.stopPropagation()}>
                <h3 className="admin-order-modal-title">주문 상세</h3>

                <div className="admin-order-modal-details">
                    <div className="detail-row">
                        <span className="detail-label">주문 번호</span>
                        <span className="detail-value">{order.id}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">주문자</span>
                        <span className="detail-value">{order.user}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">농부</span>
                        <span className="detail-value">{order.farmer}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">주문일</span>
                        <span className="detail-value">{order.date}</span>
                    </div>
                    {/* 2. 주문 시간 필드 추가 */}
                    <div className="detail-row">
                        <span className="detail-label">주문 시간</span>
                        <span className="detail-value">{order.time}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">상태</span>
                        <span className="detail-value">{order.status}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">주소</span>
                        <span className="detail-value">{order.address}</span>
                    </div>
                </div>

                <button className="admin-order-modal-button" onClick={onClose} style={{backgroundColor: '#2b8a3e'}}>
                    확인
                </button>
            </div>
        </div>
    );
};

export default AdminOrderDetailModal;