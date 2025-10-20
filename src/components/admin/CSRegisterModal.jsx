import React from "react"
import "../../styles/components/admin/CSRegisterModal.css"

const CSRegisterModal = ({ newInquiry, setNewInquiry, onClose, onSave }) => (
    <div className="cs-modal-overlay" onClick={onClose}>
        <div className="cs-modal-content cs-register-modal" onClick={(e) => e.stopPropagation()}>
            <h2 className="cs-modal-title">문의 등록</h2>


            {/* 회원 이름 입력 */}
            <div className="cs-form-group">
                <input
                    type="text"
                    className="cs-form-input"
                    placeholder="회원 이름"
                    value={newInquiry.customerName || ""}
                    onChange={(e) => setNewInquiry({ ...newInquiry, customerName: e.target.value })}
                />
            </div>

            {/* 회원 번호 입력 */}
            <div className="cs-form-group">
                <input
                    type="text"
                    className="cs-form-input"
                    placeholder="회원 번호"
                    value={newInquiry.customerId || ""}
                    onChange={(e) => setNewInquiry({ ...newInquiry, customerId: e.target.value })}
                />
            </div>

            {/*  문의 내용 */}
            <div className="cs-form-group">
                <textarea
                    className="cs-form-textarea"
                    placeholder="문의 내용"
                    value={newInquiry.inquiryDetails || ""}
                    onChange={(e) => setNewInquiry({ ...newInquiry, inquiryDetails: e.target.value })}
                />
            </div>

            {/*  문의 유형 */}
            <div className="cs-form-group">
                <select
                    className="cs-form-select"
                    value={newInquiry.inquiryContent || ""}
                    onChange={(e) => setNewInquiry({...newInquiry, inquiryContent: e.target.value})}
                >
                    <option value="">문의 유형</option>
                    <option value="배송 문의">배송 문의</option>
                    <option value="상품 문의">상품 문의</option>
                    <option value="환불 문의">환불 문의</option>
                    <option value="기타 문의">기타 문의</option>
                </select>
            </div>

            {/*  등록일 */}
            <div className="cs-form-group">
                <input
                    type="date"
                    className="cs-form-input"
                    value={newInquiry.registrationDate || ""}
                    onChange={(e) => setNewInquiry({ ...newInquiry, registrationDate: e.target.value })}
                />
            </div>

            <div className="cs-modal-actions">
                <button className="cs-btn-cancel" onClick={onClose}>닫기</button>
                <button className="cs-btn-save" onClick={onSave}>등록</button>
            </div>
        </div>
    </div>
)

export default CSRegisterModal