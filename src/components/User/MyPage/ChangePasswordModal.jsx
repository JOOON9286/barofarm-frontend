"use client"

import { useState, useEffect, useRef } from "react"
import "../../../styles/components/User/MyPage/ChangePasswordModal.css"

function ChangePasswordModal({ isOpen, onClose }) {
    const [currentPassword, setCurrentPassword] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const [isActive, setIsActive] = useState(false)
    const modalRef = useRef(null)

    // 모달 열기/닫기 애니메이션 처리
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden" // 배경 스크롤 방지
            setTimeout(() => setIsActive(true), 10)
        } else {
            setIsActive(false)
            const timer = setTimeout(() => {
                document.body.style.overflow = ""
            }, 300)
            return () => clearTimeout(timer)
        }
    }, [isOpen])

    // 모달 외부 클릭 시 닫기
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (modalRef.current && !modalRef.current.contains(event.target) && isActive) {
                handleClose()
            }
        }

        document.addEventListener("mousedown", handleClickOutside)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [isActive])

    // ESC 키 누를 때 모달 닫기
    useEffect(() => {
        const handleEscKey = (event) => {
            if (event.key === "Escape" && isActive) {
                handleClose()
            }
        }

        document.addEventListener("keydown", handleEscKey)
        return () => {
            document.removeEventListener("keydown", handleEscKey)
        }
    }, [isActive])

    const handleClose = () => {
        setIsActive(false)
        setTimeout(() => {
            onClose()
            // 모달이 닫힐 때 상태 초기화
            setCurrentPassword("")
            setNewPassword("")
            setConfirmPassword("")
            setError("")
        }, 300)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")

        // 기본 유효성 검사
        if (!currentPassword || !newPassword || !confirmPassword) {
            setError("모든 필드를 입력해주세요.")
            return
        }

        if (newPassword !== confirmPassword) {
            setError("새 비밀번호와 확인 비밀번호가 일치하지 않습니다.")
            return
        }

        if (newPassword.length < 4) {
            setError("비밀번호는 4자리 이상이어야 합니다.")
            return
        }

        try {
            setLoading(true)
            const response = await fetch("http://localhost:8080/api/users/password", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
                },
                body: JSON.stringify({
                    currentPassword,
                    newPassword,
                }),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.message || "비밀번호 변경에 실패했습니다.")
            }

            // 성공 시 처리
            alert("비밀번호가 성공적으로 변경되었습니다.")
            handleClose()
        } catch (err) {
            setError(err.message || "비밀번호 변경 중 오류가 발생했습니다.")
        } finally {
            setLoading(false)
        }
    }

    if (!isOpen) return null

    return (
        <div className={`password-modal-overlay ${isActive ? "active" : ""}`}>
            <div className="password-modal-content" ref={modalRef}>
                <h3>비밀번호 변경</h3>
                {error && <div className="password-modal-error">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="password-modal-field">
                        <label htmlFor="currentPassword">현재 비밀번호</label>
                        <input
                            id="currentPassword"
                            type="password"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            placeholder="현재 비밀번호를 입력하세요"
                            disabled={loading}
                            autoFocus
                        />
                    </div>
                    <div className="password-modal-field">
                        <label htmlFor="newPassword">새 비밀번호</label>
                        <input
                            id="newPassword"
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="새 비밀번호를 입력하세요 (4자리 이상)"
                            disabled={loading}
                        />
                    </div>
                    <div className="password-modal-field">
                        <label htmlFor="confirmPassword">새 비밀번호 확인</label>
                        <input
                            id="confirmPassword"
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="새 비밀번호를 다시 입력하세요"
                            disabled={loading}
                        />
                    </div>
                    <div className="password-modal-actions">
                        <button type="button" className="password-modal-cancel" onClick={handleClose} disabled={loading}>
                            취소
                        </button>
                        <button type="submit" className={`password-modal-submit ${loading ? "loading" : ""}`} disabled={loading}>
                            {loading ? "" : "변경하기"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ChangePasswordModal
