import React from "react"
import "../../styles/components/admin/CSDetailModal.css";

const CSDetailModal = ({ inquiry, onClose, onEdit }) => {

    const handleEditClick = () => {
        if (typeof onEdit === "function") {
            onEdit(inquiry)
        } else {
            console.warn("onEdit 함수가 전달되지 않았습니다.")
        }
    }

    return (
        <div className="cs-modal-overlay" onClick={onClose}>
            <div className="cs-modal-content cs-detail-modal" onClick={(e) => e.stopPropagation()}>
                <h2 className="cs-modal-title">문의 상세</h2>

                <div className="cs-detail-body">
                    <p><strong>회원:</strong> {inquiry.customerName}</p>
                    <p><strong>유형:</strong> {inquiry.inquiryType}</p>
                    <p><strong>연락처:</strong> {inquiry.phone}</p>
                    <p><strong>등록일:</strong> {inquiry.registrationDate}</p>
                    <p><strong>내용:</strong><br />{inquiry.details}</p>
                    {inquiry.memo && <p><strong>메모:</strong> {inquiry.memo}</p>}
                </div>

                <div className="cs-modal-actions">
                    <button className="cs-btn-edit" onClick={handleEditClick}>수정</button>
                    <button className="cs-btn-cancel" onClick={onClose}>닫기</button>


                </div>
            </div>
        </div>
    )
}

export default CSDetailModal