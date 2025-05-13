import React from "react"
import "../../styles/pages/Farmer/ChangePasswordModal.css"

function ChangePasswordModal({ isOpen, onClose }) {
    if (!isOpen) return null

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3>비밀번호 변경</h3>
                <form>
                    <label>
                        현재 비밀번호
                        <input type="password" placeholder="현재 비밀번호" />
                    </label>
                    <label>
                        새로운 비밀번호
                        <input type="password" placeholder="새 비밀번호" />
                    </label>
                    <div className="modal-actions">
                        <button type="submit" className="save-btn">변경하기</button>
                        <button type="button" className="cancel-btn" onClick={onClose}>취소</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ChangePasswordModal