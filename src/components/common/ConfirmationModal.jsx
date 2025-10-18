import React from 'react';
import '../../styles/components/common/ConfirmationModal.css';

const ConfirmationModal = ({ show, title, message, onConfirm, onCancel, confirmText, cancelText, confirmColor }) => {
    if (!show) {
        return null;
    }

    return (
        <div className="admin-confirm-modal-backdrop">
            <div className="admin-confirm-modal-content">
                <h3 className="admin-confirm-modal-title">{title}</h3>
                <p className="admin-confirm-modal-message">{message}</p>
                <div className="admin-confirm-modal-actions">
                    <button className="admin-confirm-modal-button cancel" onClick={onCancel}>{cancelText || "닫기"}</button>
                    <button className="admin-confirm-modal-button confirm" style={{ backgroundColor: confirmColor }} onClick={onConfirm}>{confirmText || "확인"}</button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmationModal;