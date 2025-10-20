import React from "react"
import "../../styles/components/admin/CSEditModal.css";

const CSEditModal = ({ editInquiry, setEditInquiry, onClose, onSave }) => (
    <div className="cs-modal-overlay" onClick={onClose}>
        <div className="cs-modal-content cs-edit-modal" onClick={(e) => e.stopPropagation()}>
            <h2 className="cs-modal-title">문의 수정</h2>

            {/*  회원 이름 */}
            <div className="cs-form-group">
                <input
                    type="text"
                    className="cs-form-input"
                    placeholder="회원 이름"
                    value={editInquiry.customerName || ""}
                    onChange={(e) => setEditInquiry({ ...editInquiry, customerName: e.target.value })}
                />
            </div>

            {/*  문의 내용 유지 */}
            <div className="cs-form-group">
                <textarea
                    className="cs-form-textarea"
                    placeholder="문의 내용"
                    value={editInquiry.details || ""}
                    onChange={(e) => setEditInquiry({ ...editInquiry, details: e.target.value })}
                />
            </div>

            {/* 문의 유형 유지 */}
            <div className="cs-form-group">
                <select
                    className="cs-form-select"
                    value={editInquiry.inquiryType || ""}
                    onChange={(e) => setEditInquiry({ ...editInquiry, inquiryType: e.target.value })}
                >
                    <option value="">문의 유형</option>
                    <option value="배송 문의">배송 문의</option>
                    <option value="상품 문의">상품 문의</option>
                    <option value="환불 문의">환불 문의</option>
                </select>
            </div>

            {/*  등록일 유지 */}
            <div className="cs-form-group">
                <input
                    type="date"
                    className="cs-form-input"
                    value={editInquiry.registrationDate || ""}
                    onChange={(e) => setEditInquiry({ ...editInquiry, registrationDate: e.target.value })}
                />
            </div>

            {/*  저장/닫기 버튼 */}
            <div className="cs-modal-actions">
                <button className="cs-btn-cancel" onClick={onClose}>닫기</button>
                <button className="cs-btn-save" onClick={onSave}>저장</button>
            </div>
        </div>
    </div>
)

export default CSEditModal