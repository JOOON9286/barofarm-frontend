import React, { useState } from "react";
import axios from "axios";
import "../../styles/pages/Farmer/ChangePasswordModal.css";

function ChangePasswordModal({ isOpen, onClose }) {
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!currentPassword || !newPassword) {
            alert("모든 비밀번호를 입력해주세요.");
            return;
        }

        try {
            await axios.put(
                "/api/users/password",
                { currentPassword, newPassword },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("accessToken")}` // 여기 수정!
                    }
                }
            );

            alert("비밀번호가 성공적으로 변경되었어요!");
            setCurrentPassword("");
            setNewPassword("");
            onClose();
        } catch (err) {
            alert(`${err.response?.data || "에러가 발생했어요."}`);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3>비밀번호 변경</h3>
                <form onSubmit={handleSubmit}>
                    <label>
                        현재 비밀번호
                        <input
                            type="password"
                            placeholder="현재 비밀번호"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                        />
                    </label>
                    <label>
                        새로운 비밀번호
                        <input
                            type="password"
                            placeholder="새 비밀번호"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                        />
                    </label>
                    <div className="modal-actions">
                        <button type="submit" className="save-btn">변경하기</button>
                        <button type="button" className="cancel-btn" onClick={onClose}>취소</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ChangePasswordModal;
