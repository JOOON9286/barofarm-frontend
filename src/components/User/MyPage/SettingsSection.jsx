"use client"

import { useState } from "react"
import ChangePasswordModal from "./ChangePasswordModal"
import "../../../styles/components/User/MyPage/SettingsSection.css"

function SettingsSection() {
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false)

    return (
        <div className="settings-section">
            <h2>계정 설정</h2>
            <div className="settings-card">
                <div className="settings-group">
                    <h3>알림 설정</h3>
                    <div className="settings-option">
                        <label className="toggle-switch">
                            <input type="checkbox" defaultChecked />
                            <span className="toggle-slider"></span>
                        </label>
                        <div className="settings-text">
                            <div className="settings-title">이메일 알림</div>
                            <div className="settings-description">주문 확인, 배송 알림 등의 이메일을 받습니다.</div>
                        </div>
                    </div>
                    <div className="settings-option">
                        <label className="toggle-switch">
                            <input type="checkbox" defaultChecked />
                            <span className="toggle-slider"></span>
                        </label>
                        <div className="settings-text">
                            <div className="settings-title">SMS 알림</div>
                            <div className="settings-description">주문 확인, 배송 알림 등의 문자를 받습니다.</div>
                        </div>
                    </div>
                    <div className="settings-option">
                        <label className="toggle-switch">
                            <input type="checkbox" defaultChecked />
                            <span className="toggle-slider"></span>
                        </label>
                        <div className="settings-text">
                            <div className="settings-title">마케팅 정보 수신</div>
                            <div className="settings-description">프로모션, 할인 정보 등의 마케팅 정보를 받습니다.</div>
                        </div>
                    </div>
                </div>

                <div className="settings-group">
                    <h3>계정 관리</h3>
                    <button className="settings-button danger">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                        회원 탈퇴
                    </button>
                </div>
            </div>

            <ChangePasswordModal isOpen={isPasswordModalOpen} onClose={() => setIsPasswordModalOpen(false)} />
        </div>
    )
}

export default SettingsSection
