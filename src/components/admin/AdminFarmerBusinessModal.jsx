import React from "react";
import "../../styles/components/admin/AdminFarmerBusinessModal.css";

const AdminFarmerBusinessModal = ({ isOpen, onClose, farmerName, businessImage }) => {
    if (!isOpen) return null;

    return (
        <div className="farmer-business-modal-overlay" onClick={onClose}>
            <div className="farmer-business-modal-container" onClick={(e) => e.stopPropagation()}>
                <h3 className="farmer-business-modal-title">
                    {farmerName}님의 사업자 등록증
                </h3>

                <div className="business-image-wrapper">
                    {businessImage ? (
                        <img
                            src={businessImage}
                            alt="사업자 등록증"
                            className="business-image"
                        />
                    ) : (
                        <p className="no-business-image">등록된 사업자 등록증이 없습니다.</p>
                    )}
                </div>

                <div className="farmer-business-footer">
                    <button className="farmer-business-close-btn" onClick={onClose}>
                        닫기
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminFarmerBusinessModal;