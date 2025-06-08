"use client"

import { useState, useEffect } from "react"
import "../../../styles/components/User/MyPage/ Sidebar.css"

function Sidebar({ activeTab, setActiveTab }) {
    const [userInfo, setUserInfo] = useState({
        name: "",
        email: "",
    })

    // API 기본 URL
    const API_BASE_URL = "http://localhost:8080/api"

    // 인증 헤더 생성 함수
    const getAuthHeaders = () => {
        const token = localStorage.getItem("accessToken")
        return {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        }
    }

    // 사용자 기본 정보 가져오기 (사이드바에 표시할 용도)
    const fetchBasicUserInfo = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/users/me`, {
                method: "GET",
                headers: getAuthHeaders(),
            })

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`)
            }

            const data = await response.json()
            setUserInfo({
                name: data.name || "",
                email: data.email || "",
            })
        } catch (err) {
            console.error("사용자 기본 정보를 가져오는 중 오류 발생:", err)

            // 토큰에서 기본 정보 추출 (백업 방법)
            try {
                const token = localStorage.getItem("accessToken")
                if (token) {
                    const payload = JSON.parse(atob(token.split(".")[1]))
                    const userName =
                        localStorage.getItem("userName") || payload.name || payload.userName || payload.username || "사용자"

                    setUserInfo({
                        name: userName,
                        email: payload.sub || "",
                    })
                }
            } catch (tokenErr) {
                console.error("토큰에서 사용자 정보를 추출할 수 없습니다:", tokenErr)
            }
        }
    }

    useEffect(() => {
        fetchBasicUserInfo()
    }, [])

    return (
        <aside className="mypage-sidebar">
            <div className="user-summary">
                <div className="user-avatar">{userInfo.name ? userInfo.name.charAt(0).toUpperCase() : "U"}</div>
                <div className="user-info">
                    <h3>{userInfo.name}</h3>
                    <p>{userInfo.email}</p>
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

                <button className={`nav-item ${activeTab === "orders" ? "active" : ""}`} onClick={() => setActiveTab("orders")}>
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
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <path d="M16 10a4 4 0 0 1-8 0"></path>
                    </svg>
                    주문 내역
                </button>

                <button
                    className={`nav-item ${activeTab === "addresses" ? "active" : ""}`}
                    onClick={() => setActiveTab("addresses")}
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
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    배송지 관리
                </button>

                <button
                    className={`nav-item ${activeTab === "wishlist" ? "active" : ""}`}
                    onClick={() => setActiveTab("wishlist")}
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
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                    찜한 상품
                </button>

                {/* B2B 신청 내역 메뉴 */}
                <button
                    className={`nav-item ${activeTab === "b2b" ? "active" : ""}`}
                    onClick={() => setActiveTab("b2b")}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
                         stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 6h18M3 12h18M3 18h18"></path>
                    </svg>
                    B2B 신청 내역
                </button>

                <button className={`nav-item ${activeTab === "settings" ? "active" : ""}`} onClick={() => setActiveTab("settings")}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
                         stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="3"></circle>
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                    </svg>
                    계정 설정
                </button>

            </nav>
        </aside>
    )
}

export default Sidebar