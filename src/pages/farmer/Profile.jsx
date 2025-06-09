"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import Header from "../../components/layout/Header"
import Footer from "../../components/layout/Footer"
import ChangePasswordModal from "../../components/User/MyPage/ChangePasswordModal"
import EditProfileModal from "./EditProfileModal"
import "../../App.css"
import "../../styles/pages/User/MyPage.css"
import "../../styles/components/User/MyPage/ProfileSection.css"
import "../../styles/components/User/MyPage/SettingsSection.css"
import "../../styles/components/User/MyPage/ Sidebar.css"

function FarmerProfile() {
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false)
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)
    const [activeTab, setActiveTab] = useState("profile")
    const [farmerInfo, setFarmerInfo] = useState({
        name: "",
        email: "",
        phone: "",
        description: "",
    })

    useEffect(() => {
        const token = localStorage.getItem("accessToken")

        axios
            .get("http://localhost:8080/api/users/me", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then((res) => {
                console.log("농부 정보 응답 데이터:", res.data)
                setFarmerInfo(res.data)
            })
            .catch((err) => {
                console.error("유저 정보 불러오기 실패:", err)
                console.error("에러 상세:", err.response?.data)
            })
    }, [])

    const handleProfileUpdate = (newDescription) => {
        setFarmerInfo((prev) => ({
            ...prev,
            description: newDescription,
        }))
    }

    return (
        <div className="App">
            <Header />
            <main className="mypage-container">
                <div className="mypage-header">
                    <h1>농부 마이페이지</h1>
                    <p>안녕하세요! 농부님의 정보와 계정 설정을 확인하세요.</p>
                </div>

                <div className="mypage-content">
                    {/* 사이드바 */}
                    <aside className="mypage-sidebar">
                        <div className="user-summary">
                            <div className="user-avatar">{farmerInfo.name ? farmerInfo.name.charAt(0).toUpperCase() : "F"}</div>
                            <div className="user-info">
                                <h3>{farmerInfo.name}</h3>
                                <p>{farmerInfo.email}</p>
                            </div>
                        </div>

                        <nav className="mypage-nav">
                            <button
                                className={`nav-item ${activeTab === "profile" ? "active" : ""}`}
                                onClick={() => setActiveTab("profile")}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="12" cy="7" r="4"></circle>
                                </svg>
                                내 정보
                            </button>

                            <button
                                className={`nav-item ${activeTab === "settings" ? "active" : ""}`}
                                onClick={() => setActiveTab("settings")}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <circle cx="12" cy="12" r="3"></circle>
                                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                                </svg>
                                계정 설정
                            </button>
                        </nav>
                    </aside>

                    {/* 메인 콘텐츠 */}
                    <div className="mypage-main">
                        {activeTab === "profile" && (
                            <div className="profile-section">
                                <h2>내 정보</h2>
                                <div className="profile-card">
                                    <div className="profile-info">
                                        <div className="info-row">
                                            <div className="info-label">이름</div>
                                            <div className="info-value">{farmerInfo.name}</div>
                                        </div>
                                        <div className="info-row">
                                            <div className="info-label">이메일</div>
                                            <div className="info-value">{farmerInfo.email}</div>
                                        </div>
                                        <div className="info-row">
                                            <div className="info-label">전화번호</div>
                                            <div className="info-value">{farmerInfo.phone}</div>
                                        </div>
                                        <div className="info-row">
                                            <div className="info-label">설명</div>
                                            <div className="info-value">{farmerInfo.description || "설명이 없습니다."}</div>
                                        </div>
                                    </div>
                                    <div className="profile-actions">
                                        <button className="change-password-button" onClick={() => setIsProfileModalOpen(true)}>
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
                                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                            </svg>
                                            개인정보 변경
                                        </button>
                                        <button className="change-password-button" onClick={() => setIsPasswordModalOpen(true)}>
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
                                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                                            </svg>
                                            비밀번호 변경
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "settings" && (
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
                            </div>
                        )}
                    </div>
                </div>
            </main>
            <ChangePasswordModal isOpen={isPasswordModalOpen} onClose={() => setIsPasswordModalOpen(false)} />
            <EditProfileModal
                isOpen={isProfileModalOpen}
                onClose={() => setIsProfileModalOpen(false)}
                currentDescription={farmerInfo.description}
                onUpdate={handleProfileUpdate}
            />
            <Footer />
        </div>
    )
}

export default FarmerProfile
