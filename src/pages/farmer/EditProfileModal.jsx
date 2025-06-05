"use client"

import { useState, useEffect, useRef } from "react"
import "../../styles/components/User/MyPage/ChangePasswordModal.css"

function EditProfileModal({ isOpen, onClose, currentDescription, onUpdate }) {
    const [description, setDescription] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const [isActive, setIsActive] = useState(false)
    const modalRef = useRef(null)

    // 모달이 열릴 때 현재 설명으로 초기화
    useEffect(() => {
        if (isOpen) {
            setDescription(currentDescription || "")
        }
    }, [isOpen, currentDescription])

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
            setDescription("")
            setError("")
        }, 300)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")

        try {
            setLoading(true)
            const response = await fetch("http://localhost:8080/api/users/me/description", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
                },
                body: JSON.stringify({
                    description: description,
                }),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.message || "개인정보 수정에 실패했습니다.")
            }

            // 성공 시 처리
            alert("개인정보가 성공적으로 수정되었습니다.")
            onUpdate(description) // 부모 컴포넌트에 업데이트된 정보 전달
            handleClose()
        } catch (err) {
            setError(err.message || "개인정보 수정 중 오류가 발생했습니다.")
        } finally {
            setLoading(false)
        }
    }

    if (!isOpen) return null

    return (
        <div className={`password-modal-overlay ${isActive ? "active" : ""}`}>
            <div className="password-modal-content" ref={modalRef}>
                <h3>개인정보 수정</h3>
                {error && <div className="password-modal-error">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="password-modal-field">
                        <label htmlFor="description">설명</label>
                        <textarea
                            id="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="자신을 소개하는 설명을 입력하세요"
                            disabled={loading}
                            autoFocus
                            rows={4}
                            style={{
                                width: "100%",
                                padding: "12px 16px",
                                border: "1px solid #d9d9d9",
                                borderRadius: "8px",
                                fontSize: "1rem",
                                transition: "all 0.3s",
                                backgroundColor: "#f9f9f9",
                                resize: "vertical",
                                minHeight: "100px",
                            }}
                        />
                    </div>
                    <div className="password-modal-actions">
                        <button type="button" className="password-modal-cancel" onClick={handleClose} disabled={loading}>
                            취소
                        </button>
                        <button type="submit" className={`password-modal-submit ${loading ? "loading" : ""}`} disabled={loading}>
                            {loading ? "" : "수정하기"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default EditProfileModal
