"use client"

import { useState, useEffect } from "react"
import LoadingSpinner from "../../common/LoadingSpinner"
import ErrorMessage from "../../common/ErrorMessage"
import ChangePasswordModal from "./ChangePasswordModal"
import "../../../styles/components/User/MyPage/ProfileSection.css"

function ProfileSection() {
    const [userInfo, setUserInfo] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
        createdAt: "",
    })
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false)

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

    // 사용자 정보 가져오기
    const fetchUserInfo = async () => {
        try {
            setLoading(true)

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
                phone: data.phone || "",
                address: data.address || "",
                createdAt: data.createdAt ? new Date(data.createdAt).toLocaleDateString() : "",
            })

            setError(null)
        } catch (err) {
            console.error("사용자 정보를 가져오는 중 오류 발생:", err)
            setError(err.message)

            // 토큰에서 기본 정보 추출 (백업 방법)
            try {
                const token = localStorage.getItem("accessToken")
                if (token) {
                    const payload = JSON.parse(atob(token.split(".")[1]))
                    const userName =
                        localStorage.getItem("userName") || payload.name || payload.userName || payload.username || "사용자"

                    setUserInfo((prev) => ({
                        ...prev,
                        name: userName,
                        email: payload.sub || prev.email,
                    }))
                }
            } catch (tokenErr) {
                console.error("토큰에서 사용자 정보를 추출할 수 없습니다:", tokenErr)
            }
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchUserInfo()
    }, [])

    return (
        <div className="profile-section">
            <h2>내 정보</h2>
            {loading ? (
                <LoadingSpinner />
            ) : error ? (
                <ErrorMessage message={`사용자 정보를 불러올 수 없습니다: ${error}`} onRetry={fetchUserInfo} />
            ) : (
                <div className="profile-card">
                    <div className="profile-info">
                        <div className="info-row">
                            <div className="info-label">이름</div>
                            <div className="info-value">{userInfo.name}</div>
                        </div>
                        <div className="info-row">
                            <div className="info-label">이메일</div>
                            <div className="info-value">{userInfo.email}</div>
                        </div>
                        <div className="info-row">
                            <div className="info-label">전화번호</div>
                            <div className="info-value">{userInfo.phone}</div>
                        </div>
                        <div className="info-row">
                            <div className="info-label">주소</div>
                            <div className="info-value">{userInfo.address}</div>
                        </div>
                        <div className="info-row">
                            <div className="info-label">가입일</div>
                            <div className="info-value">{userInfo.createdAt}</div>
                        </div>
                    </div>
                    <div className="profile-actions">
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
            )}

            <ChangePasswordModal isOpen={isPasswordModalOpen} onClose={() => setIsPasswordModalOpen(false)} />
        </div>
    )
}

export default ProfileSection
