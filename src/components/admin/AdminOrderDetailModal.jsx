import React from 'react';
// 1. 새 CSS 파일 import
import '../../styles/components/admin/AdminOrderDetailModal.css';

const AdminOrderDetailModal = ({ show, order, onClose }) => {
    // show가 false거나 order 데이터가 없으면 아무것도 렌더링하지 않음
    if (!show || !order) {
        return null;
    }

    // 모달 뒷배경 클릭 시 닫기
    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div className="admin-order-modal-backdrop" onClick={handleBackdropClick}>
            {/* 모달 컨텐츠 클릭 시 이벤트 전파 방지 */}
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
                        <span className="detail-label">주문일</span>
                        <span className="detail-value">{order.date}</span>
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

                <button className="admin-order-modal-button" onClick={onClose}>
                    확인
                </button>
            </div>
        </div>
    );
};

export default AdminOrderDetailModal;