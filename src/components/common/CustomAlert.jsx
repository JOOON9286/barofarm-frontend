"use client"

import { useState, useEffect } from "react"
import ReactDOM from "react-dom"
import "../../styles/components/common/CustomAlert.css"

function CustomAlert({
                         isOpen,
                         onClose,
                         title = "알림",
                         message,
                         type = "info", // info, success, warning, error
                         confirmText = "확인",
                         cancelText = "취소",
                         showCancel = false,
                         onConfirm,
                         onCancel,
                     }) {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        if (isOpen) {
            setIsVisible(true)
        }
    }, [isOpen])

    const handleClose = () => {
        setIsVisible(false)
        setTimeout(() => {
            onClose()
        }, 200)
    }

    const handleConfirm = () => {
        if (onConfirm) {
            onConfirm()
        }
        handleClose()
    }

    const handleCancel = () => {
        if (onCancel) {
            onCancel()
        }
        handleClose()
    }

    const getIcon = () => {
        switch (type) {
            case "success":
                return (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" fill="#4CAF50" />
                        <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                )
            case "warning":
                return (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2L2 22h20L12 2z" fill="#FF9800" />
                        <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                )
            case "error":
                return (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" fill="#F44336" />
                        <line x1="15" y1="9" x2="9" y2="15" stroke="white" strokeWidth="2" strokeLinecap="round" />
                        <line x1="9" y1="9" x2="15" y2="15" stroke="white" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                )
            default:
                return (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" fill="#2196F3" />
                        <path d="M12 16v-4M12 8h.01" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                )
        }
    }

    if (!isOpen) return null

    return ReactDOM.createPortal(
        <div className={`custom-alert-overlay ${isVisible ? "visible" : ""}`}>
            <div className={`custom-alert ${type} ${isVisible ? "visible" : ""}`}>
                <div className="alert-header">
                    <div className="alert-icon">{getIcon()}</div>
                    <h3 className="alert-title">{title}</h3>
                </div>

                <div className="alert-content">
                    <p className="alert-message">{message}</p>
                </div>

                <div className="alert-actions">
                    {showCancel && (
                        <button className="alert-button cancel" onClick={handleCancel}>
                            {cancelText}
                        </button>
                    )}
                    <button className="alert-button confirm" onClick={handleConfirm}>
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>,
        document.body,
    )
}

export default CustomAlert
