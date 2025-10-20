import React from "react";
import "../../styles/components/admin/CSAnswerModal.css";

const CSAnswerModal = ({ inquiry, answer, setAnswer, onClose, onSave }) => {
    return (
        <div className="cs-answer-overlay" onClick={onClose}>
            <div className="cs-answer-content" onClick={(e) => e.stopPropagation()}>

                {/* 문의 요약 정보 */}
                <div className="cs-answer-info-box">
                    <div><strong>회원명:</strong> {inquiry.customerName}</div>
                    <div><strong>회원번호:</strong> {inquiry.memberId || inquiry.userId || inquiry.id || "정보없음"}</div>
                    <div><strong>문의 유형:</strong> {inquiry.inquiryType}</div>
                    <div><strong>문의 내용:</strong></div>
                    <p className="cs-answer-details">{inquiry.details}</p>
                </div>

                {/* 답변 입력 */}
                <textarea
                    className="cs-answer-textarea"
                    placeholder="답변 내용을 입력하세요."
                    value={answer || ""}
                    onChange={(e) => setAnswer(e.target.value)}
                />

                {/* 버튼 영역 */}
                <div className="cs-answer-actions">
                    <button className="cs-answer-cancel-btn" onClick={onClose}>취소</button>
                    <button className="cs-answer-save-btn" onClick={onSave}>답변 등록</button>
                </div>
            </div>
        </div>
    );
};

export default CSAnswerModal;